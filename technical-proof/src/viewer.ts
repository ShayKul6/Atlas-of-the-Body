import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { AssetManifest, ViewerMetrics } from "./types";
import type { VisibilityState } from "./visibility-state";

type SelectionHandler = (atlasId: string | null) => void;
type MetricsHandler = (metrics: ViewerMetrics) => void;
type StatusHandler = (message: string, kind?: "normal" | "error") => void;

export class ShoulderViewer {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(38, 1, 0.001, 100);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls: OrbitControls;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly structures = new Map<string, THREE.Object3D>();
  private readonly originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  private selectedId: string | null = null;
  private selectionOutline: THREE.BoxHelper | null = null;
  private animationFrame = 0;
  private frameCounter = 0;
  private fpsWindowStarted = performance.now();
  private lastFps = 0;
  private defaultCameraPosition = new THREE.Vector3();
  private defaultTarget = new THREE.Vector3();
  private pointerDown = new THREE.Vector2();

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onSelection: SelectionHandler,
    private readonly onMetrics: MetricsHandler,
    private readonly onStatus: StatusHandler,
  ) {
    const context = canvas.getContext("webgl2", { alpha: false, antialias: true });
    if (!context) throw new Error("WebGL2 is unavailable on this device or browser.");

    this.renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x06101c, 1);

    this.camera.position.set(0.7, 1.3, 0.9);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.enablePan = false;
    this.controls.minDistance = 0.16;
    this.controls.maxDistance = 2.8;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.8;

    this.scene.add(new THREE.HemisphereLight(0xa8efff, 0x07111d, 2.2));
    const keyLight = new THREE.DirectionalLight(0x80dfff, 3.4);
    keyLight.position.set(1.5, 2.2, 1.8);
    this.scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xff71c8, 2.2);
    rimLight.position.set(-1.5, 1.0, -1.0);
    this.scene.add(rimLight);

    canvas.addEventListener("pointerdown", this.handlePointerDown);
    canvas.addEventListener("pointerup", this.handlePointerUp);
    canvas.addEventListener("webglcontextlost", this.handleContextLost);
    window.addEventListener("resize", this.resize);
    this.resize();
    this.animate();
  }

  async load(manifest: AssetManifest): Promise<void> {
    this.onStatus("Loading verified shoulder geometry…");
    const started = performance.now();
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(manifest.file);
    this.scene.add(gltf.scene);

    gltf.scene.traverse((object) => {
      const atlasId = typeof object.userData.atlasId === "string" ? object.userData.atlasId : object.name;
      if (manifest.structures.some((item) => item.atlasId === atlasId)) {
        this.structures.set(atlasId, object);
        object.traverse((descendant) => {
          if (descendant instanceof THREE.Mesh) {
            this.originalMaterials.set(descendant, descendant.material);
            descendant.material = this.createProofMaterial(descendant.material);
          }
        });
      }
    });

    const missing = manifest.structures.filter((item) => !this.structures.has(item.atlasId));
    if (missing.length) throw new Error(`The GLB is missing mapped nodes: ${missing.map((item) => item.atlasId).join(", ")}`);

    this.fitCamera(gltf.scene);
    this.onStatus("Five proof structures loaded. Select the model or anatomy navigator.");
    this.publishMetrics(performance.now() - started);
  }

  select(atlasId: string | null): void {
    this.selectedId = atlasId;
    this.clearOutline();
    if (atlasId) {
      const object = this.structures.get(atlasId);
      if (object?.visible) {
        this.selectionOutline = new THREE.BoxHelper(object, 0xffffff);
        const material = this.selectionOutline.material as THREE.LineBasicMaterial;
        material.transparent = true;
        material.opacity = 0.95;
        material.depthTest = false;
        this.selectionOutline.renderOrder = 20;
        this.scene.add(this.selectionOutline);
      }
    }
    this.onSelection(atlasId);
  }

  applyVisibility(state: VisibilityState): void {
    for (const [id, object] of this.structures) object.visible = state.isVisible(id);
    if (this.selectedId && !state.isVisible(this.selectedId)) this.select(null);
    else if (this.selectedId) this.select(this.selectedId);
  }

  resetCamera(): void {
    this.camera.position.copy(this.defaultCameraPosition);
    this.controls.target.copy(this.defaultTarget);
    this.controls.update();
  }

  rotate(horizontal: number, vertical: number): void {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    spherical.theta += horizontal;
    spherical.phi = THREE.MathUtils.clamp(spherical.phi + vertical, 0.12, Math.PI - 0.12);
    this.camera.position.copy(this.controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
    this.controls.update();
  }

  zoom(factor: number): void {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const nextDistance = THREE.MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset.setLength(nextDistance));
    this.controls.update();
  }

  dispose(): void {
    cancelAnimationFrame(this.animationFrame);
    window.removeEventListener("resize", this.resize);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    this.canvas.removeEventListener("pointerup", this.handlePointerUp);
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.controls.dispose();
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    this.renderer.dispose();
  }

  private createProofMaterial(source: THREE.Material | THREE.Material[]): THREE.Material | THREE.Material[] {
    if (Array.isArray(source)) return source.map((material) => this.createProofMaterial(material) as THREE.Material);
    if (source instanceof THREE.MeshStandardMaterial) {
      const material = source.clone();
      material.transparent = true;
      material.opacity = Math.max(material.opacity, 0.68);
      material.emissive.copy(material.color).multiplyScalar(0.12);
      material.emissiveIntensity = 1;
      material.depthWrite = true;
      return material;
    }
    return source.clone();
  }

  private fitCamera(root: THREE.Object3D): void {
    const box = new THREE.Box3().setFromObject(root);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    this.controls.target.copy(sphere.center);
    const distance = Math.max(sphere.radius * 2.8, 0.35);
    this.camera.position.copy(sphere.center).add(new THREE.Vector3(distance * 0.72, distance * 0.2, distance));
    this.camera.near = Math.max(distance / 1000, 0.0005);
    this.camera.far = Math.max(distance * 30, 10);
    this.camera.updateProjectionMatrix();
    this.controls.minDistance = Math.max(sphere.radius * 0.45, 0.08);
    this.controls.maxDistance = Math.max(sphere.radius * 8, 2);
    this.defaultCameraPosition.copy(this.camera.position);
    this.defaultTarget.copy(this.controls.target);
    this.controls.update();
  }

  private readonly handlePointerDown = (event: PointerEvent): void => {
    this.pointerDown.set(event.clientX, event.clientY);
  };

  private readonly handlePointerUp = (event: PointerEvent): void => {
    if (this.pointerDown.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) > 6) return;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const visibleRoots = [...this.structures.values()].filter((object) => object.visible);
    const hit = this.raycaster.intersectObjects(visibleRoots, true)[0];
    if (!hit) {
      this.select(null);
      return;
    }
    let object: THREE.Object3D | null = hit.object;
    while (object && !this.structures.has(object.name)) {
      if (typeof object.userData.atlasId === "string" && this.structures.has(object.userData.atlasId)) break;
      object = object.parent;
    }
    const atlasId = object && typeof object.userData.atlasId === "string" ? object.userData.atlasId : object?.name;
    this.select(atlasId && this.structures.has(atlasId) ? atlasId : null);
  };

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.onStatus("The graphics context was lost. Reload this page to restart the local proof.", "error");
    cancelAnimationFrame(this.animationFrame);
  };

  private readonly resize = (): void => {
    const width = Math.max(this.canvas.clientWidth, 1);
    const height = Math.max(this.canvas.clientHeight, 1);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  private animate = (): void => {
    this.animationFrame = requestAnimationFrame(this.animate);
    this.controls.update();
    if (this.selectionOutline) this.selectionOutline.update();
    this.renderer.render(this.scene, this.camera);
    this.frameCounter += 1;
    const now = performance.now();
    if (now - this.fpsWindowStarted >= 1000) {
      this.lastFps = (this.frameCounter * 1000) / (now - this.fpsWindowStarted);
      this.frameCounter = 0;
      this.fpsWindowStarted = now;
      this.publishMetrics(0);
    }
  };

  private publishMetrics(loadMilliseconds: number): void {
    this.onMetrics({
      loadMilliseconds,
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      framesPerSecond: this.lastFps,
    });
  }

  private clearOutline(): void {
    if (!this.selectionOutline) return;
    this.scene.remove(this.selectionOutline);
    this.selectionOutline.geometry.dispose();
    (this.selectionOutline.material as THREE.Material).dispose();
    this.selectionOutline = null;
  }
}

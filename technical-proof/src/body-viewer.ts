import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { BodyViewerState } from "./body-viewer-state";
import type { BodyManifest, BoneManifest, MuscleManifest, ViewerMetrics } from "./types";

type StatusHandler = (message: string, kind?: "normal" | "error") => void;
type MetricsHandler = (metrics: ViewerMetrics) => void;
export interface SelectionAnchor { x: number; y: number }
type SelectionHandler = (atlasId: string | null, anchor?: SelectionAnchor) => void;

export class BodyViewer {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls: OrbitControls;
  private readonly root = new THREE.Group();
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly pointerDown = new THREE.Vector2();
  private readonly muscleNodes = new Map<string, THREE.Object3D>();
  private readonly muscleMaterials = new Map<THREE.MeshPhysicalMaterial, THREE.Color>();
  private bodyModel: THREE.Object3D | null = null;
  private anatomyModel: THREE.Object3D | null = null;
  private readonly defaultCamera = new THREE.Vector3();
  private readonly defaultTarget = new THREE.Vector3();
  private readonly resizeObserver: ResizeObserver;
  private animationFrame = 0;
  private frameCounter = 0;
  private fpsWindowStarted = performance.now();
  private lastFps = 0;
  private loadMilliseconds = 0;
  private selectedId: string | null = null;
  private layerType: "muscles" | "bones" = "muscles";
  private isolateSelected = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onStatus: StatusHandler,
    private readonly onMetrics: MetricsHandler,
    private readonly onSelection: SelectionHandler,
  ) {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) throw new Error("WebGL2 is unavailable on this device or browser.");

    this.renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setClearColor(0x000000, 0);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.minPolarAngle = 0.12;
    this.controls.maxPolarAngle = Math.PI - 0.12;
    this.controls.rotateSpeed = 0.62;
    this.controls.zoomSpeed = 0.82;
    this.controls.panSpeed = 0.72;

    this.scene.add(this.root);
    this.addLighting();
    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(canvas.parentElement ?? canvas);
    window.addEventListener("resize", this.resize);
    canvas.addEventListener("pointerdown", this.handlePointerDown);
    canvas.addEventListener("pointerup", this.handlePointerUp);
    canvas.addEventListener("webglcontextlost", this.handleContextLost);
    this.resize();
    this.animate();
  }

  async load(bodyManifest: BodyManifest, layerManifest: MuscleManifest | BoneManifest, layerType: "muscles" | "bones"): Promise<void> {
    this.layerType = layerType;
    this.onStatus(`Loading the neutral body and major ${layerType}…`);
    const started = performance.now();
    const loader = new GLTFLoader();
    const [bodyGltf, muscleGltf] = await Promise.all([
      loader.loadAsync(bodyManifest.file),
      loader.loadAsync(layerManifest.file),
    ]);

    bodyGltf.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.material = new THREE.MeshPhysicalMaterial({
        color: 0x777481,
        roughness: 0.76,
        metalness: 0.02,
        clearcoat: 0.12,
        clearcoatRoughness: 0.8,
        sheen: 0.18,
        sheenColor: new THREE.Color(0x8f8cff),
        transparent: true,
        opacity: layerType === "bones" ? 0.055 : 0.13,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      object.renderOrder = 10;
    });

    for (const record of layerManifest.groups) {
      const node = muscleGltf.scene.getObjectByName(record.nodeName);
      if (!node) throw new Error(`The ${layerType} model is missing ${record.commonName}.`);
      node.userData.atlasId = record.atlasId;
      this.muscleNodes.set(record.atlasId, node);
      node.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        const source = object.material instanceof THREE.MeshStandardMaterial
          ? object.material.color
          : new THREE.Color(layerType === "bones" ? 0xd1d3c7 : 0xc65d5f);
        const material = new THREE.MeshPhysicalMaterial({
          color: source,
          roughness: 0.64,
          metalness: 0.0,
          clearcoat: 0.08,
          transparent: true,
          opacity: layerType === "bones" ? 0.96 : 0.92,
        });
        object.material = material;
        object.userData.atlasId = record.atlasId;
        this.muscleMaterials.set(material, source.clone());
      });
    }

    this.anatomyModel = muscleGltf.scene;
    this.bodyModel = bodyGltf.scene;
    this.root.add(this.anatomyModel, this.bodyModel);
    this.fitCamera(bodyGltf.scene);
    this.addGround(bodyGltf.scene);
    this.loadMilliseconds = performance.now() - started;
    this.onStatus(`${layerType === "bones" ? "Bones" : "Muscles"} ready — select the model or side list. Drag empty space to rotate.`);
    this.publishMetrics();
  }

  select(atlasId: string | null, anchor?: SelectionAnchor): void {
    this.selectedId = atlasId && this.muscleNodes.has(atlasId) ? atlasId : null;
    this.applySelectionAppearance();
    this.onSelection(this.selectedId, anchor);
  }

  setBodyVisible(visible: boolean): void {
    if (this.bodyModel) this.bodyModel.visible = visible;
  }

  setAnatomyVisible(visible: boolean): void {
    if (this.anatomyModel) this.anatomyModel.visible = visible;
  }

  setIsolateSelected(enabled: boolean): void {
    this.isolateSelected = enabled;
    this.applySelectionAppearance();
  }

  applyState(state: BodyViewerState): void {
    this.selectedId = state.selectedId && this.muscleNodes.has(state.selectedId) ? state.selectedId : null;
    this.isolateSelected = state.isolatedId !== null;
    if (this.bodyModel) this.bodyModel.visible = state.bodyVisible;
    if (this.anatomyModel) this.anatomyModel.visible = state.anatomyVisible;
    this.applySelectionAppearance();
  }

  private applySelectionAppearance(): void {
    for (const [id, node] of this.muscleNodes) {
      const selected = id === this.selectedId;
      const dimmed = this.selectedId !== null && !selected;
      node.visible = !this.isolateSelected || this.selectedId === null || selected;
      node.scale.setScalar(selected ? 1.022 : 1);
      node.traverse((object) => {
        if (!(object instanceof THREE.Mesh) || !(object.material instanceof THREE.MeshPhysicalMaterial)) return;
        const originalColor = this.muscleMaterials.get(object.material) ?? new THREE.Color(this.layerType === "bones" ? 0xd1d3c7 : 0xc65d5f);
        const selectedColor = this.layerType === "bones" ? new THREE.Color(0x8be6ff) : new THREE.Color(0xffb05f);
        const emissiveColor = this.layerType === "bones" ? new THREE.Color(0x185e82) : new THREE.Color(0x9a351f);
        object.material.color.copy(selected ? selectedColor : originalColor);
        object.material.emissive.copy(selected ? emissiveColor : new THREE.Color(0x000000));
        object.material.emissiveIntensity = selected ? 0.72 : 0;
        object.material.opacity = dimmed ? 0.16 : this.layerType === "bones" ? 0.96 : 0.92;
        object.material.depthWrite = !dimmed;
        object.renderOrder = selected ? 6 : dimmed ? 1 : 3;
      });
    }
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
    const distance = THREE.MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset.setLength(distance));
    this.controls.update();
  }

  setView(view: "front" | "side" | "back"): void {
    const distance = this.defaultCamera.distanceTo(this.defaultTarget);
    const offset = view === "front"
      ? new THREE.Vector3(0, 0, distance)
      : view === "back"
        ? new THREE.Vector3(0, 0, -distance)
        : new THREE.Vector3(distance, 0, 0);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  reset(): void {
    this.camera.position.copy(this.defaultCamera);
    this.controls.target.copy(this.defaultTarget);
    this.controls.update();
  }

  dispose(): void {
    cancelAnimationFrame(this.animationFrame);
    this.resizeObserver.disconnect();
    window.removeEventListener("resize", this.resize);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
    this.canvas.removeEventListener("pointerup", this.handlePointerUp);
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.controls.dispose();
    this.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    });
    this.renderer.dispose();
  }

  private addLighting(): void {
    this.scene.add(new THREE.HemisphereLight(0xb9c9ff, 0x221316, 2.4));
    const key = new THREE.DirectionalLight(0xffe5da, 5.2);
    key.position.set(2.5, 3.4, 3.6);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0x7c83ff, 3.2);
    fill.position.set(-3, 1.2, 1.5);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xff7eaf, 3.4);
    rim.position.set(0, 2.6, -3);
    this.scene.add(rim);
  }

  private addGround(model: THREE.Object3D): void {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(size.x * 0.62, 64),
      new THREE.MeshBasicMaterial({ color: 0x6c63ff, transparent: true, opacity: 0.12, depthWrite: false }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(center.x, box.min.y - 0.006, center.z);
    this.scene.add(ground);
  }

  private fitCamera(model: THREE.Object3D): void {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const verticalFov = THREE.MathUtils.degToRad(this.camera.fov);
    const distance = (size.y / (2 * Math.tan(verticalFov / 2))) * 1.12;
    this.controls.target.copy(center);
    this.camera.position.set(center.x, center.y, center.z + distance);
    this.camera.near = Math.max(distance / 100, 0.01);
    this.camera.far = distance * 20;
    this.camera.updateProjectionMatrix();
    this.controls.minDistance = distance * 0.28;
    this.controls.maxDistance = distance * 3.2;
    this.defaultCamera.copy(this.camera.position);
    this.defaultTarget.copy(center);
    this.controls.update();
  }

  private readonly resize = (): void => {
    const width = Math.max(this.canvas.clientWidth, 1);
    const height = Math.max(this.canvas.clientHeight, 1);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.onStatus("The 3D view stopped unexpectedly. Reload this page to restart it.", "error");
    cancelAnimationFrame(this.animationFrame);
  };

  private readonly handlePointerDown = (event: PointerEvent): void => {
    this.pointerDown.set(event.clientX, event.clientY);
  };

  private readonly handlePointerUp = (event: PointerEvent): void => {
    if (this.pointerDown.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) > 6) return;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hit = this.raycaster.intersectObjects([...this.muscleNodes.values()], true)[0];
    if (!hit) {
      this.select(null);
      return;
    }
    let object: THREE.Object3D | null = hit.object;
    while (object && typeof object.userData.atlasId !== "string") object = object.parent;
    this.select(
      typeof object?.userData.atlasId === "string" ? object.userData.atlasId : null,
      { x: event.clientX - rect.left, y: event.clientY - rect.top },
    );
  };

  private readonly animate = (): void => {
    this.animationFrame = requestAnimationFrame(this.animate);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.frameCounter += 1;
    const now = performance.now();
    if (now - this.fpsWindowStarted >= 1000) {
      this.lastFps = (this.frameCounter * 1000) / (now - this.fpsWindowStarted);
      this.frameCounter = 0;
      this.fpsWindowStarted = now;
      this.publishMetrics();
    }
  };

  private publishMetrics(): void {
    this.onMetrics({
      loadMilliseconds: this.loadMilliseconds,
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      framesPerSecond: this.lastFps,
    });
  }
}

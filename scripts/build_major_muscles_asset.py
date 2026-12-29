#!/usr/bin/env python3
"""Build the selectable major-muscle GLB from the verified BodyParts3D IS-A archive."""

from __future__ import annotations

import json
import struct
import zipfile
from dataclasses import dataclass
from pathlib import Path

from build_proof_asset import add_view, align4, combine, parse_obj, sha256, vector_bounds


ROOT = Path(__file__).resolve().parents[1]
SOURCE_ARCHIVE = ROOT / "assets/source/isa_BP3D_4.0_obj_99.zip"
SOURCE_MAPPING = ROOT / "assets/source/isa_element_parts.txt"
EXPECTED_ARCHIVE_SHA256 = "40665852c49f218326590e204db91064a1ecfc3c6f8cbd7bbbcaac62c7cd409e"
OUTPUT_ASSET = ROOT / "technical-proof/public/assets/major-muscles.glb"
OUTPUT_MANIFEST = ROOT / "technical-proof/public/data/muscle-manifest.json"


@dataclass(frozen=True)
class MuscleGroup:
    atlas_id: str
    common_name: str
    anatomical_name: str
    region: str
    location: str
    concept_ids: tuple[str, ...]
    color: tuple[float, float, float, float]


GROUPS = (
    MuscleGroup("aot-muscle-pecs", "Pecs", "Pectoralis major", "Upper body", "Main chest muscle", ("FMA34686",), (0.86, 0.31, 0.34, 1.0)),
    MuscleGroup("aot-muscle-biceps", "Biceps", "Biceps brachii", "Upper body", "Front of the upper arm", ("FMA37682", "FMA37683"), (0.91, 0.39, 0.37, 1.0)),
    MuscleGroup("aot-muscle-triceps", "Triceps", "Triceps brachii", "Upper body", "Back of the upper arm", ("FMA37692", "FMA37693", "FMA37694"), (0.78, 0.25, 0.31, 1.0)),
    MuscleGroup("aot-muscle-deltoids", "Deltoids", "Deltoid muscle", "Upper body", "Rounded shoulder cap", ("FMA34676",), (0.94, 0.46, 0.39, 1.0)),
    MuscleGroup("aot-muscle-traps", "Traps", "Trapezius", "Upper body", "Upper back and neck", ("FMA32529",), (0.75, 0.28, 0.38, 1.0)),
    MuscleGroup("aot-muscle-obliques", "Obliques", "External abdominal oblique", "Core / torso", "Sides of the abdomen", ("FMA13335",), (0.90, 0.43, 0.35, 1.0)),
    MuscleGroup("aot-muscle-serratus", "Serratus", "Serratus anterior", "Core / torso", "Side of the ribs", ("FMA13397",), (0.96, 0.51, 0.42, 1.0)),
    MuscleGroup("aot-muscle-rhomboids", "Rhomboids", "Rhomboid major and minor", "Upper body", "Between the shoulder blades", ("FMA13379", "FMA13380"), (0.73, 0.31, 0.41, 1.0)),
    MuscleGroup("aot-muscle-rotator-cuff", "Rotator cuff", "Supraspinatus, infraspinatus, teres minor and subscapularis", "Upper body", "Deep muscles stabilizing the shoulder", ("FMA9629", "FMA32546", "FMA32550", "FMA13413"), (0.97, 0.57, 0.40, 1.0)),
    MuscleGroup("aot-muscle-forearms", "Forearms", "Anterior and posterior forearm muscle groups", "Upper body", "Lower arm and grip muscles", ("FMA38456", "FMA38488"), (0.82, 0.34, 0.32, 1.0)),
    MuscleGroup("aot-muscle-glutes", "Glutes", "Gluteus maximus, medius and minimus", "Lower body", "Posterior hip and buttock", ("FMA22314", "FMA22315", "FMA22317"), (0.70, 0.24, 0.35, 1.0)),
    MuscleGroup("aot-muscle-quadriceps", "Quadriceps", "Quadriceps femoris", "Lower body", "Front of the thigh", ("FMA22429",), (0.89, 0.37, 0.31, 1.0)),
    MuscleGroup("aot-muscle-hamstrings", "Hamstrings", "Biceps femoris, semitendinosus and semimembranosus", "Lower body", "Back of the thigh", ("FMA22357", "FMA22438", "FMA45887", "FMA45890"), (0.72, 0.25, 0.29, 1.0)),
    MuscleGroup("aot-muscle-calves", "Calves", "Gastrocnemius and soleus", "Lower body", "Back of the lower leg", ("FMA45956", "FMA45959", "FMA22542"), (0.82, 0.31, 0.30, 1.0)),
    MuscleGroup("aot-muscle-hip-flexors", "Hip flexors", "Iliopsoas (psoas major and iliacus)", "Lower body", "Front of the hip", ("FMA18060", "FMA22310"), (0.96, 0.49, 0.34, 1.0)),
    MuscleGroup("aot-muscle-adductors", "Adductors", "Adductor longus, brevis and magnus", "Lower body", "Inner thigh", ("FMA22441", "FMA22442", "FMA22443"), (0.83, 0.32, 0.38, 1.0)),
)


def read_mapping() -> dict[str, set[str]]:
    mapping: dict[str, set[str]] = {}
    for line in SOURCE_MAPPING.read_text(encoding="ascii").splitlines()[1:]:
        concept_id, _name, element_id = line.split("\t")[:3]
        mapping.setdefault(concept_id, set()).add(f"{element_id}.obj")
    return mapping


def build_glb(source_text: dict[str, str], group_files: dict[str, list[str]]) -> tuple[bytes, list[dict]]:
    binary = bytearray()
    buffer_views: list[dict] = []
    accessors: list[dict] = []
    materials: list[dict] = []
    meshes: list[dict] = []
    nodes: list[dict] = []
    manifest_groups: list[dict] = []

    for group in GROUPS:
        files = group_files[group.atlas_id]
        positions, normals, indices = combine([parse_obj(source_text[name]) for name in files])
        minimum, maximum = vector_bounds(positions)
        position_view = add_view(binary, buffer_views, struct.pack(f"<{len(positions)}f", *positions), 34962)
        normal_view = add_view(binary, buffer_views, struct.pack(f"<{len(normals)}f", *normals), 34962)
        index_view = add_view(binary, buffer_views, struct.pack(f"<{len(indices)}I", *indices), 34963)
        position_accessor = len(accessors)
        accessors.append({"bufferView": position_view, "componentType": 5126, "count": len(positions) // 3, "type": "VEC3", "min": minimum, "max": maximum})
        normal_accessor = len(accessors)
        accessors.append({"bufferView": normal_view, "componentType": 5126, "count": len(normals) // 3, "type": "VEC3"})
        index_accessor = len(accessors)
        accessors.append({"bufferView": index_view, "componentType": 5125, "count": len(indices), "type": "SCALAR", "min": [min(indices)], "max": [max(indices)]})
        material_index = len(materials)
        materials.append({"name": f"{group.common_name} material", "pbrMetallicRoughness": {"baseColorFactor": list(group.color), "metallicFactor": 0.0, "roughnessFactor": 0.66}, "doubleSided": True})
        mesh_index = len(meshes)
        meshes.append({"name": group.atlas_id, "primitives": [{"attributes": {"POSITION": position_accessor, "NORMAL": normal_accessor}, "indices": index_accessor, "material": material_index, "mode": 4}]})
        nodes.append({"name": group.atlas_id, "mesh": mesh_index, "extras": {"atlasId": group.atlas_id, "commonName": group.common_name, "anatomicalName": group.anatomical_name}})
        manifest_groups.append({
            "atlasId": group.atlas_id,
            "nodeName": group.atlas_id,
            "commonName": group.common_name,
            "anatomicalName": group.anatomical_name,
            "region": group.region,
            "location": group.location,
            "conceptIds": list(group.concept_ids),
            "sourceFiles": files,
            "vertexCount": len(positions) // 3,
            "triangleCount": len(indices) // 3,
        })

    gltf = {
        "asset": {"version": "2.0", "generator": "Atlas of the Body major-muscle builder", "copyright": "BodyParts3D © DBCLS; modified local proof asset"},
        "scene": 0,
        "scenes": [{"name": "Selectable major muscle groups", "nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": materials,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(binary)}],
    }
    json_chunk = bytearray(json.dumps(gltf, separators=(",", ":")).encode("utf-8"))
    align4(json_chunk, 0x20)
    align4(binary)
    total_length = 12 + 8 + len(json_chunk) + 8 + len(binary)
    glb = bytearray(struct.pack("<III", 0x46546C67, 2, total_length))
    glb.extend(struct.pack("<II", len(json_chunk), 0x4E4F534A))
    glb.extend(json_chunk)
    glb.extend(struct.pack("<II", len(binary), 0x004E4942))
    glb.extend(binary)
    return bytes(glb), manifest_groups


def main() -> None:
    if sha256(SOURCE_ARCHIVE) != EXPECTED_ARCHIVE_SHA256:
        raise SystemExit("Source archive checksum does not match the verified provenance record")
    concept_mapping = read_mapping()
    group_files: dict[str, list[str]] = {}
    for group in GROUPS:
        files = sorted({source_file for concept_id in group.concept_ids for source_file in concept_mapping.get(concept_id, set())})
        if not files:
            raise SystemExit(f"No source elements mapped for {group.common_name}")
        group_files[group.atlas_id] = files

    required_files = {name for files in group_files.values() for name in files}
    source_text: dict[str, str] = {}
    with zipfile.ZipFile(SOURCE_ARCHIVE) as archive:
        members = {Path(name).name: name for name in archive.namelist()}
        missing = required_files.difference(members)
        if missing:
            raise SystemExit(f"Required source OBJ files are missing: {sorted(missing)}")
        for name in sorted(required_files):
            source_text[name] = archive.read(members[name]).decode("ascii")

    glb, muscle_groups = build_glb(source_text, group_files)
    OUTPUT_ASSET.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_ASSET.write_bytes(glb)
    OUTPUT_MANIFEST.write_text(json.dumps({
        "file": "/assets/major-muscles.glb",
        "byteSize": len(glb),
        "groups": muscle_groups,
        "attribution": "BodyParts3D, © The Database Center for Life Science. Modified for a local, non-medically-approved muscle-selection proof.",
        "knownGaps": ["Latissimus dorsi, rectus abdominis, and erector spinae are not sufficiently mapped in this source package."],
    }, indent=2) + "\n", encoding="utf-8")
    print(f"Built {OUTPUT_ASSET.relative_to(ROOT)} ({len(glb):,} bytes)")
    print(f"Muscle groups: {len(muscle_groups)}; triangles: {sum(group['triangleCount'] for group in muscle_groups):,}")


if __name__ == "__main__":
    main()

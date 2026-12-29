#!/usr/bin/env python3
"""Build the selectable major-bone GLB from the verified BodyParts3D IS-A archive."""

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
OUTPUT_ASSET = ROOT / "technical-proof/public/assets/major-bones.glb"
OUTPUT_MANIFEST = ROOT / "technical-proof/public/data/bone-manifest.json"


@dataclass(frozen=True)
class BoneGroup:
    atlas_id: str
    common_name: str
    anatomical_name: str
    region: str
    location: str
    concept_ids: tuple[str, ...]


GROUPS = (
    BoneGroup("aot-bone-skull", "Skull", "Cranium and facial skeleton", "Head and trunk", "Protects the brain and shapes the face", ("FMA52734", "FMA52735", "FMA52736", "FMA52737", "FMA52740", "FMA9613", "FMA9711", "FMA52747", "FMA52745", "FMA52741", "FMA9710")),
    BoneGroup("aot-bone-mandible", "Jaw", "Mandible", "Head and trunk", "Lower jaw", ("FMA52748",)),
    BoneGroup("aot-bone-spine", "Spine", "Vertebral column", "Head and trunk", "Central supporting column of the back", ("FMA9914",)),
    BoneGroup("aot-bone-ribs", "Ribs", "Costae", "Head and trunk", "Curved bones forming the thoracic cage", ("FMA7574",)),
    BoneGroup("aot-bone-sternum", "Breastbone", "Sternum", "Head and trunk", "Flat bone at the center of the chest", ("FMA12215",)),
    BoneGroup("aot-bone-pelvis", "Pelvis", "Hip bones and sacrum", "Head and trunk", "Bony ring connecting the trunk and lower limbs", ("FMA16585", "FMA16202")),
    BoneGroup("aot-bone-clavicles", "Collarbones", "Clavicles", "Upper limbs", "Connect the sternum to the shoulder girdle", ("FMA13321",)),
    BoneGroup("aot-bone-scapulae", "Shoulder blades", "Scapulae", "Upper limbs", "Flat bones on the upper back", ("FMA13394",)),
    BoneGroup("aot-bone-humeri", "Upper arm bones", "Humeri", "Upper limbs", "Between shoulder and elbow", ("FMA13303",)),
    BoneGroup("aot-bone-radii", "Radius bones", "Radii", "Upper limbs", "Thumb-side bones of the forearms", ("FMA23463",)),
    BoneGroup("aot-bone-ulnae", "Ulna bones", "Ulnae", "Upper limbs", "Little-finger-side bones of the forearms", ("FMA23466",)),
    BoneGroup("aot-bone-hands", "Hand bones", "Carpals, metacarpals and manual phalanges", "Upper limbs", "Bones of the wrists, palms and fingers", ("FMA23889", "FMA9612", "FMA23914")),
    BoneGroup("aot-bone-femora", "Thigh bones", "Femora", "Lower limbs", "Between hip and knee", ("FMA9611",)),
    BoneGroup("aot-bone-patellae", "Kneecaps", "Patellae", "Lower limbs", "Small bones at the front of the knees", ("FMA24485",)),
    BoneGroup("aot-bone-tibiae", "Shinbones", "Tibiae", "Lower limbs", "Larger, medial bones of the lower legs", ("FMA24476",)),
    BoneGroup("aot-bone-fibulae", "Fibula bones", "Fibulae", "Lower limbs", "Slender, lateral bones of the lower legs", ("FMA24479",)),
    BoneGroup("aot-bone-feet", "Foot bones", "Tarsals, metatarsals and pedal phalanges", "Lower limbs", "Bones of the ankles, midfeet and toes", ("FMA24491", "FMA24492", "FMA24493")),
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

    for index, group in enumerate(GROUPS):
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
        tint = 0.03 * (index % 3)
        materials.append({"name": f"{group.common_name} material", "pbrMetallicRoughness": {"baseColorFactor": [0.76 + tint, 0.78 + tint, 0.72 + tint, 1.0], "metallicFactor": 0.0, "roughnessFactor": 0.72}, "doubleSided": True})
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
        "asset": {"version": "2.0", "generator": "Atlas of the Body major-bone builder", "copyright": "BodyParts3D © DBCLS; modified local proof asset"},
        "scene": 0,
        "scenes": [{"name": "Selectable major bone groups", "nodes": list(range(len(nodes)))}],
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

    glb, bone_groups = build_glb(source_text, group_files)
    OUTPUT_ASSET.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_ASSET.write_bytes(glb)
    OUTPUT_MANIFEST.write_text(json.dumps({
        "file": "/assets/major-bones.glb",
        "byteSize": len(glb),
        "groups": bone_groups,
        "attribution": "BodyParts3D, © The Database Center for Life Science. Modified for a local, non-medically-approved bone-selection proof.",
        "knownGaps": ["Foundation groups combine paired and small bones; individual-bone study remains future work."],
    }, indent=2) + "\n", encoding="utf-8")
    print(f"Built {OUTPUT_ASSET.relative_to(ROOT)} ({len(glb):,} bytes)")
    print(f"Bone groups: {len(bone_groups)}; triangles: {sum(group['triangleCount'] for group in bone_groups):,}")


if __name__ == "__main__":
    main()

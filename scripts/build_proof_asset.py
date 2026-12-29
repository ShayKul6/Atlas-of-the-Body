#!/usr/bin/env python3
"""Build the local shoulder technical-proof GLB from verified BodyParts3D OBJ files.

Uses only the Python standard library. It does not download data or modify source files.
"""

from __future__ import annotations

import hashlib
import json
import math
import struct
import zipfile
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE_ARCHIVE = ROOT / "assets/source/partof_BP3D_4.0_obj_99.zip"
EXPECTED_ARCHIVE_SHA256 = "9fbc713fffeee924a5a657d9813d84d7eb957bded63adb854931dd5e3eb61c97"
OUTPUT_ASSET = ROOT / "technical-proof/public/assets/shoulder-proof.glb"
OUTPUT_DATA = ROOT / "technical-proof/public/data"


@dataclass(frozen=True)
class StructureSpec:
    atlas_id: str
    display_name: str
    structure_type: str
    fma_id: str
    representation_id: str
    source_files: tuple[str, ...]
    color: tuple[float, float, float, float]
    placeholder: str


STRUCTURES = (
    StructureSpec(
        "aot-proof-right-clavicle",
        "Right clavicle",
        "bone",
        "FMA13322",
        "BP10225",
        ("FJ3362.obj",),
        (0.34, 0.91, 1.0, 0.92),
        "A proof-only clavicle mesh used to test selection and visibility controls.",
    ),
    StructureSpec(
        "aot-proof-right-scapula",
        "Right scapula",
        "bone",
        "FMA13395",
        "BP10144",
        ("FJ3384.obj",),
        (0.20, 0.76, 0.98, 0.88),
        "A proof-only scapula mesh used to test spatial orientation and isolation.",
    ),
    StructureSpec(
        "aot-proof-right-humerus",
        "Right humerus",
        "bone",
        "FMA23130",
        "BP10197",
        ("FJ3368.obj",),
        (0.27, 0.62, 0.96, 0.90),
        "A proof-only humerus mesh used to test content-to-mesh linkage.",
    ),
    StructureSpec(
        "aot-proof-right-pectoralis-major",
        "Right pectoralis major",
        "muscle",
        "FMA13373",
        "BP6969",
        ("FJ1446.obj", "FJ1464.obj"),
        (0.96, 0.36, 0.66, 0.70),
        "A proof-only muscle mesh assembled from two source elements.",
    ),
    StructureSpec(
        "aot-proof-right-serratus-anterior",
        "Right serratus anterior",
        "muscle",
        "FMA13398",
        "BP6959",
        ("FJ1459.obj",),
        (0.72, 0.37, 0.96, 0.68),
        "A proof-only muscle mesh used because deltoid and supraspinatus are unavailable in this package.",
    ),
)


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def align4(data: bytearray, fill: int = 0) -> None:
    while len(data) % 4:
        data.append(fill)


def transform_position(value: tuple[float, float, float]) -> tuple[float, float, float]:
    # BodyParts3D uses millimetres with Z as superior. glTF uses metres with Y up.
    x, y, z = value
    return (x * 0.001, z * 0.001, -y * 0.001)


def transform_normal(value: tuple[float, float, float]) -> tuple[float, float, float]:
    x, y, z = value
    length = math.sqrt(x * x + y * y + z * z) or 1.0
    return (x / length, z / length, -y / length)


def parse_obj(text: str) -> tuple[list[float], list[float], list[int]]:
    source_positions: list[tuple[float, float, float]] = []
    source_normals: list[tuple[float, float, float]] = []
    positions: list[float] = []
    normals: list[float] = []
    indices: list[int] = []
    remap: dict[tuple[int, int | None], int] = {}

    def resolve(index: int, size: int) -> int:
        return index - 1 if index > 0 else size + index

    for raw in text.splitlines():
        line = raw.strip()
        if line.startswith("v "):
            source_positions.append(tuple(map(float, line.split()[1:4])))
        elif line.startswith("vn "):
            source_normals.append(tuple(map(float, line.split()[1:4])))
        elif line.startswith("f "):
            face: list[int] = []
            for token in line.split()[1:]:
                parts = token.split("/")
                p_index = resolve(int(parts[0]), len(source_positions))
                n_index = None
                if len(parts) >= 3 and parts[2]:
                    n_index = resolve(int(parts[2]), len(source_normals))
                key = (p_index, n_index)
                if key not in remap:
                    remap[key] = len(positions) // 3
                    positions.extend(transform_position(source_positions[p_index]))
                    if n_index is not None:
                        normals.extend(transform_normal(source_normals[n_index]))
                    else:
                        normals.extend((0.0, 1.0, 0.0))
                face.append(remap[key])
            for offset in range(1, len(face) - 1):
                indices.extend((face[0], face[offset], face[offset + 1]))

    if not positions or not indices:
        raise ValueError("OBJ contained no usable triangles")
    return positions, normals, indices


def combine(parts: list[tuple[list[float], list[float], list[int]]]) -> tuple[list[float], list[float], list[int]]:
    positions: list[float] = []
    normals: list[float] = []
    indices: list[int] = []
    vertex_offset = 0
    for part_positions, part_normals, part_indices in parts:
        positions.extend(part_positions)
        normals.extend(part_normals)
        indices.extend(index + vertex_offset for index in part_indices)
        vertex_offset += len(part_positions) // 3
    return positions, normals, indices


def vector_bounds(values: list[float]) -> tuple[list[float], list[float]]:
    axes = [values[index::3] for index in range(3)]
    return [min(axis) for axis in axes], [max(axis) for axis in axes]


def add_view(binary: bytearray, views: list[dict], payload: bytes, target: int | None) -> int:
    align4(binary)
    offset = len(binary)
    binary.extend(payload)
    view: dict[str, int] = {"buffer": 0, "byteOffset": offset, "byteLength": len(payload)}
    if target is not None:
        view["target"] = target
    views.append(view)
    return len(views) - 1


def build_glb(source_text: dict[str, str]) -> tuple[bytes, list[dict]]:
    binary = bytearray()
    buffer_views: list[dict] = []
    accessors: list[dict] = []
    materials: list[dict] = []
    meshes: list[dict] = []
    nodes: list[dict] = []
    manifest_structures: list[dict] = []

    for spec in STRUCTURES:
        parsed = [parse_obj(source_text[name]) for name in spec.source_files]
        positions, normals, indices = combine(parsed)
        minimum, maximum = vector_bounds(positions)

        position_view = add_view(binary, buffer_views, struct.pack(f"<{len(positions)}f", *positions), 34962)
        position_accessor = len(accessors)
        accessors.append({
            "bufferView": position_view,
            "componentType": 5126,
            "count": len(positions) // 3,
            "type": "VEC3",
            "min": minimum,
            "max": maximum,
        })

        normal_view = add_view(binary, buffer_views, struct.pack(f"<{len(normals)}f", *normals), 34962)
        normal_accessor = len(accessors)
        accessors.append({
            "bufferView": normal_view,
            "componentType": 5126,
            "count": len(normals) // 3,
            "type": "VEC3",
        })

        index_view = add_view(binary, buffer_views, struct.pack(f"<{len(indices)}I", *indices), 34963)
        index_accessor = len(accessors)
        accessors.append({
            "bufferView": index_view,
            "componentType": 5125,
            "count": len(indices),
            "type": "SCALAR",
            "min": [min(indices)],
            "max": [max(indices)],
        })

        material_index = len(materials)
        materials.append({
            "name": f"{spec.display_name} holographic proof material",
            "pbrMetallicRoughness": {
                "baseColorFactor": list(spec.color),
                "metallicFactor": 0.12,
                "roughnessFactor": 0.34,
            },
            "alphaMode": "BLEND",
            "doubleSided": True,
        })

        mesh_index = len(meshes)
        meshes.append({
            "name": spec.atlas_id,
            "primitives": [{
                "attributes": {"POSITION": position_accessor, "NORMAL": normal_accessor},
                "indices": index_accessor,
                "material": material_index,
                "mode": 4,
            }],
        })
        nodes.append({
            "name": spec.atlas_id,
            "mesh": mesh_index,
            "extras": {
                "atlasId": spec.atlas_id,
                "displayName": spec.display_name,
                "sourceFiles": list(spec.source_files),
                "reviewStatus": "TECHNICAL PROOF — NOT MEDICALLY APPROVED",
            },
        })
        manifest_structures.append({
            "atlasId": spec.atlas_id,
            "nodeName": spec.atlas_id,
            "sourceFiles": list(spec.source_files),
            "vertexCount": len(positions) // 3,
            "triangleCount": len(indices) // 3,
            "boundsMeters": {"min": minimum, "max": maximum},
        })

    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "Atlas of the Body standard-library proof builder",
            "copyright": "BodyParts3D © DBCLS, CC BY 4.0; modified proof asset",
        },
        "scene": 0,
        "scenes": [{"name": "Right shoulder technical proof", "nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": materials,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(binary)}],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    json_chunk = bytearray(json_bytes)
    align4(json_chunk, 0x20)
    align4(binary)
    total_length = 12 + 8 + len(json_chunk) + 8 + len(binary)
    glb = bytearray(struct.pack("<III", 0x46546C67, 2, total_length))
    glb.extend(struct.pack("<II", len(json_chunk), 0x4E4F534A))
    glb.extend(json_chunk)
    glb.extend(struct.pack("<II", len(binary), 0x004E4942))
    glb.extend(binary)
    return bytes(glb), manifest_structures


def main() -> None:
    if sha256(SOURCE_ARCHIVE) != EXPECTED_ARCHIVE_SHA256:
        raise SystemExit("Source archive checksum does not match the verified provenance record")

    required_files = {name for structure in STRUCTURES for name in structure.source_files}
    source_text: dict[str, str] = {}
    with zipfile.ZipFile(SOURCE_ARCHIVE) as archive:
        members = {Path(name).name: name for name in archive.namelist()}
        missing = required_files.difference(members)
        if missing:
            raise SystemExit(f"Required source OBJ files are missing: {sorted(missing)}")
        for name in sorted(required_files):
            source_text[name] = archive.read(members[name]).decode("ascii")

    glb, structure_manifest = build_glb(source_text)
    OUTPUT_ASSET.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_DATA.mkdir(parents=True, exist_ok=True)
    OUTPUT_ASSET.write_bytes(glb)

    structures_json = [{
        "atlasId": spec.atlas_id,
        "displayName": spec.display_name,
        "region": "right shoulder",
        "structureType": spec.structure_type,
        "placeholderDescription": spec.placeholder,
        "source": {
            "dataset": "BodyParts3D Release 4.0",
            "fmaId": spec.fma_id,
            "representationId": spec.representation_id,
            "elementFiles": list(spec.source_files),
            "license": "CC BY 4.0",
        },
        "reviewStatus": "TECHNICAL PROOF — NOT MEDICALLY APPROVED",
    } for spec in STRUCTURES]
    (OUTPUT_DATA / "structures.json").write_text(json.dumps(structures_json, indent=2) + "\n")

    mesh_map = {item["atlasId"]: {
        "nodeName": item["nodeName"],
        "sourceFiles": item["sourceFiles"],
    } for item in structure_manifest}
    (OUTPUT_DATA / "mesh-map.json").write_text(json.dumps(mesh_map, indent=2) + "\n")

    asset_manifest = {
        "assetRevision": "bodyparts3d-r4-proof-1",
        "file": "/assets/shoulder-proof.glb",
        "byteSize": len(glb),
        "sha256": hashlib.sha256(glb).hexdigest(),
        "sourceArchive": SOURCE_ARCHIVE.name,
        "sourceArchiveSha256": EXPECTED_ARCHIVE_SHA256,
        "license": "CC BY 4.0",
        "attribution": "BodyParts3D, © The Database Center for Life Science, licensed under CC BY 4.0. Modified for a local technical proof; not medically approved product content.",
        "modifications": [
            "Selected six OBJ element files representing five right-shoulder structures",
            "Combined two source elements into one pectoralis-major mesh",
            "Converted millimetres to metres",
            "Converted source Z-up coordinates to glTF Y-up coordinates",
            "Applied proof-only holographic materials",
            "Packed geometry into one glTF 2.0 binary file",
        ],
        "knownLimitations": [
            "Deltoid and supraspinatus were not available in the selected reduced source package",
            "No source mesh has received human anatomical approval",
            "The source OBJ header contains a legacy CC BY-SA 2.1 Japan notice while the publisher's current database page states CC BY 4.0; public distribution remains blocked pending legal review",
        ],
        "structures": structure_manifest,
    }
    (OUTPUT_DATA / "asset-manifest.json").write_text(json.dumps(asset_manifest, indent=2) + "\n")
    print(f"Built {OUTPUT_ASSET.relative_to(ROOT)} ({len(glb):,} bytes)")
    print(f"SHA-256 {asset_manifest['sha256']}")
    print(f"Structures {len(structure_manifest)}")


if __name__ == "__main__":
    main()

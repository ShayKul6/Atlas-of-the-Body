#!/usr/bin/env python3
"""Build the local full-body viewer GLB from the verified BodyParts3D skin OBJ."""

from __future__ import annotations

import json
import struct
import zipfile
from pathlib import Path

from build_proof_asset import (
    EXPECTED_ARCHIVE_SHA256,
    SOURCE_ARCHIVE,
    add_view,
    align4,
    parse_obj,
    sha256,
    vector_bounds,
)


ROOT = Path(__file__).resolve().parents[1]
SOURCE_FILE = "FJ2810.obj"
OUTPUT_ASSET = ROOT / "technical-proof/public/assets/body-surface.glb"
OUTPUT_MANIFEST = ROOT / "technical-proof/public/data/body-manifest.json"


def neutralize_pelvic_surface(source_text: str) -> str:
    """Flatten the narrow anterior genital protrusion for a neutral learning silhouette."""
    output: list[str] = []
    for line in source_text.splitlines():
        if not line.startswith("v "):
            output.append(line)
            continue
        _, x_text, y_text, z_text = line.split()[:4]
        x, y, z = float(x_text), float(y_text), float(z_text)
        if 650.0 <= z <= 850.0 and abs(x) <= 60.0 and y < -150.0:
            edge_x = max(0.0, min(1.0, (60.0 - abs(x)) / 25.0))
            edge_z = min(max((z - 650.0) / 40.0, 0.0), max((850.0 - z) / 40.0, 0.0), 1.0)
            blend = edge_x * edge_z
            y = y + (-150.0 - y) * blend
        output.append(f"v {x:.6f} {y:.6f} {z:.6f}")
    return "\n".join(output) + "\n"


def build_glb(source_text: str) -> tuple[bytes, dict]:
    positions, normals, indices = parse_obj(source_text)
    minimum, maximum = vector_bounds(positions)
    binary = bytearray()
    buffer_views: list[dict] = []

    position_view = add_view(binary, buffer_views, struct.pack(f"<{len(positions)}f", *positions), 34962)
    normal_view = add_view(binary, buffer_views, struct.pack(f"<{len(normals)}f", *normals), 34962)
    index_view = add_view(binary, buffer_views, struct.pack(f"<{len(indices)}I", *indices), 34963)

    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "Atlas of the Body full-body viewer builder",
            "copyright": "BodyParts3D © DBCLS; modified local proof asset",
        },
        "scene": 0,
        "scenes": [{"name": "Full-body orientation viewer", "nodes": [0]}],
        "nodes": [{
            "name": "aot-body-surface",
            "mesh": 0,
            "extras": {
                "atlasId": "aot-body-surface",
                "displayName": "Adult body surface",
                "sourceFile": SOURCE_FILE,
                "reviewStatus": "TECHNICAL PROOF — NOT MEDICALLY APPROVED",
            },
        }],
        "meshes": [{
            "name": "aot-body-surface",
            "primitives": [{
                "attributes": {"POSITION": 0, "NORMAL": 1},
                "indices": 2,
                "material": 0,
                "mode": 4,
            }],
        }],
        "materials": [{
            "name": "Pearl anatomy material",
            "pbrMetallicRoughness": {
                "baseColorFactor": [0.72, 0.28, 0.30, 1.0],
                "metallicFactor": 0.0,
                "roughnessFactor": 0.62,
            },
            "doubleSided": True,
        }],
        "accessors": [
            {
                "bufferView": position_view,
                "componentType": 5126,
                "count": len(positions) // 3,
                "type": "VEC3",
                "min": minimum,
                "max": maximum,
            },
            {
                "bufferView": normal_view,
                "componentType": 5126,
                "count": len(normals) // 3,
                "type": "VEC3",
            },
            {
                "bufferView": index_view,
                "componentType": 5125,
                "count": len(indices),
                "type": "SCALAR",
                "min": [min(indices)],
                "max": [max(indices)],
            },
        ],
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

    manifest = {
        "file": "/assets/body-surface.glb",
        "sourceFile": SOURCE_FILE,
        "displayName": "Adult body surface",
        "byteSize": len(glb),
        "vertexCount": len(positions) // 3,
        "triangleCount": len(indices) // 3,
        "boundsMeters": {"min": minimum, "max": maximum},
        "attribution": "BodyParts3D, © The Database Center for Life Science. Modified for a local, non-medically-approved viewer proof.",
        "notice": "Proof-only source. Public distribution remains blocked pending licence review.",
        "modifications": ["Anterior pelvic surface flattened to create a neutral, non-explicit learning silhouette."],
    }
    return bytes(glb), manifest


def main() -> None:
    if sha256(SOURCE_ARCHIVE) != EXPECTED_ARCHIVE_SHA256:
        raise SystemExit("Source archive checksum does not match the verified provenance record")

    with zipfile.ZipFile(SOURCE_ARCHIVE) as archive:
        members = {Path(name).name: name for name in archive.namelist()}
        if SOURCE_FILE not in members:
            raise SystemExit(f"Required source OBJ is missing: {SOURCE_FILE}")
        source_text = neutralize_pelvic_surface(archive.read(members[SOURCE_FILE]).decode("ascii"))

    glb, manifest = build_glb(source_text)
    OUTPUT_ASSET.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_ASSET.write_bytes(glb)
    OUTPUT_MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"Built {OUTPUT_ASSET.relative_to(ROOT)} ({len(glb):,} bytes)")
    print(f"Vertices: {manifest['vertexCount']:,}; triangles: {manifest['triangleCount']:,}")


if __name__ == "__main__":
    main()

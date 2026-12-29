# BodyParts3D proof-asset provenance

**Status:** Acquired for the authorized narrow technical proof only  
**Retrieval date:** 2026-08-29 (Asia/Jerusalem)  
**Release use:** Not approved  
**Medical approval:** None; human anatomical review is still required  

## Selected source

- **Dataset:** BodyParts3D Release 4.0
- **Publisher/licensor:** The Database Center for Life Science (DBCLS), Research Organization of Information and Systems
- **Reference model:** Adult human male whole-body model
- **Official download page:** https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
- **Selected data page and DOI:** https://dbarchive.biosciencedbc.jp/en/bodyparts3d/data-8.html — DOI `10.18908/lsdba.nbdc00837-008`
- **Release note:** https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20130619/release_4.0_e.html
- **Official licence page:** https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- **Licence last updated by publisher:** 2025-02-27

The official data page describes the selected archive as the 99%-reduced PART-OF-tree package, containing 1,258 element-specific Wavefront OBJ files. The direct file URLs required no account, payment, trial, click-through acceptance, or vendor contact.

## Acquired files

| Local file | Exact official URL | Bytes | SHA-256 | Purpose |
|---|---|---:|---|---|
| `source/partof_BP3D_4.0_obj_99.zip` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_BP3D_4.0_obj_99.zip | 64,888,505 | `9fbc713fffeee924a5a657d9813d84d7eb957bded63adb854931dd5e3eb61c97` | Smallest official Release 4.0 mesh package; 1,258 OBJ entries |
| `source/partof_parts_list_e.txt` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_parts_list_e.txt | 59,351 | `9224080557053e6f1322f1e13ab27f0ecde0db19bb3b505f0631afad230eeebd` | English FMA concept-to-representation mapping |
| `source/partof_element_parts.txt` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_element_parts.txt | 651,179 | `3f5f6df1028eb122b30de77c711597b6bb8e5541658e5985859fd228adbf88ea` | Concept-to-element OBJ mapping |
| `source/isa_BP3D_4.0_obj_99.zip` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_BP3D_4.0_obj_99.zip | 142,903,898 | `40665852c49f218326590e204db91064a1ecfc3c6f8cbd7bbbcaac62c7cd409e` | Richer 99%-reduced package used for selectable major-muscle groups; 2,234 OBJ entries |
| `source/isa_parts_list_e.txt` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_parts_list_e.txt | 128,086 | `ab7796deedd49205e77f3609a1cb8c53e2bbee14ecb5c9a6ca05227469780513` | Richer English concept-to-representation mapping |
| `source/isa_element_parts.txt` | https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_element_parts.txt | 1,142,159 | `a3de74423f943b0d724ae8f59b3a817f87c423a544f8db98113b1980817cbeaf` | Richer concept-to-element OBJ mapping |

Source headers recorded during retrieval:

- Mesh archive: `Content-Length: 64888505`, `Last-Modified: Wed, 22 May 2013 06:45:40 GMT`, `ETag: "3de1eb9-4dd48e9fe8d00"`.
- English parts table: `Content-Length: 59351`, `Last-Modified: Wed, 22 May 2013 03:15:00 GMT`, `ETag: "e7d7-4dd45f8977500"`.
- Element table: `Content-Length: 651179`, `Last-Modified: Wed, 22 May 2013 05:53:10 GMT`, `ETag: "9efab-4dd482e3d5d80"`.

## Verification performed

- Exact archive byte count matches the official HTTP `Content-Length`.
- `unzip -tq` reported no errors.
- The ZIP contains 1,258 entries, all ending in `.obj`, matching the official data-page count.
- Both mapping files are readable ASCII text.
- Checksums above were calculated after retrieval and integrity testing.
- Sample bilateral source mapping was confirmed:

| Anatomy | FMA concept | BodyParts3D representation | Element OBJ |
|---|---|---|---|
| Right clavicle | `FMA13322` | `BP10225` | `FJ3362.obj` |
| Left clavicle | `FMA13323` | `BP10007` | `FJ3237.obj` |
| Right scapula | `FMA13395` | `BP10144` | `FJ3384.obj` |
| Left scapula | `FMA13396` | `BP10159` | `FJ3279.obj` |
| Right humerus | `FMA23130` | `BP10197` | `FJ3368.obj` |
| Left humerus | `FMA23131` | `BP10189` | `FJ3262.obj` |

The richer IS-A archive was added only after the smaller package proved unable to map most requested major muscles. Its byte count matches the official HTTP `Content-Length`, its ZIP test is clean, and it contains 2,234 OBJ entries matching the official package description.

## Licence and attribution

The publisher's current licence page states that the BodyParts3D database is licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. It expressly permits acquiring, redistributing, and creating and distributing derivative works from part or all of the database, subject to attribution.

- **Licence:** https://creativecommons.org/licenses/by/4.0/
- **Legal code:** https://creativecommons.org/licenses/by/4.0/legalcode.en
- **Publisher-required attribution:** “BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International”.

When a source or adapted mesh is shared, Atlas of the Body must retain the attribution, link to the source and licence where reasonably practicable, identify modifications, and retain prior modification notices supplied with the material.

### Permitted for this proof, subject to attribution

- Inspecting and extracting part or all of the archive.
- Selecting a shoulder-region subset.
- Renaming, segmenting, repairing, retopologizing, decimating, compressing, and recoloring geometry.
- Converting OBJ geometry to Blender and glTF/GLB.
- Creating and testing commercial web/mobile derivatives in any media or format.
- Self-hosting the source or adapted data and distributing it at runtime.

### Restrictions and obligations

- Do not imply DBCLS, NBDC, Creative Commons, or the source authors endorse Atlas of the Body or medically approve its output.
- Do not omit attribution, licence identification, source linkage where practicable, or modification notices when sharing.
- Do not apply legal terms or effective technological measures that prevent recipients from exercising rights granted by CC BY 4.0 in the licensed material.
- Patent, trademark, privacy, publicity, and other third-party rights are not granted by CC BY 4.0.
- The material is provided without warranties of accuracy, non-infringement, or fitness for a particular purpose.

## Unresolved legal and medical questions

1. The download page links the exact Release 4.0 archive to the database's current CC BY 4.0 licence, while the extracted OBJ headers state CC BY-SA 2.1 Japan. The current publisher statement is sufficient for this internal proof acquisition, but public/commercial distribution remains blocked until the conflict, the 2025 update's application to the 2013 files, and the evidence to retain are reviewed.
2. Whether normal CDN access control, app packaging, or asset-protection measures could become prohibited downstream restrictions must be reviewed for the actual distribution design.
3. The 99%-reduced geometry is not proven medically accurate, topologically production-ready, or sufficiently detailed for the approved MVP inventory.
4. The source is one adult male reference configuration and must not be represented as universal anatomy.
5. An initial metadata search found bilateral clavicles, scapulae, and humeri, but did not expose many required rotator-cuff and shoulder structures and showed some apparently one-sided muscle records. Absence from this table is not yet proof of absence from all source geometry, but it blocks any completeness claim.
6. FMA-linked source identifiers must not replace Atlas of the Body's TA2-based terminology mapping or stable internal IDs.
7. No source geometry, mapping, derivative, movement, attachment, or laterality is medically approved until the required human review passes.

## Extraction and conversion plan

1. Keep these downloaded files immutable; all work occurs in a separate quarantined working directory.
2. Freeze the narrow proof inventory: bilateral clavicles, scapulae, proximal humeri, and only the minimum available context needed to test selection and hiding.
3. Resolve FMA concepts through `partof_parts_list_e.txt`, then resolve each concept to `FJ*.obj` elements through `partof_element_parts.txt`.
4. Extract only the selected OBJ files; record every source FMA ID, representation ID, element ID, and source checksum.
5. Import the subset into Blender without altering the archive. Audit coordinate system, scale, anatomical position, laterality, normals, topology, intersections, and mesh separability.
6. Map each usable mesh to an independent Atlas of the Body ID. Source filenames, BodyParts3D IDs, and glTF indices remain external mappings only.
7. Generate a static GLB proof with neutral/holographic materials; do not add animation until static mapping and selection pass.
8. Validate the GLB, compare source/output geometry, measure size and performance, and obtain human anatomical review before treating any result as educational content.

This acquisition proves only that an official, portable, zero-cost source can enter the technical pipeline. It does not select the release asset.

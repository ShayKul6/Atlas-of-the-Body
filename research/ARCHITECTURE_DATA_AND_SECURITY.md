# Body Atlas — Technical Architecture, Data & Security Decision Memo

**Date:** 28 August 2026  
**Status:** Proposed architecture; not an accepted product decision  
**Scope:** Non-implementation planning for the web-first MVP and its future mobile path

## Executive decision

Body Atlas should use a **web-native Progressive Web Application backed by a portable, managed modular monolith**:

- Responsive semantic web UI surrounding a WebGL2 3D viewer
- WebGPU only as an optional enhancement while its browser availability remains incomplete
- A same-origin backend-for-frontend/API rather than direct browser access to databases
- Managed OpenID Connect authentication
- Managed PostgreSQL as the transactional system of record
- Object storage and a CDN for immutable, versioned 3D assets
- A structured headless content studio for non-technical authors
- A separate, medically controlled publishing pipeline that creates immutable delivery releases
- An offline operation queue and explicitly selected regional content packages
- Vendor-neutral telemetry through OpenTelemetry
- Managed point-in-time database recovery plus independent, tested backups

Start with one deployable application service and one worker, organized internally into identity, content, progress, publishing and administration modules. Do **not** begin with microservices, a graph database, a full-body offline download, direct database access from clients, or separate native applications.

This path fits the current whole-body-overview plus shoulder-and-arm MVP while preserving a later Capacitor or dedicated-native route. Capacitor can package web applications for iOS and Android and expose native APIs, but it should be adopted only after the real assets pass phone tests in both a browser and native container. [Capacitor documentation](https://capacitorjs.com/docs)

## Why this architecture

The dominant technical risks are not ordinary page traffic. They are:

1. Large 3D downloads and decoded GPU memory on phones
2. Stable mapping between medical concepts, content and changing mesh assets
3. Incorrect or unauthorized medical publishing
4. Cross-user progress exposure
5. Offline retries and multi-device conflicts
6. Asset bandwidth and telemetry costs
7. Recoverability after content, user or infrastructure mistakes

The recommended architecture gives these risks explicit boundaries without imposing the operating cost of a distributed system.

## Major components and trust boundaries

```text
Learner browser / future mobile container
 ├─ Semantic application UI and accessible text navigation
 ├─ WebGL2 renderer; optional WebGPU enhancement
 ├─ IndexedDB: outbox, package metadata, local state
 └─ Cache storage/native filesystem: selected immutable asset packages
                    │ HTTPS, authenticated API
                    ▼
Edge: DNS, CDN, TLS, WAF, DDoS and rate controls
 ├─ Static application shell
 ├─ Published content manifests
 └─ Versioned 3D/media assets
                    │
                    ▼
Backend-for-frontend / modular application
 ├─ Session and authorization boundary
 ├─ Learner/profile API
 ├─ Progress and synchronization module
 ├─ Content delivery module
 ├─ Publishing control module
 ├─ Privacy/export/deletion module
 └─ Administration module
        │             │               │
        ▼             ▼               ▼
 Managed identity   PostgreSQL      Queue + worker
 provider           system of      validation, publishing,
                    record          export and deletion jobs

Content editor/reviewer
        │ privileged authentication and MFA
        ▼
Structured content studio
        │ draft/review records; never direct public publishing
        ▼
Validation and approval gate
        ├─ immutable release manifest + checksum
        ├─ delivery snapshot
        └─ versioned 3D/media references

Telemetry boundary
 ├─ privacy-filtered client performance
 ├─ API metrics, traces and structured logs
 └─ protected audit/security event store
```

The public application must continue serving the last good published release if the content studio is unavailable. Draft content must never be reachable through public delivery APIs.

## Architectural paths considered

| Path | Advantages | Material disadvantages | Decision |
|---|---|---|---|
| **Portable managed modular monolith**: web/PWA, API, managed PostgreSQL, object/CDN, managed identity, structured CMS | Strong data integrity, portable formats, controlled publishing, moderate operating burden, natural path to mobile container | Requires explicit sync and publish workflow design | **Recommended** |
| **PostgreSQL BaaS-first**, such as Supabase-style auth/database/storage | Fast for a small team; PostgreSQL and row-level security improve portability | Easy to expose too much data directly; backups, storage and identity may have separate recovery behavior; service limits and add-on costs require review | Acceptable deployment profile if the API boundary and independent exports remain |
| **Firebase/client-first** | Mature client SDK and automatic offline behavior | Document model is less natural for the connected anatomy graph; default offline conflicts are last-write-wins, which is insufficient for mastery and attempts; higher data-model lock-in | Not the default |
| **Single hyperscaler managed stack** using AWS, Azure or Google Cloud managed compute, PostgreSQL, identity, object storage and CDN | Strong governance, recovery and scaling controls; fewer cross-vendor boundaries | More cloud design and operational skill required; premature infrastructure can slow a small MVP | Strong choice if an experienced operator owns it |
| **Unity-first web/native client** with the same backend | Strong 3D tooling and a direct native route; current Unity 6 documentation supports selected iOS and Android browsers | Heavier runtime, web/UI integration, accessibility and memory must be demonstrated with real assets | Contingency path if web-native rendering fails |
| **Separate Swift/Kotlin or game-engine native clients** | Highest platform-specific performance and offline control | Multiple client implementations, slower iteration and much higher QA burden | Later only, after evidence that the shared web client cannot meet requirements |

Current Unity documentation lists support for iOS Safari 15+ and Android Chrome 58+, so it is a realistic comparison path rather than an automatic rejection. Its suitability remains an empirical product question. [Unity 6 browser compatibility](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-browsercompatibility.html)

A Firebase-style implementation should not determine the Body Atlas conflict model: its documented offline behavior uses last-write-wins for multiple changes to one document. Body Atlas needs append-only attempts, idempotency and server-derived mastery. [Firestore offline behavior](https://firebase.google.com/docs/firestore/manage-data/enable-offline)

## Rendering and asset architecture

### Browser baseline

- WebGL2 is the required baseline.
- WebGPU may improve rendering and GPU computation, but must be feature-detected and cannot be required while MDN classifies it as limited availability. [MDN WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)
- Renderer-specific code should sit behind a small adapter for loading, picking, visibility, highlighting, animation and performance telemetry.
- Three.js and Babylon.js should be compared during the proof of concept; no library choice is required in this memo.

The canvas must not be the only way to navigate or understand anatomy. Search, region trees, structure lists, labels, lesson text and question controls remain semantic HTML. This supports the existing accessibility policy and WCAG requirements for text alternatives and keyboard operation. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Asset format and packaging

Use glTF/GLB 2.0 as the delivery interchange format while retaining editable source assets separately. Khronos defines glTF as an API-neutral, compact runtime delivery format. It also explicitly states that mesh names are not necessarily unique, so filenames and mesh names cannot be Body Atlas identifiers. [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

Asset packages should be split by:

- Region
- Anatomy system or visibility group
- Level of detail
- Texture quality
- Animation set
- Asset revision

Do not ship a maximum-detail whole body as one file. Avoid the opposite extreme of thousands of tiny requests; the technical-art pipeline should determine bundles that balance selective loading, request overhead and cache reuse.

Candidate optimizations include:

- Geometry simplification and explicit levels of detail
- Meshopt or Draco compression, selected by measured decode cost
- KTX2/Basis Universal textures
- Mipmaps and device-appropriate texture variants
- Lazy loading of animations and non-visible systems
- Worker-based decoding where the selected renderer supports it

The ratified `KHR_texture_basisu` extension is specifically intended to improve transmission efficiency and reduce GPU memory footprint. [Khronos KTX2/Basis extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu)

### Asset identity and delivery

Every produced file receives:

- `asset_revision_id`
- Cryptographic content hash
- Byte size
- MIME type
- Compression/decoder requirements
- LOD and device tier
- Included anatomy IDs
- Source-asset and license references
- Validation status
- Release eligibility

CDN object names must contain their content hash or immutable revision. A short-lived release manifest selects those immutable objects. Versioned filenames simplify cache correctness and rollback, as documented for CloudFront and common CDN designs. [CloudFront versioning guidance](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html)

Large-object range requests can improve partial recovery where the asset format and loader support them. [CloudFront range requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RangeGETs.html)

Signed URLs may limit casual or time-based access if a license requires authentication, but they are not DRM. A user who can render an asset can ultimately copy it. Web delivery, native distribution, offline caching and extraction risk must therefore be explicitly permitted by the asset license before commitment.

## Stable anatomy identifiers

### Identifier policy

Body Atlas must mint its own opaque identifiers independently of:

- Vendor mesh names
- Filenames
- English or Latin terms
- Anatomical hierarchy
- Current body region
- Content-management vendor IDs
- External terminology systems

Use a typed UUID, preferably UUIDv7 for newly created records:

`baid:v1:anatomy:<uuid>`

UUIDv7 is standardized by RFC 9562 and provides unique, time-ordered 128-bit identifiers. [RFC 9562](https://www.rfc-editor.org/info/rfc9562/)

Rules:

1. An anatomy ID is never reused or changed.
2. Renaming, translation or reclassification does not alter it.
3. Deleted concepts become `retired`; they are not physically removed from published history.
4. A retired record may identify one or more replacements with an explicit relationship.
5. Human-readable slugs are aliases, not keys.
6. External terminology codes are mappings with authority and version, not primary identifiers.
7. Left and right structures receive distinct addressable IDs where the model and learning interactions distinguish them.
8. Generic concepts and reference-body instances remain separable. For example, “deltoid muscle” can be a concept while the left and right mesh-addressable structures are reference-body instances.
9. Content always references an anatomy ID and content revision, never a mesh filename.
10. Asset mappings are version-specific.

### Mapping chain

```text
Anatomy entity
  ├─ preferred terms and search aliases
  ├─ external terminology mappings
  ├─ typed, sourced anatomy relationships
  ├─ content revisions and learning objectives
  └─ mesh mappings
       └─ asset revision → node identifier → selectable primitive(s)
```

A separate mapping manifest should connect stable anatomy IDs to deterministic node identifiers inserted during the controlled asset pipeline. Automated validation must reject duplicate IDs, missing mappings, unexpected laterality, orphan nodes and content that refers to absent structures.

## Data model

PostgreSQL is appropriate for the MVP. A typed relationship table provides the anatomy graph without adding a graph database. Dedicated search or graph infrastructure should be added only after real queries fail agreed latency or authoring requirements.

### Identity and privacy

- `user`
- `auth_identity` — provider and provider subject; email is never the primary key
- `learner_profile`
- `role`, `permission`, `role_binding`
- `consent_or_policy_acceptance`
- `session_metadata`
- `privacy_request`
- `export_job`
- `deletion_job`
- `organization` and `membership` — reserved for later institutional use, not required for the individual MVP

### Anatomy and terminology

- `anatomy_entity`
- `anatomy_term`
- `external_identifier`
- `anatomy_relationship`
- `region`, `system`, and classification membership
- `anatomy_variant`
- `source_reference`
- `asset_package`
- `asset_revision`
- `mesh_node`
- `mesh_mapping`
- `animation`
- `asset_provenance_and_license`

Every medically meaningful relationship must support source, reviewer and revision provenance.

### Authored learning content

- `content_item`
- `content_revision`
- `profile_variant` for Foundation and Student/MED
- `learning_objective`
- `lesson`, `lesson_step`
- `question`, `answer_option`
- `case`, `decision_step`
- `citation`
- `review`
- `approval`
- `content_release`
- `release_item`
- `published_manifest`

Flexible presentation blocks may use schema-validated JSON, but core identity, workflow, relationships, sources and permissions should remain relational and constrained.

### Learner progress and synchronization

- `attempt_event`
- `lesson_run`
- `lesson_completion`
- `progress_projection`
- `mastery_projection`
- `bookmark_operation`
- `bookmark`
- `preference`
- `device_registration`
- `sync_operation`
- `sync_cursor`
- `offline_package_install`

Attempts are immutable evidence. Progress and mastery are rebuildable projections, not the only stored record.

### Operational and audit records

- `privileged_audit_event`
- `publish_job`
- `validation_result`
- `correction_notice`
- `data_retention_action`
- `backup_restore_exercise`

## User roles and separation of duties

| Role | Allowed | Explicitly not allowed by default |
|---|---|---|
| Anonymous visitor, if approved | Public exploration content | Saving server progress or viewing private data |
| Learner | Own profile, progress, bookmarks, preferences, export and deletion | Any other learner’s records |
| Content editor | Create and revise drafts | Medical approval or production publication |
| Educational reviewer | Review learning design and assessment quality | Medical sign-off unless separately assigned |
| Medical reviewer | Approve/reject medical facts and mappings | Publish an unapproved revision |
| Publisher/release manager | Promote a completely approved release | Alter medical content during publication |
| Support/privacy operator | Narrow, audited support and privacy workflows | General database browsing or publishing |
| Operations/security administrator | Infrastructure and incident operations | Automatic medical approval rights |
| Auditor | Read-only audit and release evidence | Mutation |
| Service identity | One narrowly scoped automated function | Interactive login or broad administrative rights |

Administrator must not mean “all powers.” High-risk capabilities should be separate role bindings, time-limited where practical, and reauthenticated for publishing, role changes, exports and deletion overrides.

The API enforces authorization on every request and derives the learner identity from the verified session rather than accepting a user ID from the client. PostgreSQL row-level security can provide a second boundary, but must not be the sole control—database owners can bypass ordinary policies, and backup handling requires care. [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)

## Authentication and sessions

Use a managed identity provider supporting OpenID Connect, passkeys/WebAuthn, MFA, session revocation and account recovery.

For the browser:

- Prefer a backend-for-frontend that performs OAuth as a confidential client.
- Keep the learner session in `HttpOnly`, `Secure`, appropriately `SameSite` cookies.
- Do not store long-lived bearer or refresh tokens in browser storage.
- Use authorization code flow with PKCE where applicable.
- Protect cookie-authenticated mutations against CSRF.
- Rotate sessions after authentication or privilege changes.

Current OAuth best practice is defined in [RFC 9700](https://www.rfc-editor.org/info/rfc9700/), and the current browser-app guidance describes a backend component handling OAuth responsibilities. [RFC 10017](https://www.rfc-editor.org/rfc/rfc10017.html)

For privileged accounts:

- Require MFA from the first internal release.
- Prefer phishing-resistant passkeys/security keys.
- Do not accept SMS as the only privileged second factor.
- Provide controlled recovery, recovery-event alerts and immediate session revocation.

NIST SP 800-63B-4 recognizes WebAuthn as phishing-resistant because credentials are bound to the verifier’s domain. [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)

Future native clients should use the system browser for authorization rather than embedded credential collection, following [RFC 8252](https://www.rfc-editor.org/info/rfc8252/).

## Progress synchronization

### Core model

The server is canonical, but clients maintain a durable outbox. Each operation contains:

- `operation_id` generated once on the client
- Device ID
- Schema version
- Entity type
- Payload
- Client-observed time
- Optional base revision
- Content release ID
- Question/lesson revision ID

The server derives the user from the authenticated session and records its own acceptance sequence and timestamp. Client clocks are never used to order security-sensitive or scoring decisions.

A unique constraint on `(user_id, operation_id)` makes retries idempotent. The response returns acknowledgements, authoritative projections and a monotonically advancing sync cursor.

### Conflict rules

| Data type | Conflict rule |
|---|---|
| Question/challenge attempts | Append-only; identical operation IDs deduplicate |
| Lesson completion | Monotonic; completion cannot be undone by an older device |
| Mastery | Recomputed by the server from accepted attempts and the versioned mastery policy |
| Bookmarks | Per-structure add/remove operations with server ordering and tombstones |
| Preferences | Field-level last accepted revision, not replacement of the entire preference object |
| Study streak | Server-derived from accepted activity and the approved timezone policy |
| Content | Client pins a complete release; releases are never merged locally |
| Editor drafts | Online-only initially; no offline collaborative editing in the MVP |
| Future formal exams | Server-authoritative; offline results are untrusted unless a separately reviewed protocol is created |

The server recalculates scores. It never trusts a client-submitted “correct,” completion percentage, unlock or mastery value.

### Recovery cases to test

- Retry after a response is lost
- Two devices completing the same lesson
- Bookmark add and remove on different devices
- Device clock several hours or days wrong
- Old app schema after a content update
- Logout/login as another user on the same browser
- Reinstallation with pending operations
- Deletion request followed by an old device reconnecting
- Content correction while an old release is offline
- Partial batch acceptance

## Offline-selected content

Offline support should be explicit and package-based:

1. The user chooses a region or lesson.
2. The client obtains a versioned package manifest with sizes, hashes and required release.
3. It checks available storage and displays the download size.
4. Assets download to a temporary cache namespace.
5. Every object is hash-verified.
6. The new package becomes active only after complete validation.
7. The UI shows version, download status, last synchronization and pending operations.
8. Old packages are evicted by policy, but unsynchronized operations are never evicted.
9. The user can remove packages manually.

Use:

- Service worker cache for the application shell and immutable response assets
- IndexedDB for manifests, local content records, sync outbox and cursors
- Native filesystem storage if a later mobile container requires larger or more reliable packages

Browser storage may be evicted, even though applications can request persistent storage. [MDN storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)

Do not rely on Background Sync for correctness because it remains unavailable in some widely used browsers. Synchronize on application start, resume, regained connectivity and explicit user action; use Background Sync only as an enhancement. [MDN Background Synchronization](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API)

Offline eligibility is also a licensing decision. The application must not offer offline asset packages until the relevant license explicitly permits local caching and mobile distribution.

## Content authoring and publishing

### Authoring choice

Use a structured headless CMS or structured content studio, selected by an evaluation rather than brand preference. Mandatory capabilities are:

- Schema-defined structured records and relationships
- Friendly non-technical forms
- Drafts and immutable revision history
- Granular roles
- Separate medical approval and publication
- Comments and rejection reasons
- Batch release preview
- Webhooks or APIs for validation
- Complete export
- Localization support
- Vendor-independent Body Atlas IDs
- MFA/SSO for privileged accounts
- Predictable editor-seat and workflow pricing

Current commercial platforms demonstrate that custom roles and coordinated releases are realistic, although important governance capabilities may be enterprise-plan features. [Contentful roles](https://www.contentful.com/developers/docs/references/content-management-api/roles/), [Sanity content releases](https://www.sanity.io/docs/user-guides/content-releases)

A self-hosted content application can reduce data lock-in but transfers patching, uptime and security responsibility to Body Atlas. A fully custom editor should be chosen only if tested CMS candidates cannot enforce the medical workflow.

### Publication state machine

```text
Draft
  → Educational review, when required
  → Medical review
  → Approved
  → Release candidate
  → Automated validation
  → Publisher authorization
  → Published
  → Superseded / Retired / Corrected
```

Required controls:

- Author and medical approver must be distinct for medically material changes.
- Publishing cannot change the revision being approved.
- Every approval records identity, time, revision hash and decision.
- Every release contains exact content, anatomy, asset and application-schema versions.
- Automated checks validate anatomy references, mesh mappings, sources, license status, required translations, broken relationships and assessment answers.
- Publication produces an immutable delivery snapshot and signed or checksummed manifest.
- One atomic pointer identifies the active release.
- Rollback changes the pointer to a known-good release; it does not edit history.
- A correction can revoke affected content or packages quickly while preserving the audit trail.
- Draft/CMS APIs are never used directly by learners.

## Provisional performance budgets

These are proof-of-concept hypotheses, not accepted release budgets. The asset and UX specialists should refine them against the chosen minimum device.

| Measure | Provisional gate |
|---|---|
| LCP | ≤2.5 seconds at the 75th percentile |
| INP | ≤200 ms at the 75th percentile |
| CLS | ≤0.1 at the 75th percentile |
| Compressed application shell and renderer bootstrap | ≤1.5 MB before anatomy assets |
| Whole-body overview download | ≤8 MB compressed |
| Initial selectable shoulder package | ≤12 MB compressed |
| Optional detailed shoulder additions | ≤40 MB total, chunked |
| First useful whole-body interaction | ≤8 seconds on minimum phone at 10 Mbps/100 ms RTT |
| Shoulder selectable after request | ≤12 seconds under the same profile |
| Interaction frame rate | ≥30 FPS for at least 95% of a scripted ten-minute interaction |
| Selection feedback | Median ≤100 ms; p95 ≤200 ms |
| Memory | Provisional ≤400 MB process/decoded working set, with no browser reload or graphics-context loss in 30 minutes |
| MVP selected offline package | Provisional ≤100 MB |
| API reads | p95 ≤300 ms from the primary launch geography |
| Progress/sync acknowledgement | p95 ≤500 ms for an ordinary batch |

Google’s current Core Web Vitals thresholds are LCP 2.5 seconds, INP 200 ms and CLS 0.1 at the 75th percentile. These measure the page experience, so Body Atlas also needs 3D-specific metrics. [Web Vitals](https://web.dev/articles/vitals)

The proof of concept must record network transfer, decode time, first render, first selection, frame timing, long tasks, decoded texture/geometry memory, graphics-context loss and device temperature/battery observations.

## Hosting and scaling

### Initial topology

- Static application and published content at a CDN
- One primary application region selected after launch-market and data-residency decisions
- Managed PostgreSQL with high availability
- Stateless API instances capable of horizontal scaling
- Managed job queue and worker
- Private object-storage origin
- Separate staging and production environments
- Separate production credentials and encryption keys
- WAF, DDoS protection, rate limits and quotas at the edge

### Scaling order

1. Improve asset packaging and CDN hit rate.
2. Precompute delivery manifests and public content views.
3. Add API capacity horizontally.
4. Tune connection pooling, indexes and expensive queries.
5. Move heavy publish/export work to workers.
6. Add database read replicas only when measured read pressure justifies them.
7. Partition large attempt/audit tables only when size and maintenance evidence require it.
8. Extract a service only when ownership, scaling, security or deployment independence produces a demonstrated benefit.

No graph database, event broker cluster, Kubernetes platform or multi-region writable database is justified for the MVP.

## Cost controls

Track cost by service and by product unit:

- Registered user
- Monthly active learner
- Study hour
- Progress operation
- Published structure
- Region download
- Offline-package installation

Monthly cost should be modeled as:

`fixed platform + database + identity MAUs + API requests + asset storage + CDN egress + cache misses + telemetry ingestion/retention + email/support + backup copies`

Likely controls:

- Asset bytes and CDN egress budgets in every release
- Cost estimate attached to each asset package
- Long cache lifetimes for hashed assets
- Short cache lifetime only for release pointers
- CDN cache-key minimization
- Per-user and per-IP rate limits
- Daily spend anomaly alerts and monthly hard budget alerts
- Telemetry sampling and cardinality limits
- Lifecycle rules for old asset revisions, while preserving required source and license evidence
- Queue and upload size quotas
- Feature flags for expensive capabilities
- Low/base/high scenarios including repeated downloads and cache-miss events

A BaaS does not remove backup design. For example, Supabase documents that database backups do not include objects stored through its Storage API; those require a separate recovery plan. [Supabase backups](https://supabase.com/docs/guides/platform/backups)

## Observability and operating targets

Use OpenTelemetry APIs and conventions so traces, metrics and logs remain portable between monitoring vendors. OpenTelemetry is vendor-neutral and supports correlated traces, metrics and logs. [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/)

### Client signals

- Core Web Vitals
- Asset manifest/download/cache-hit timing
- Decode and first-render timing
- Time to first selection
- Frame-time distributions
- Graphics-context loss
- Package installation failures
- Offline storage failures and eviction
- Sync queue depth, oldest operation and retry count
- Application version, content release and asset revision
- Crash/error rate by device tier

Avoid raw user identifiers, email addresses, access tokens and detailed learning answers in telemetry.

### Server signals

- Request rate, latency and error rate
- Authentication and authorization failures
- Object-level authorization denials
- Progress deduplication rate
- Sync conflict and backlog rate
- Publish validation and rollback events
- Queue latency/failures
- Database connections, CPU, storage, replication and slow queries
- CDN hit ratio, origin bytes and egress
- Backup age and restore-test results
- Export/deletion completion and vendor failures

### Initial SLO proposals

- Published application/content availability: 99.9% monthly
- Authenticated progress API availability: 99.9% monthly
- Accepted progress operations lost: zero
- Online operations visible on another device: 99% within 60 seconds
- Critical content rollback initiated within 15 minutes of approval
- Privacy jobs complete within the approved policy period
- Backup restoration successfully rehearsed every quarter

Alerts should target user-visible SLO/error-budget consumption rather than every infrastructure fluctuation. [Google SRE alerting guidance](https://sre.google/workbook/alerting-on-slos/)

## Backup, restore and disaster recovery

### Proposed recovery objectives

| Data class | Proposed RPO | Proposed RTO |
|---|---:|---:|
| Learner progress and identity linkage | 15 minutes | 4 hours |
| Published content/release pointer | Near-zero through immutable release history | 1 hour |
| Draft content and reviews | 1 hour | 8 hours |
| 3D delivery assets | 24 hours if reproducible; near-zero for approved published objects | 8 hours |
| Audit/security records | 15 minutes | 8 hours |

These values require product-owner approval and provider testing.

### Backup design

- Managed PostgreSQL point-in-time recovery
- Daily encrypted snapshots with an approved retention period
- Periodic logical database exports in an open format
- Copies in a separate security account/project and, if legally permitted, another region
- Object-storage versioning for source, published assets and manifests
- Independent CMS exports including revisions, workflows and IDs
- Identity-provider export/recovery documentation
- Versioned infrastructure configuration and recovery runbook
- Protected license records, invoices and source provenance outside the operational database
- Backup encryption keys recoverable through a separately controlled procedure

Managed PITR restores must be tested rather than assumed; current managed PostgreSQL services restore to a new instance and restore duration depends on data size and logs. [Amazon RDS backup and PITR](https://docs.aws.amazon.com/AmazonRDS/latest/gettingstartedguide/managing-backup-restore.html)

Object versioning protects against overwrite and accidental deletion but charges for each full version and is not a substitute for an isolated backup. [S3 versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)

### Restore exercises

At least quarterly:

1. Restore database and objects into an isolated environment.
2. Validate users, approved content, source/reviewer history and mesh mappings.
3. Replay post-backup deletion records so deleted users are not resurrected.
4. Verify login/session key rotation.
5. Validate the active release and one rollback.
6. Record actual recovery point, recovery time, missing configuration and corrective actions.

## Privacy, export and deletion

### Data minimization

Do not collect:

- Personal medical or diagnostic information
- Exact date of birth unless legal analysis establishes necessity
- School/institution data for the individual MVP
- Precise location
- Contact lists
- Advertising identifiers
- Unnecessary device fingerprints

Separate:

- Essential operational telemetry
- Optional product analytics
- Learning progress needed for the user-facing service
- Security/audit records

Privacy-by-design guidance requires limiting collection, processing, retention and accessibility to what is necessary for each purpose. [ICO privacy by design](https://ico.org.uk/for-organisations/accountability-framework/data-protection-by-design-and-default/)

### Export

Provide a self-service export workflow that:

- Requires recent authentication
- Creates an audited asynchronous job
- Produces documented JSON and CSV files
- Includes profile, preferences, bookmarks, lesson history, attempts and mastery projections
- States content and policy versions
- Excludes other users, secrets and proprietary learning content
- Delivers through a short-lived, single-use link
- Automatically deletes the generated archive

This also supports access and portability obligations where applicable. GDPR Articles 15, 17 and 20 address access, erasure and portability. [Official GDPR text](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679)

### Deletion

The deletion state machine should:

1. Reauthenticate the requester.
2. Explain effects, billing and any lawful retention.
3. Revoke sessions and stop new synchronization.
4. Mark the account pending deletion for an approved short cancellation window, if legally permitted.
5. Delete identity-provider records, profile, progress, bookmarks, preferences and raw analytics links.
6. Propagate deletion to processors/vendors.
7. Retain only legally justified, minimized security or transaction evidence.
8. Record completion without preserving unnecessary identity.
9. Let backups age out under the disclosed schedule.
10. Maintain a tightly protected deletion journal so a later restore does not recreate deleted accounts.

Future native applications must expose deletion flows: Apple requires applications that support account creation to let users initiate deletion in the app, while Google Play requires an in-app path and an accessible web deletion resource. [Apple account deletion](https://developer.apple.com/support/offering-account-deletion-in-your-app/), [Google Play account deletion](https://support.google.com/googleplay/android-developer/answer/13327111)

Exact retention periods, minimum age, consent basis, launch territories and treatment of minors require privacy/legal review before production registration.

## Security baseline

Use OWASP ASVS 5.0.0 as the traceable verification catalogue, with provisional Level 2 coverage for the learner and administrative application plus additional controls for publishing and privacy administration. ASVS 5.0.0 is the current stable OWASP version. [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)

Required control families:

- TLS, HSTS and secure headers
- Restrictive Content Security Policy
- Contextual output encoding and injection prevention
- Secure cookie sessions and CSRF protection
- Managed authentication and passkey-capable MFA
- Deny-by-default, per-request and per-object authorization
- RLS as database defense in depth
- Rate limits, WAF, bot and cost-exhaustion controls
- Secret manager and managed encryption keys
- Separate production identities and least-privilege service accounts
- Dependency, secret, container and infrastructure scanning
- Software bill of materials and reproducible/signed release artifacts
- Protected branches and reviewed deployments
- Centralized audit logs with tamper protection
- Incident response, session revocation and content kill-switch procedures
- Independent security assessment before a broad public release

OWASP recommends least privilege, deny-by-default and authorization validation on every request. [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

### Upload and 3D processing controls

Editor uploads enter a private quarantine location and must pass:

- Authorized-role check and rate/size limits
- Allowlisted extension
- MIME and file-signature validation
- Generated storage filename
- Malware scan
- Parser in a sandboxed, resource-limited worker
- Archive expansion and decompression limits
- glTF schema and structural validation
- External-URI prohibition or strict allowlist
- Node-count, texture-dimension, polygon and animation limits
- Mapping and license validation
- Human preview before approval

OWASP specifically advises allowlisted types, distrust of client content types, generated filenames, size limits, isolated storage and sandbox or antivirus processing. [OWASP file-upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

## Threat model

| Threat | Impact | Principal mitigations | Verification |
|---|---|---|---|
| Credential stuffing or privileged phishing | Learner exposure or malicious publication | Managed identity, rate limits, breached-password protection, passkeys/MFA, recovery alerts | Auth abuse tests; privileged MFA evidence |
| Broken object authorization | One learner reads or changes another’s progress | Session-derived owner, per-object checks, RLS defense, opaque IDs, negative tests | Automated cross-user matrix and penetration test |
| Role escalation or misconfigured administrator | Unauthorized review, publish, export or deletion | Separate permissions, deny by default, reauthentication, audit, no universal admin | Role-policy test suite |
| Compromised editor publishes medical misinformation | Educational harm and trust loss | Two-person approval, immutable revision, publisher separation, validation, rollback/kill switch | Attempted workflow bypass and correction drill |
| Malicious 3D/media upload exploits a parser | Code execution, stored XSS or denial of service | Quarantine, sandbox, allowlists, signature checks, resource limits and patching | Malformed/oversized corpus testing |
| XSS or third-party script compromise | Session theft and content manipulation | CSP, output encoding, minimal third-party JavaScript, HttpOnly cookie, dependency controls | ASVS tests and CSP reporting |
| Client forges scores, unlocks or retries attempts | Invalid mastery and duplicate progress | Server scoring, immutable attempts, idempotency keys, release/question revisions | Replay and tampering tests |
| Multi-device or offline conflict loses progress | User data loss | Durable outbox, explicit per-type rules, server sequence, rebuildable projections | Interrupted and simultaneous-device suite |
| CDN cache poisoning or stale medical content | Incorrect content remains visible | Hashed objects, signed/checksummed manifest, controlled cache keys, short pointer TTL, revocation | Rollback and forced-correction exercise |
| Asset scraping or offline extraction | License breach and business loss | License-compatible assets, package authorization where required, watermark/provenance as appropriate | Legal license gate; access-control tests |
| API/download abuse exhausts budget | Outage or uncontrolled egress cost | WAF, quotas, per-user/IP limits, cache controls, spend alarms | Load and cost-exhaustion tests |
| Logs or analytics expose personal data | Privacy breach | Field allowlists, pseudonymous IDs, sampling, access control, retention, no tokens/answers | Log inspection and data-flow review |
| Insider/admin misuse | Content or privacy compromise | Separation of duties, just-in-time access, immutable audit and alerts | Periodic access review |
| Backup deletion, ransomware or failed restore | Permanent progress/content loss | Isolated copies, object versioning, PITR, independent exports and restore exercises | Measured quarterly restore |
| Dependency/CI compromise | Malicious client or backend release | Locked dependencies, SBOM, signing, secret scanning, protected deployment identities | Supply-chain review |
| Pathological asset causes device exhaustion | Browser crash, overheating or unusability | Asset budgets, validator limits, LOD, device-tier fallback, context-loss recovery | Real-device endurance testing |

OWASP’s maintained threat-modeling guidance recommends continuously asking what is being built, what can go wrong, what will be done about it and whether the response is adequate. [OWASP Threat Modeling](https://owasp.org/www-project-threat-modeling/)

## Decision gates

### Gate 0 — Required before a technical proof of concept

The master/product owner must decide or assign:

1. The exact minimum iPhone, Android phone, tablet and desktop test matrix
2. The network profile used for performance acceptance
3. The shoulder-and-arm structures included in the proof
4. Who may mint and retire stable anatomy IDs
5. One legally inspectable asset candidate with rights for evaluation; offline and commercial rights remain separate gates
6. The Foundation and Student/MED sample records used for mapping
7. Web-native renderer candidates and whether Unity receives a parallel comparison
8. WebGL2 as the baseline and WebGPU as optional
9. The provisional performance budgets and failure thresholds
10. Whether the proof tests one selected offline package
11. The accessible non-canvas navigation journey to test
12. A rule that the proof uses no production accounts or personal learner data

### Gate 1 — Technical proof exit

Evidence must show:

- Deterministic stable-ID-to-mesh mapping
- Selection, isolation, transparency, labels and movement
- Acceptable cold load, decode, memory, frame rate and touch response
- Whole-body overview plus shoulder progressive loading
- Accessible text/search alternative to core canvas navigation
- Recovery from graphics-context loss or unsupported quality
- One content correction/release swap
- One interrupted offline package download if offline is in scope
- Results on all minimum devices, not only developer hardware

Failure sends the project to asset rework, renderer comparison, lower visual scope or Unity/native evaluation. It must not be waived through optimism.

### Gate 2 — Before MVP implementation

Decide:

- Managed-cloud/BaaS deployment profile
- Identity provider
- CMS/content studio
- Launch geography and data region
- Whether anonymous study is allowed
- Minimum age and launch audience
- Exact offline content scope
- RPO/RTO and retention schedule
- Analytics purposes and consent model
- Final authorization matrix
- Provider exit/export requirements and cost scenarios

### Gate 3 — Before learner pilot

Require:

- Tested role and publish workflows
- Restore exercise
- Export and deletion test
- Multi-device/offline recovery suite
- Performance report from real devices
- Privacy data map and vendor inventory
- ASVS-based review with no unresolved critical/high findings
- Medical mapping and content approvals
- Cost dashboard and budget alerts
- Incident and urgent-correction exercise

### Gate 4 — Native distribution

Move to Capacitor or dedicated clients only if:

- Mobile-browser retention or performance materially limits the product
- Native storage improves the approved offline experience
- App-store reach justifies continuing release/compliance cost
- Authentication, deletion and privacy flows satisfy current store policies
- The actual packaged application passes device, accessibility, asset-license and store review gates

## Decisions and unknowns for human owners

- Medical authorities and terminology mappings remain owned by the anatomy specialist.
- Exact 3D license compatibility remains owned by legal and asset specialists.
- Age, minors, consent, retention and launch-country requirements need legal/privacy review.
- Device budgets need confirmation by the asset, UX and architecture workstreams together.
- The CMS, authentication and hosting vendors should not be selected until role, export, recovery, residency and cost requirements are scored.
- Institutional tenancy should not be implemented until the target customer decision supports it.
- Formal offline Exam Mode requires a separate integrity and threat model.
- The final product domain should eventually replace the temporary `baid` display namespace, while underlying UUIDs remain unchanged.

## Risks affected

This proposal directly mitigates:

- **R03:** stable IDs, versioned mesh mapping and validation
- **R04:** regional/LOD asset packaging and measurable phone budgets
- **R06:** structured non-technical authoring and controlled publishing
- **R10:** semantic alternatives outside the 3D canvas
- **R11:** data minimization, privacy jobs and analytics separation
- **R12:** managed identity, least privilege, MFA and secure publishing
- **R13:** canonical server, idempotent operations and explicit conflict rules
- **R14:** CDN, cost units, quotas and scale-on-evidence controls
- **R15:** glTF, PostgreSQL, exports, OpenTelemetry and immutable releases
- **R18:** a gated web-to-native path with account-deletion readiness

No risk should be marked controlled until its evidence and release gate are actually satisfied.

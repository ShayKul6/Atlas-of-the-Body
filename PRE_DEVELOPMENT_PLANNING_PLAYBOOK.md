# Pre-Development Planning Playbook

**Purpose:** Build strong foundations for any application or game before development begins.  
**Use:** Treat this as a living checklist, decision process, and failure-finding method—not paperwork that is completed once and forgotten.

## 1. The general way of thinking

Good planning is the disciplined reduction of uncertainty before expensive or irreversible work begins.

The goal is not to predict everything. The goal is to:

- Understand the real problem before choosing a solution.
- Separate facts, assumptions, decisions, and unknowns.
- Find the most dangerous ways the idea could fail.
- Test important assumptions cheaply and early.
- Keep decisions reversible until evidence justifies commitment.
- Define what success and failure look like before building.
- Protect users, data, money, reputation, and future maintainability.
- Build only the smallest end-to-end experience that proves meaningful value.

Core rule:

> Do not ask only “How can we build this?” Ask “Should this exist, for whom, under what conditions, what could make it fail, and what evidence would justify building it?”

No checklist can contain literally every future question. Therefore, use both:

1. The broad checklist in this document.
2. The repeatable question generator in Section 4 for every new component or decision.

## 2. Evidence language

Label important statements consistently:

- **Fact:** Supported by reliable evidence.
- **Assumption:** Believed to be true but not sufficiently tested.
- **Unknown:** Important information that is missing.
- **Decision:** A deliberate choice made by an accountable owner.
- **Constraint:** A boundary that cannot currently be changed.
- **Recommendation:** A proposed direction awaiting approval.

For every important assumption, record:

- Why it matters.
- Current confidence.
- What would prove or disprove it.
- Cheapest useful test.
- Owner.
- Decision deadline.
- Consequence if wrong.

Avoid turning an assumption into a “fact” merely because it appears repeatedly in documents.

## 3. Planning sequence

### Phase 1 — Intent and purpose

Define:

- What are we trying to change in the world or in a user’s life?
- Why is this worth solving?
- Why now?
- Why are we suited to work on it?
- What ethical boundaries will we not cross?
- What does the creator personally want from the project?
- What would make us willingly stop, pause, or change direction?

Output: one clear product-purpose statement and explicit boundaries.

### Phase 2 — Problem and audience

Ask:

- Who experiences the problem most strongly?
- How often does it occur?
- How painful, costly, risky, boring, confusing, or time-consuming is it?
- What does the user do today instead?
- Why are current solutions insufficient?
- Is the problem real, or are we mainly excited by the proposed technology?
- Who is the first narrow audience?
- Who is deliberately excluded from the first release?
- Who uses the product, who pays, and who approves its use?
- What knowledge, abilities, devices, languages, disabilities, and constraints do users have?
- Are there vulnerable users or high-stakes situations?

Output: primary user, buyer if different, problem statement, existing alternatives, and evidence gaps.

### Phase 3 — Value and differentiation

Ask:

- What important job does the product help the user complete?
- What outcome should improve?
- What is meaningfully better than existing alternatives?
- Can the value be explained in one sentence without jargon?
- Can the value be demonstrated, not merely claimed?
- Which parts are essential value and which are decoration?
- Why would someone start, return, recommend, or pay?
- What evidence would show that the differentiation is not important?

Output: value proposition, alternatives comparison, and falsifiable value hypothesis.

### Phase 4 — Product experience

Map the first complete user journey:

1. Discovery.
2. Entry or onboarding.
3. First meaningful action.
4. First value received.
5. Recovery from confusion or error.
6. Return visit.
7. Progress, purchase, sharing, or completion where relevant.
8. Leaving, exporting data, or deleting an account.

For games, also define:

- Core action or decision loop.
- Player goal and understandable rules.
- Meaningful choices and consequences.
- Feedback and reward rhythm.
- Challenge, pacing, difficulty, and failure recovery.
- Reasons to replay that do not rely on manipulation.
- Boundaries against dark patterns, exploitative monetization, or unhealthy compulsion.

Output: storyboard or no-code prototype covering the first five to ten minutes and at least one error path.

### Phase 5 — Scope and vertical slice

Define:

- What must the MVP prove?
- What is explicitly included?
- What is explicitly excluded?
- What is postponed?
- What is the smallest end-to-end vertical slice?
- Which features are dependencies and which can be removed?
- What change-control process prevents scope expansion?
- What result would make the MVP a failure even if it technically works?

Prefer one narrow, complete journey over many incomplete features.

Output: accepted MVP boundary, vertical slice, dependency map, and change rules.

### Phase 6 — Content, rules, and data model

Ask:

- What information or game rules exist?
- Who creates, reviews, approves, updates, and retires them?
- What sources establish truth?
- Which content can become outdated or disputed?
- What stable identifiers are needed?
- What relationships exist between entities?
- What must be versioned?
- What must be searchable, localized, exported, or audited?
- What happens to old user progress when content or rules change?
- Can content be managed without changing application code?
- What sample records are needed to prove the model works?

Output: glossary, source hierarchy, entity map, content templates, versioning policy, and representative sample records.

### Phase 7 — UX, accessibility, and representation

Ask:

- Can a new user understand what to do without creator explanation?
- What happens on desktop, tablet, and phone?
- Can every important action work with mouse, keyboard, touch, and assistive technology?
- Does information depend only on color, sound, motion, vision, memory, or precise motor control?
- Are text size, contrast, focus, labels, errors, loading, empty, and offline states designed?
- Can motion be reduced or stopped?
- Are users represented fairly and accurately?
- Could visuals, language, difficulty, or feedback shame, exclude, distress, or mislead?
- What is the equivalent path when the primary visual interaction is inaccessible?

Output: interaction model, accessibility requirements, responsive layouts, representation statement, and usability test plan.

### Phase 8 — Technical architecture

Architecture should follow the product requirements, not lead them.

Define:

- Client platforms and minimum supported devices.
- Frontend and rendering responsibilities.
- Backend and API boundaries.
- Data storage and ownership.
- Guest, account, role, and permission models.
- Asset storage and delivery.
- Content-management workflow.
- External services and vendor dependencies.
- Performance, availability, recovery, and cost targets.
- Observability: logs, metrics, traces, alerts, and audit history.
- Environments: development, testing, staging, and production.
- Migration and rollback strategy.
- Portability and exit strategy.

Prefer a simple architecture that can evolve. Do not design for imaginary scale while ignoring likely growth paths.

Output: architecture diagram, data-flow diagram, decisions with alternatives, non-functional requirements, and proof-of-concept questions.

### Phase 9 — Security, privacy, safety, and abuse

Ask:

- What data is truly necessary?
- What sensitive information could users enter accidentally?
- Who can see, change, publish, export, or delete each data type?
- How are identity, sessions, permissions, recovery, and administrator access protected?
- How could attackers, dishonest users, bots, insiders, or competitors misuse the system?
- What can be scraped, copied, cheated, manipulated, spammed, or uploaded maliciously?
- What is the worst plausible harm from incorrect output?
- How are secrets, uploads, dependencies, logs, backups, and deletion handled?
- What incident-response process exists?
- How will users export or delete their data?
- Are analytics minimal, transparent, and proportionate?
- Which safety features need human oversight?

Output: data inventory, threat model, abuse cases, permission matrix, retention policy, incident plan, and security release gates.

### Phase 10 — Legal, licensing, and claims

Ask:

- Who owns the name, code, artwork, audio, models, text, data, and generated outputs?
- Does every asset permit commercial use, modification, distribution, mobile use, caching, marketing, and derivative work?
- What attribution or share-alike duties exist?
- Are contractor assignments adequate?
- Is the product name available in intended markets?
- What claims are we making, and what evidence supports them?
- Could the product become regulated because of its function or marketing?
- Which privacy, consumer, accessibility, age, payment, tax, or app-store rules apply?
- Which questions require qualified legal advice?

Output: asset provenance register, license checklist, claims register, legal-question list, and approval gates.

### Phase 11 — Business and operational reality

Ask:

- Who pays, how much, how often, and why?
- What does it cost to serve one active user?
- What costs grow with users, storage, bandwidth, AI, support, or content?
- What happens if usage is ten times higher or lower than expected?
- Who handles support, corrections, refunds, abuse, outages, and content updates?
- What service levels can honestly be promised?
- Which metrics measure value rather than addictive engagement?
- What is the acquisition strategy?
- What must be true for the project to be financially sustainable?
- What is the shutdown or transfer plan if the project ends?

Output: business hypotheses, cost model, operating responsibilities, support plan, and sustainability thresholds.

### Phase 12 — Validation before construction

Use the cheapest method capable of answering the question:

- Interviews for understanding problems and current behavior.
- Competitor observation for alternatives and expectations.
- Storyboards for value and comprehension.
- Clickable prototypes for navigation and usability.
- Concierge or facilitated tests for the complete experience.
- Sample content for production and review feasibility.
- Technical spikes for performance or integration uncertainty.
- Pricing tests only when they are honest and legally ready.

Define in advance:

- Question being tested.
- Target participant.
- Method.
- Success and failure thresholds.
- Biases and limitations.
- Data and consent requirements.
- Decision that follows each possible result.

Output: validation plan, evidence log, and go/pivot/stop criteria.

## 4. Universal question generator

Apply these questions to every feature, screen, service, data field, asset, vendor, workflow, and decision:

1. **Purpose:** Why does this exist? What user or business outcome does it support?
2. **Evidence:** What proves it is needed? What is still assumed?
3. **Owner:** Who decides, maintains, reviews, and responds when it fails?
4. **Users:** Who uses it directly or is affected indirectly?
5. **Inputs:** What enters it? Can inputs be missing, wrong, malicious, outdated, duplicated, or unusually large?
6. **Outputs:** What leaves it? Could outputs be wrong, delayed, misleading, sensitive, or irreversible?
7. **Dependencies:** What must be available first? What external systems or people are required?
8. **Failure:** How can it fail partially, silently, repeatedly, or catastrophically?
9. **Detection:** How will we know it failed before users report it?
10. **Recovery:** Can we retry, roll back, restore, reconcile, or continue safely?
11. **Misuse:** How could a user, attacker, insider, bot, or competitor exploit it?
12. **Privacy:** What data does it expose, infer, retain, transmit, or combine?
13. **Security:** Who is allowed to perform each action, and where is permission enforced?
14. **Safety:** Who could be harmed if it behaves incorrectly or is misunderstood?
15. **Accessibility:** Who cannot use it as designed? What equivalent path exists?
16. **Scale:** What changes at 10, 1,000, 100,000, or 10 million users or records?
17. **Performance:** What happens on slow networks, old devices, low memory, low battery, or high latency?
18. **Cost:** What does it cost to build, operate, support, update, and eventually replace?
19. **Legal/IP:** Do we own it and have every necessary right? What rules apply?
20. **Change:** What happens when requirements, schemas, vendors, rules, or content change?
21. **Portability:** Can we export the data, content, and assets in usable formats?
22. **Removal:** Can this be disabled or deleted without breaking the product?
23. **Testability:** How will correctness, performance, security, accessibility, and recovery be verified?
24. **Success:** What measurable evidence shows it works?
25. **Necessity:** What happens if we do not build it now?

If a component cannot answer these questions, it is not ready for commitment.

## 5. Failure-first review

Before approving an architecture or build plan, imagine the project failed one year later. Ask why.

Test at least these scenarios:

- Users do not have the assumed problem.
- Users understand the value but do not return or pay.
- The first experience is confusing.
- Content creation is slower or more expensive than coding.
- A critical expert rejects the content or claims.
- A key asset cannot legally be used.
- A vendor changes price, terms, APIs, or closes.
- The product is slow on ordinary phones or networks.
- User data is lost, mixed between accounts, leaked, or impossible to delete.
- An administrator account is compromised.
- Incorrect content is published.
- Accessibility is postponed until redesign becomes expensive.
- Costs grow faster than revenue.
- The team cannot understand or maintain AI-generated code.
- Scope expands until nothing complete can ship.
- The creator becomes unavailable.
- A platform rejects the product.
- The name or marketing creates an IP or regulatory problem.
- Backups exist but cannot be restored.
- Growth succeeds but support and operations fail.
- The project must shut down and users cannot retrieve their data.

For each plausible failure, create prevention, detection, response, owner, and evidence.

## 6. Risk register method

Every important risk should contain:

- Risk statement.
- Root causes.
- Who or what is affected.
- Likelihood.
- Impact.
- Early warning signs.
- Preventive controls.
- Detection method.
- Contingency or recovery plan.
- Owner.
- Deadline or release gate.
- Required evidence for closure.
- Remaining risk after controls.

Do not mark a risk “solved” because a plan exists. Close it only when the required evidence exists.

## 7. Decisions and reversibility

For major decisions, record:

- Decision and date.
- Owner.
- Context and constraints.
- Options considered.
- Evidence.
- Benefits and costs.
- Risks and tradeoffs.
- Reversibility: easy, costly, or effectively irreversible.
- Review trigger.

Make reversible decisions quickly when risk is low. Slow down when a decision commits substantial money, data, users, reputation, architecture, licensing, or legal exposure.

## 8. What must be acquired

Depending on the project, acquisition may include:

- Human expertise and accountable reviewers.
- Original or licensed visual, audio, 3D, data, and content assets.
- Written commercial rights and provenance evidence.
- Representative test devices and assistive technologies.
- Domains, trademarks, business entity, insurance, or professional advice.
- Hosting, database, authentication, analytics, communication, payment, and monitoring services.
- Test participants and ethically appropriate consent.
- Operational ownership for support, security, content, and incident response.

Do not purchase or accept terms until requirements and exit conditions are understood.

## 9. Required planning artifacts

A strong pre-development package normally contains:

1. Product source of truth.
2. Audience and problem definition.
3. Fact, assumption, and unknown register.
4. MVP included/excluded list.
5. First-session storyboard.
6. User journeys, including errors and account deletion.
7. Content/rules/data model with sample records.
8. Architecture and data-flow diagrams.
9. Non-functional requirements and device matrix.
10. Risk register and threat model.
11. Privacy data inventory and retention policy.
12. Asset/license provenance register.
13. Accessibility and representation requirements.
14. Validation plan with thresholds.
15. Human-review and approval plan.
16. Cost and operational model.
17. Build roadmap and acceptance criteria.
18. Decision log.

Documents should reference one source of truth rather than repeat contradictory copies.

## 10. Gates before development

Development should begin only when:

- The first user and problem are clear.
- The intended value is testable.
- The MVP and exclusions are accepted.
- The first journey is understandable without code.
- Critical content and data structures have representative samples.
- Major legal, asset, safety, privacy, and accessibility blockers have owners.
- The highest technical risks have a defined proof plan.
- Success, failure, and stop criteria are written.
- Required human reviewers are identified or a plan exists to secure them.
- The product owner explicitly authorizes the build phase.

## 11. Gates before public deployment

Public deployment requires additional evidence:

- End-to-end acceptance testing passes.
- Medical/domain/content review is complete where relevant.
- Accessibility testing is complete.
- Security and privacy review is complete.
- Licenses and name/claim reviews are complete.
- Performance works on supported devices and networks.
- Monitoring and alerts are active.
- Backups have been restored successfully in a test.
- Incident, support, correction, and rollback procedures exist.
- User data export and deletion work.
- Costs and capacity are understood.
- A limited pilot supports proceeding.
- No critical release risk remains open.
- An accountable human approves release.

## 12. Working effectively with AI coding agents

AI can accelerate research, documentation, design exploration, coding, tests, and review. It does not remove accountability.

Rules:

- Maintain one authoritative source of truth.
- Give each persistent task a bounded responsibility.
- Require evidence and direct sources for consequential claims.
- Keep product decisions with the product owner.
- Do not allow independent tasks to make conflicting scope changes.
- Use version control and review for all implementation work.
- Ask agents to state assumptions, uncertainties, risks, and verification performed.
- Never trust generated medical, legal, financial, security, or safety conclusions without qualified review.
- Require maintainable code, tests, architecture notes, and rollback plans.
- Do not expose secrets or personal data unnecessarily.
- Separate planning authorization from build, purchase, contact, and deployment authorization.

## 13. Avoiding analysis paralysis

Strong planning is not endless planning.

- Research deeply when an unknown could invalidate the product, cause harm, create legal exposure, force architecture replacement, or waste substantial money.
- Defer questions that do not affect the next responsible decision.
- Time-box low-risk investigation.
- Replace debate with a cheap test when possible.
- Record postponed questions with a trigger and owner.
- Move forward when remaining risk is understood, controlled, and proportionate—not when uncertainty reaches zero.

The final planning question is:

> What is the smallest safe, legal, accessible, maintainable, and testable step that produces the evidence needed for the next decision?


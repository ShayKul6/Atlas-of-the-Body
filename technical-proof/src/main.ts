import "./styles.css";
import { BodyViewer, type SelectionAnchor } from "./body-viewer";
import { createBodyViewerState, reduceBodyViewerState, type BodyViewerStateEvent } from "./body-viewer-state";
import { parseFoundationContent } from "./content-validation";
import { createPracticeQuizState, nextPracticeItem, selectPracticeAnswer, submitPracticeAnswer, type PracticeQuizState } from "./quiz-state";
import type { BodyManifest, BoneManifest, BoneRecord, FoundationContentRecord, MuscleManifest, MuscleRecord, ViewerMetrics } from "./types";

const appElement = document.querySelector<HTMLElement>("#app");
if (!appElement) throw new Error("Application root is missing");
const app: HTMLElement = appElement;

let viewer: BodyViewer | null = null;
let activeRoute: "landing" | "atlas" | "bones" | null = null;

function renderLanding(): void {
  viewer?.dispose();
  viewer = null;
  document.title = "Atlas of the Body — Learn anatomy in 3D";
  app.innerHTML = `
    <div class="site-shell landing-shell">
      <header class="site-header">
        <a class="brand" href="#home" aria-label="Atlas of the Body home">
          <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
          <span>Atlas of the Body</span>
        </a>
        <nav aria-label="Main navigation"><a href="#why">Why Atlas</a><a href="#how">How it works</a></nav>
        <button class="button button-small button-light" data-open-atlas type="button">Open atlas</button>
      </header>

      <main id="main-content">
        <section class="hero" aria-labelledby="hero-title">
          <div class="hero-copy">
            <p class="announcement"><span>Early concept</span> A new way to learn human anatomy <b aria-hidden="true">→</b></p>
            <h1 id="hero-title">See the body.<br><em>Understand it.</em></h1>
            <p class="hero-intro">Explore human anatomy as a place—not a list. Rotate a complete 3D body, build spatial intuition, and prepare for deeper guided lessons.</p>
            <div class="hero-actions">
              <button class="button button-primary" data-open-atlas type="button">Explore the body <span aria-hidden="true">→</span></button>
              <a class="text-link" href="#how">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <p class="micro-copy"><span aria-hidden="true">◌</span> No account required · Local technical preview</p>
          </div>

          <div class="hero-visual" aria-label="Conceptual anatomical visualization">
            <div class="visual-orbit orbit-one" aria-hidden="true"></div><div class="visual-orbit orbit-two" aria-hidden="true"></div>
            <img src="./images/anatomy-hero.png" alt="Conceptual holographic full-body anatomy illustration" />
            <div class="visual-label label-top"><span></span> Whole-body orientation</div>
            <div class="visual-label label-bottom"><span></span> Interactive 3D explorer</div>
          </div>
        </section>

        <section class="principles" id="why" aria-labelledby="principles-title">
          <p class="section-kicker">Built for understanding</p>
          <h2 id="principles-title">An atlas that invites curiosity.</h2>
          <div class="principle-grid">
            <article><span>01</span><h3>Explore spatially</h3><p>Move around the body and understand where structures live in relation to one another.</p></article>
            <article><span>02</span><h3>Learn at your depth</h3><p>Start with clear foundations, then move toward detailed student and medical knowledge.</p></article>
            <article><span>03</span><h3>Remember by doing</h3><p>Future guided challenges will turn observation into decisions, recall, and lasting memory.</p></article>
          </div>
        </section>

        <section class="product-story" id="how" aria-labelledby="story-title">
          <div>
            <p class="section-kicker">Your first interaction</p>
            <h2 id="story-title">Meet the body from every angle.</h2>
            <p>Drag to rotate. Scroll or pinch to zoom. Use simple view controls whenever you want a precise front, side, or back orientation.</p>
            <button class="button button-primary" data-open-atlas type="button">Launch 3D explorer <span aria-hidden="true">→</span></button>
          </div>
          <div class="product-window" aria-hidden="true">
            <div class="window-bar"><i></i><i></i><i></i><span>atlas / body overview</span></div>
            <div class="window-body">
              <div class="window-rail"><b></b><b></b><b></b><b></b></div>
              <div class="window-stage"><img src="./images/anatomy-hero.png" alt="" /></div>
              <div class="window-copy"><small>BODY OVERVIEW</small><strong>Explore freely</strong><span>Rotate · Zoom · Reorient</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer class="landing-footer">
        <a class="brand" href="#home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Atlas of the Body</span></a>
        <p>Educational concept · Not medical advice</p>
      </footer>
    </div>
  `;

  document.querySelectorAll<HTMLButtonElement>("[data-open-atlas]").forEach((button) => {
    button.addEventListener("click", () => { window.location.hash = "atlas"; });
  });
}

function renderAtlas(layerType: "muscles" | "bones"): void {
  const isBones = layerType === "bones";
  const layerConfig = isBones ? {
    title: "3D Bone Explorer — Atlas of the Body",
    headline: "The human skeleton,<br>in your hands.",
    selectedLabel: "Selected bone",
    chooseLabel: "Choose a bone",
    listTitle: "Major bones",
    groupCount: "17 groups",
    listLabel: "Major bone groups",
    viewerTitle: "Major bone explorer",
    viewerPill: "Bone view",
    manifest: "./data/bone-manifest.json",
    regions: ["Head and trunk", "Upper limbs", "Lower limbs"],
    proofNote: "Selected major structures for orientation — not a complete anatomy set. Paired and small bones are grouped. This is one reference configuration; anatomy varies between people.",
  } : {
    title: "3D Muscle Explorer — Atlas of the Body",
    headline: "The human body,<br>in your hands.",
    selectedLabel: "Selected muscle",
    chooseLabel: "Choose a muscle",
    listTitle: "Major muscles",
    groupCount: "16 groups",
    listLabel: "Major muscle groups",
    viewerTitle: "Major muscle explorer",
    viewerPill: "Muscle view",
    manifest: "./data/muscle-manifest.json",
    regions: ["Upper body", "Core / torso", "Lower body"],
    proofNote: "Selected major structures for orientation — not a complete anatomy set. Lats, rectus abdominis and erector spinae are current gaps. This is one reference configuration; anatomy varies between people.",
  };
  document.title = layerConfig.title;
  app.innerHTML = `
    <div class="atlas-shell" data-layer="${layerType}">
      <header class="atlas-header">
        <a class="brand" href="#home" aria-label="Return to Atlas of the Body introduction">
          <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>Atlas of the Body</span>
        </a>
        <nav class="system-switch" aria-label="Anatomy system"><a href="#atlas" class="${isBones ? "" : "is-active"}" ${isBones ? "" : "aria-current=\"page\""}>Muscles</a><a href="#bones" class="${isBones ? "is-active" : ""}" ${isBones ? "aria-current=\"page\"" : ""}>Bones</a></nav>
        <a class="back-link" href="#home"><span aria-hidden="true">←</span> Introduction</a>
      </header>

      <main id="main-content" class="atlas-main">
        <section class="atlas-copy" aria-labelledby="atlas-title">
          <p class="section-kicker" id="activity-label">Free explore · Foundation</p>
          <h1 id="atlas-title">${layerConfig.headline}</h1>
          <div class="view-presets" aria-label="Anatomical view presets">
            <button type="button" data-view="front" class="is-active" aria-pressed="true">Front</button><button type="button" data-view="side" aria-pressed="false">Side</button><button type="button" data-view="back" aria-pressed="false">Back</button>
          </div>
          <section class="muscle-info" aria-live="polite" aria-labelledby="muscle-common-name">
            <p class="muscle-info-label">${layerConfig.selectedLabel}</p>
            <h2 id="muscle-common-name">${layerConfig.chooseLabel}</h2>
            <p class="anatomical-name" id="muscle-anatomical-name">Select directly on the body or use the list on the right.</p>
            <p class="muscle-location" id="muscle-location"></p>
            <div class="learning-details" id="learning-details" hidden>
              <div><span>Role</span><p id="structure-function"></p></div>
              <div><span>In movement</span><p id="structure-movement"></p></div>
              <div><span>Remember</span><p id="structure-fact"></p></div>
            </div>
          </section>
          <p class="proof-note">${layerConfig.proofNote}</p>
        </section>

        <section class="viewer-card" aria-labelledby="viewer-title">
          <div class="viewer-topline"><div><span class="viewer-index">01</span><h2 id="viewer-title">${layerConfig.viewerTitle}</h2></div><div class="viewer-tools" aria-label="Visibility controls"><button type="button" data-visibility="body" aria-pressed="true" disabled>Body surface</button><button type="button" data-visibility="anatomy" aria-pressed="true" disabled>${isBones ? "Bones" : "Muscles"}</button><button type="button" data-visibility="isolate" aria-pressed="false" disabled>Isolate</button><span class="viewer-pill">${layerConfig.viewerPill}</span></div></div>
          <div class="canvas-shell" id="canvas-shell">
            <canvas id="anatomy-canvas" tabindex="0" aria-label="Interactive full-body 3D model. Drag to rotate, scroll to zoom, or use the adjacent controls."></canvas>
            <div class="model-aura" aria-hidden="true"></div>
            <div class="loading-card" id="loading-card" role="status" aria-live="polite"><span class="loader" aria-hidden="true"></span><span>Preparing the body model…</span></div>
            <div class="axis-label axis-superior" aria-hidden="true">Superior <span>↑</span></div><div class="axis-label axis-inferior" aria-hidden="true"><span>↓</span> Inferior</div>
            <div class="selection-popover" id="selection-popover" role="group" aria-label="Selected structure" hidden>
              <button class="selection-popover-close" type="button" aria-label="Close selection popup">×</button>
              <span id="popover-label">${layerConfig.selectedLabel}</span>
              <strong id="popover-common-name"></strong>
            </div>
            <div class="viewer-status" id="viewer-status" role="status" aria-live="polite"></div>
            <div class="view-controls" aria-label="3D movement controls">
              <button type="button" data-action="up" aria-label="Rotate upward">↑</button>
              <button type="button" data-action="left" aria-label="Rotate left">←</button>
              <button type="button" data-action="reset" aria-label="Reset camera">◎</button>
              <button type="button" data-action="right" aria-label="Rotate right">→</button>
              <button type="button" data-action="down" aria-label="Rotate downward">↓</button>
              <span></span><button type="button" data-action="zoom-in" aria-label="Zoom in">+</button><button type="button" data-action="zoom-out" aria-label="Zoom out">−</button>
            </div>
          </div>
          <div class="viewer-footer"><p id="attribution"></p><button class="reset-link" type="button" data-action="reset">Reset camera <span aria-hidden="true">↻</span></button></div>
        </section>

        <aside class="muscle-browser structure-sidebar" aria-label="Learning and practice panel">
          <div class="panel-mode-switch" role="tablist" aria-label="Explorer mode">
            <button type="button" id="learning-mode-tab" role="tab" aria-selected="true" aria-controls="learning-panel">Learning</button>
            <button type="button" id="practice-mode-tab" role="tab" aria-selected="false" aria-controls="practice-panel">Practice</button>
          </div>
          <section id="learning-panel" role="tabpanel" aria-labelledby="learning-mode-tab">
            <div class="muscle-browser-heading"><span>${layerConfig.listTitle}</span><small>${layerConfig.groupCount}</small></div>
            <div class="muscle-list" id="muscle-list" aria-label="${layerConfig.listLabel}"></div>
          </section>
          <section class="practice-panel" id="practice-panel" role="tabpanel" aria-labelledby="practice-mode-tab" hidden>
            <div class="practice-prep" id="practice-prep">
              <span>Foundation practice</span>
              <h2>Find the structure</h2>
              <p>The names will be hidden. Answer each question by selecting directly on the 3D body.</p>
              <button type="button" id="quiz-start" disabled>Start practice</button>
            </div>
            <div class="quiz-body" id="quiz-body" hidden>
              <div class="practice-session-header"><span id="quiz-score">Question 1 of 6</span><button type="button" id="quiz-exit">Exit practice</button></div>
              <p>Select directly on the 3D body, then check your answer.</p>
              <strong id="quiz-prompt"></strong>
              <p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>
              <div class="quiz-footer"><span>Identification practice</span><div><button type="button" id="quiz-check" disabled>Check answer</button><button type="button" id="quiz-next" hidden>Next →</button></div></div>
            </div>
          </section>
        </aside>
      </main>

      <aside class="proof-strip"><span>LOCAL PREVIEW</span><p>Neutralized proof geometry · Not medically approved content</p><dl id="metrics"><div><dt>Loading</dt><dd>—</dd></div><div><dt>Model</dt><dd>—</dd></div><div><dt>FPS</dt><dd>—</dd></div></dl></aside>
    </div>
  `;

  const canvas = required<HTMLCanvasElement>("#anatomy-canvas");
  const loadingCard = required<HTMLElement>("#loading-card");
  const status = required<HTMLElement>("#viewer-status");
  const metrics = required<HTMLElement>("#metrics");
  const attribution = required<HTMLElement>("#attribution");
  const muscleList = required<HTMLElement>("#muscle-list");
  const commonName = required<HTMLElement>("#muscle-common-name");
  const anatomicalName = required<HTMLElement>("#muscle-anatomical-name");
  const muscleLocation = required<HTMLElement>("#muscle-location");
  const learningDetails = required<HTMLElement>("#learning-details");
  const structureFunction = required<HTMLElement>("#structure-function");
  const structureMovement = required<HTMLElement>("#structure-movement");
  const structureFact = required<HTMLElement>("#structure-fact");
  const selectionPopover = required<HTMLElement>("#selection-popover");
  const popoverCommonName = required<HTMLElement>("#popover-common-name");
  const closeSelectionPopover = required<HTMLButtonElement>(".selection-popover-close");
  const bodyVisibilityButton = required<HTMLButtonElement>("[data-visibility='body']");
  const anatomyVisibilityButton = required<HTMLButtonElement>("[data-visibility='anatomy']");
  const isolateButton = required<HTMLButtonElement>("[data-visibility='isolate']");
  const learningModeTab = required<HTMLButtonElement>("#learning-mode-tab");
  const practiceModeTab = required<HTMLButtonElement>("#practice-mode-tab");
  const learningPanel = required<HTMLElement>("#learning-panel");
  const practicePanel = required<HTMLElement>("#practice-panel");
  const practicePrep = required<HTMLElement>("#practice-prep");
  const quizStart = required<HTMLButtonElement>("#quiz-start");
  const quizExit = required<HTMLButtonElement>("#quiz-exit");
  const activityLabel = required<HTMLElement>("#activity-label");
  const quizBody = required<HTMLElement>("#quiz-body");
  const quizPrompt = required<HTMLElement>("#quiz-prompt");
  const quizFeedback = required<HTMLElement>("#quiz-feedback");
  const quizScore = required<HTMLElement>("#quiz-score");
  const quizCheck = required<HTMLButtonElement>("#quiz-check");
  const quizNext = required<HTMLButtonElement>("#quiz-next");
  let anatomyRecords: Array<MuscleRecord | BoneRecord> = [];
  let foundationContent: Record<string, FoundationContentRecord> = {};
  let quizState: PracticeQuizState | null = null;
  let viewerState = createBodyViewerState();

  const practiceSessionIsActive = (): boolean => quizState !== null && quizState.status !== "round_complete" && !quizBody.hidden;

  const setPanelMode = (mode: "learning" | "practice"): void => {
    if (mode === "learning" && practiceSessionIsActive()) return;
    const learning = mode === "learning";
    learningPanel.hidden = !learning;
    practicePanel.hidden = learning;
    learningModeTab.setAttribute("aria-selected", String(learning));
    practiceModeTab.setAttribute("aria-selected", String(!learning));
    learningModeTab.tabIndex = learning ? 0 : -1;
    practiceModeTab.tabIndex = learning ? -1 : 0;
    if (!learning && !quizState) {
      practicePrep.hidden = false;
      quizBody.hidden = true;
    }
  };

  const leavePractice = (): void => {
    quizState = null;
    learningModeTab.disabled = false;
    learningModeTab.removeAttribute("aria-disabled");
    practicePrep.hidden = false;
    quizBody.hidden = true;
    quizStart.textContent = "Start practice";
    quizExit.textContent = "Exit practice";
    activityLabel.textContent = "Free explore · Foundation";
    viewer?.select(null);
    setPanelMode("learning");
  };

  const hideSelectionPopover = (returnFocus = false): void => {
    selectionPopover.hidden = true;
    if (returnFocus) canvas.focus({ preventScroll: true });
  };
  closeSelectionPopover.addEventListener("click", () => hideSelectionPopover(true));
  selectionPopover.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    hideSelectionPopover(true);
    event.preventDefault();
  });

  const setStatus = (message: string, kind: "normal" | "error" = "normal"): void => {
    status.textContent = message;
    status.dataset.kind = kind;
    if (kind === "error") loadingCard.hidden = true;
  };
  const setMetrics = (values: ViewerMetrics): void => {
    metrics.innerHTML = `<div><dt>Loading</dt><dd>${values.loadMilliseconds ? `${Math.round(values.loadMilliseconds)} ms` : "—"}</dd></div><div><dt>Model</dt><dd>${values.triangles ? `${Math.round(values.triangles / 1000)}k tris` : "—"}</dd></div><div><dt>FPS</dt><dd>${values.framesPerSecond ? values.framesPerSecond.toFixed(0) : "—"}</dd></div>`;
  };

  const syncViewerControls = (): void => {
    bodyVisibilityButton.setAttribute("aria-pressed", String(viewerState.bodyVisible));
    anatomyVisibilityButton.setAttribute("aria-pressed", String(viewerState.anatomyVisible));
    isolateButton.disabled = !viewerState.anatomyVisible || viewerState.selectedId === null;
    isolateButton.setAttribute("aria-pressed", String(viewerState.isolatedId !== null));
    isolateButton.textContent = viewerState.isolatedId ? "Return to context" : "Isolate";
  };

  const dispatchViewerEvent = (event: BodyViewerStateEvent): void => {
    const transition = reduceBodyViewerState(viewerState, event);
    viewerState = transition.state;
    viewer?.applyState(viewerState);
    if (transition.effects.some((effect) => effect.type === "RESET_CAMERA")) viewer?.reset();
    syncViewerControls();
  };

  const renderQuizState = (): void => {
    if (!quizState) return;
    if (quizState.status === "round_complete") {
      quizPrompt.textContent = "Round complete";
      quizFeedback.textContent = quizState.summary.message;
      quizFeedback.dataset.result = "correct";
      quizScore.textContent = `${quizState.summary.firstAttemptCorrectCount} identified on the first try`;
      quizCheck.hidden = true;
      quizNext.hidden = true;
      quizExit.textContent = "Return to learning";
      learningModeTab.disabled = false;
      learningModeTab.removeAttribute("aria-disabled");
      return;
    }

    const item = quizState.items[quizState.currentIndex];
    const target = anatomyRecords.find((record) => record.atlasId === item?.targetId);
    if (!item || !target) return;
    quizPrompt.textContent = `Find: ${target.commonName}`;
    quizScore.textContent = `Round ${quizState.currentIndex + 1} of ${quizState.items.length} · ${quizState.summary.firstAttemptCorrectCount} first try`;
    quizCheck.hidden = quizState.status === "item_complete";
    quizCheck.disabled = !item.selectedId;
    quizNext.hidden = quizState.status !== "item_complete";
    quizNext.textContent = quizState.currentIndex === quizState.items.length - 1 ? "Finish round →" : "Next →";

    const latestSubmission = item.submissions[item.submissions.length - 1];
    if (quizState.status === "item_complete") {
      const clue = foundationContent[target.atlasId]?.fact ?? target.location;
      quizFeedback.textContent = `Correct — ${target.commonName}. ${clue}`;
      quizFeedback.dataset.result = "correct";
    } else if (latestSubmission?.result === "incorrect") {
      const selected = anatomyRecords.find((record) => record.atlasId === latestSubmission.selectedId);
      const clue = foundationContent[target.atlasId]?.fact ?? target.location;
      quizFeedback.textContent = `Not quite${selected ? ` — that was ${selected.commonName}` : ""}. Clue: ${clue}`;
      quizFeedback.dataset.result = "incorrect";
    } else if (item.selectedId) {
      quizFeedback.textContent = "Answer selected. Check when ready.";
      delete quizFeedback.dataset.result;
    } else {
      quizFeedback.textContent = `New item: find ${target.commonName}. Select one structure.`;
      delete quizFeedback.dataset.result;
    }
  };

  const setSelected = (atlasId: string | null, anchor?: SelectionAnchor): void => {
    dispatchViewerEvent(atlasId ? { type: "SELECT_STRUCTURE", atlasId } : { type: "CLEAR_SELECTION" });
    const record = anatomyRecords.find((item) => item.atlasId === atlasId);
    muscleList.querySelectorAll<HTMLButtonElement>("button[data-anatomy-id]").forEach((button) => {
      const selected = button.dataset.anatomyId === atlasId;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (!record) {
      selectionPopover.hidden = true;
      learningDetails.hidden = true;
      commonName.textContent = layerConfig.chooseLabel;
      anatomicalName.textContent = "Select directly on the body or use the list on the right.";
      muscleLocation.textContent = "";
      return;
    }
    if (quizState?.status === "in_progress") {
      quizState = selectPracticeAnswer(quizState, record.atlasId);
      selectionPopover.hidden = true;
      learningDetails.hidden = true;
      commonName.textContent = "Answer selected";
      anatomicalName.textContent = "Check your answer when you are ready.";
      muscleLocation.textContent = "";
      renderQuizState();
      return;
    }
    commonName.textContent = record.commonName;
    anatomicalName.textContent = record.anatomicalName;
    muscleLocation.textContent = `${record.region} · ${record.location}`;
    const content = foundationContent[record.atlasId];
    learningDetails.hidden = !content;
    if (content) {
      structureFunction.textContent = content.function;
      structureMovement.textContent = content.movement;
      structureFact.textContent = content.fact;
    }
    if (!anchor) {
      selectionPopover.hidden = true;
      return;
    }
    popoverCommonName.textContent = record.commonName;
    const popupWidth = 226;
    const popupHeight = 82;
    const gap = 18;
    const edge = 12;
    const placeOnLeft = anchor.x + gap + popupWidth > canvas.clientWidth - edge;
    const left = placeOnLeft ? anchor.x - popupWidth - gap : anchor.x + gap;
    const top = anchor.y - popupHeight / 2;
    selectionPopover.style.left = `${Math.max(edge, Math.min(left, canvas.clientWidth - popupWidth - edge))}px`;
    selectionPopover.style.top = `${Math.max(edge, Math.min(top, canvas.clientHeight - popupHeight - edge))}px`;
    selectionPopover.classList.toggle("is-left", placeOnLeft);
    selectionPopover.hidden = false;
  };

  const shuffledStructureIds = (): string[] => {
    const ids = anatomyRecords.map((record) => record.atlasId);
    for (let index = ids.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [ids[index], ids[swapIndex]] = [ids[swapIndex]!, ids[index]!];
    }
    return ids;
  };

  const renderAnatomyList = (records: Array<MuscleRecord | BoneRecord>): void => {
    muscleList.innerHTML = layerConfig.regions.map((region) => `
      <section class="muscle-region" aria-label="${escapeHtml(region)}">
        <h3>${escapeHtml(region)}</h3>
        <div role="list">${records.filter((record) => record.region === region).map((record) => `
          <div role="listitem"><button type="button" data-anatomy-id="${escapeHtml(record.atlasId)}" aria-pressed="false"><span>${escapeHtml(record.commonName)}</span><small>${escapeHtml(record.anatomicalName)}</small></button></div>
        `).join("")}</div>
      </section>
    `).join("");
    muscleList.addEventListener("click", (event) => {
      if (practiceSessionIsActive()) return;
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-anatomy-id]");
      if (!button?.dataset.anatomyId) return;
      viewer?.select(button.dataset.anatomyId);
    });
  };

  viewer = new BodyViewer(canvas, setStatus, setMetrics, setSelected);
  Promise.all([fetch("./data/body-manifest.json"), fetch(layerConfig.manifest), fetch("./data/foundation-content.json")])
    .then(async ([bodyResponse, layerResponse, contentResponse]) => {
      if (!bodyResponse.ok || !layerResponse.ok || !contentResponse.ok) throw new Error("The local anatomy content could not be loaded.");
      return [await bodyResponse.json() as BodyManifest, await layerResponse.json() as MuscleManifest | BoneManifest, await contentResponse.json() as unknown] as const;
    })
    .then(async ([bodyManifest, layerManifest, contentValue]) => {
      const contentManifest = parseFoundationContent(contentValue, layerManifest.groups.map((record) => record.atlasId), true);
      anatomyRecords = layerManifest.groups;
      foundationContent = contentManifest.structures;
      renderAnatomyList(anatomyRecords);
      attribution.textContent = layerManifest.attribution;
      await viewer?.load(bodyManifest, layerManifest, layerType);
      viewer?.applyState(viewerState);
      bodyVisibilityButton.disabled = false;
      anatomyVisibilityButton.disabled = false;
      quizStart.disabled = false;
      loadingCard.hidden = true;
    })
    .catch((error: unknown) => setStatus(error instanceof Error ? error.message : "The 3D model could not be loaded.", "error"));

  learningModeTab.addEventListener("click", () => {
    if (practiceSessionIsActive()) return;
    if (quizState) leavePractice();
    else setPanelMode("learning");
  });
  practiceModeTab.addEventListener("click", () => setPanelMode("practice"));
  quizStart.addEventListener("click", () => {
    if (anatomyRecords.length < 6) return;
    quizState = createPracticeQuizState(shuffledStructureIds());
    practicePrep.hidden = true;
    quizBody.hidden = false;
    learningModeTab.disabled = true;
    learningModeTab.setAttribute("aria-disabled", "true");
    activityLabel.textContent = "Identification practice · Foundation";
    viewer?.select(null);
    renderQuizState();
  });
  quizExit.addEventListener("click", leavePractice);
  quizCheck.addEventListener("click", () => {
    if (!quizState) return;
    quizState = submitPracticeAnswer(quizState);
    const item = quizState.items[quizState.currentIndex];
    if (quizState.status === "item_complete" && item) viewer?.select(item.targetId);
    else viewer?.select(null);
    renderQuizState();
  });
  quizNext.addEventListener("click", () => {
    if (!quizState) return;
    quizState = nextPracticeItem(quizState);
    viewer?.select(null);
    renderQuizState();
  });

  document.querySelectorAll<HTMLButtonElement>("[data-visibility]").forEach((button) => {
    button.addEventListener("click", () => {
      const control = button.dataset.visibility;
      if (control === "body") dispatchViewerEvent({ type: "SET_BODY_VISIBLE", visible: !viewerState.bodyVisible });
      if (control === "anatomy") dispatchViewerEvent({ type: "SET_ANATOMY_VISIBLE", visible: !viewerState.anatomyVisible });
      if (control === "isolate") dispatchViewerEvent({ type: viewerState.isolatedId ? "RETURN_TO_CONTEXT" : "ISOLATE_SELECTION" });
    });
  });

  const step = Math.PI / 18;
  const handleAction = (action: string): void => {
    if (!viewer) return;
    hideSelectionPopover();
    if (action === "left") viewer.rotate(-step, 0);
    if (action === "right") viewer.rotate(step, 0);
    if (action === "up") viewer.rotate(0, -step);
    if (action === "down") viewer.rotate(0, step);
    if (action === "zoom-in") viewer.zoom(0.86);
    if (action === "zoom-out") viewer.zoom(1.16);
    if (action === "reset") viewer.reset();
  };

  document.querySelectorAll<HTMLButtonElement>("[data-action]").forEach((button) => button.addEventListener("click", () => handleAction(button.dataset.action ?? "")));
  canvas.addEventListener("pointerdown", () => hideSelectionPopover());
  document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      hideSelectionPopover();
      viewer?.setView(button.dataset.view as "front" | "side" | "back");
      document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
    });
  });
  canvas.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      viewer?.select(null);
      event.preventDefault();
      return;
    }
    const actions: Record<string, string> = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", "+": "zoom-in", "=": "zoom-in", "-": "zoom-out", r: "reset", R: "reset" };
    const action = actions[event.key];
    if (!action) return;
    handleAction(action);
    event.preventDefault();
  });
}

function required<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Required element is missing: ${selector}`);
  return element;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

function renderRoute(): void {
  const nextRoute = window.location.hash === "#atlas"
    ? "atlas"
    : window.location.hash === "#bones"
      ? "bones"
      : "landing";
  if (nextRoute === activeRoute) return;
  activeRoute = nextRoute;
  if (nextRoute === "atlas") renderAtlas("muscles");
  else if (nextRoute === "bones") renderAtlas("bones");
  else renderLanding();
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", renderRoute);
renderRoute();

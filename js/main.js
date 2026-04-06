/**
 * ============================================================
 *  main.js — Application Entry Point
 * ============================================================
 *
 *  Responsibilities:
 *    1. Load HTML components into the page shell
 *    2. Attach event listeners after components are ready
 *    3. Orchestrate the flow:  User Input → Agent → UI
 *
 *  This file ties together all modules:
 *    - utils.js   → loadComponent(), validateSelection()
 *    - agent.js   → getGuidance()
 *    - ui.js      → renderResults(), showFormError()
 *
 * ============================================================
 */

/**
 * Boot sequence — runs when the DOM is fully parsed.
 *
 * We load each component HTML file into its placeholder <div>,
 * then wire up the interactive behavior.
 */
document.addEventListener('DOMContentLoaded', async () => {
  // ── Step 1: Load components into the page shell ───────────
  await Promise.all([
    loadComponent('components/header.html',  'header-slot'),
    loadComponent('components/form.html',    'form-slot'),
    loadComponent('components/results.html', 'results-slot'),
    loadComponent('components/trynew.html',  'trynew-slot'),
    loadComponent('components/footer.html',  'footer-slot'),
    loadComponent('components/dock.html',    'dock-slot')
  ]);

  // ── Step 2: Attach event listeners ────────────────────────
  initEventListeners();
  initRandomTip();
  initDock();

  console.log('[Cultura] 🌍 App initialized successfully.');
});

/**
 * Set up all interactive behavior.
 */
function initEventListeners() {
  const btnGuide = document.getElementById('btn-get-guidance');
  const countrySelect = document.getElementById('country-select');
  const placeSelect = document.getElementById('place-select');

  if (!btnGuide || !countrySelect || !placeSelect) {
    console.error('[Cultura] Could not find form elements.');
    return;
  }

  // ── "Get Guidance" button click ───────────────────────────
  btnGuide.addEventListener('click', () => {
    handleGetGuidance(countrySelect, placeSelect);
  });

  // ── Clear error when user changes selection ───────────────
  countrySelect.addEventListener('change', () => hideFormError());
  placeSelect.addEventListener('change', () => hideFormError());

  // ── Allow pressing Enter to submit ────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleGetGuidance(countrySelect, placeSelect);
    }
  });
}

/**
 * Main handler — the full flow from input to output.
 *
 * Flow:
 *   1. Read user selections
 *   2. Validate inputs (utils.js)
 *   3. Query the AI agent (agent.js)
 *   4. Render results (ui.js)
 *
 * @param {HTMLSelectElement} countryEl
 * @param {HTMLSelectElement} placeEl
 */
function handleGetGuidance(countryEl, placeEl) {
  const country = countryEl.value;
  const place = placeEl.value;

  // ── Validate ──────────────────────────────────────────────
  const validation = validateSelection(country, place);
  if (!validation.valid) {
    showFormError(validation.message);
    return;
  }

  hideFormError();

  // ── Query the rule-based agent ────────────────────────────
  //    AI Concept: Goal-Based Agent
  //    The agent's GOAL is to return the most relevant
  //    cultural guidance for the given (country, place) pair.
  const result = getGuidance(country, place);

  // ── Log the agent's decision strategy (for demo/debug) ────
  console.log(
    `[Cultura Agent] Strategy: ${result.meta.strategy}`,
    result.meta
  );

  // ── Render to the UI ──────────────────────────────────────
  renderResults(result);

  // ── Smooth-scroll to results ──────────────────────────────
  const resultsSection = document.getElementById('results-slot');
  if (resultsSection) {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Generate a random tip by picking a random country and place
 * from the knowledge base, then displaying the guidance.
 *
 * AI Concept: Heuristic Decision Making
 * The agent randomly explores the knowledge base to
 * surface unexpected cultural insights.
 */
function handleRandomTip() {
  const countries = getAvailableCountries();
  const randomCountry = countries[Math.floor(Math.random() * countries.length)];

  const places = getAvailablePlaces(randomCountry);
  const randomPlace = places[Math.floor(Math.random() * places.length)];

  // Update the dropdowns to reflect the random selection
  const countrySelect = document.getElementById('country-select');
  const placeSelect = document.getElementById('place-select');
  if (countrySelect) countrySelect.value = randomCountry;
  if (placeSelect) placeSelect.value = randomPlace;

  // Query the agent
  const result = getGuidance(randomCountry, randomPlace);

  console.log(
    `[Cultura Agent] 🎲 Random tip: ${randomCountry} → ${randomPlace}`,
    result.meta
  );

  // Render and scroll
  renderResults(result);

  const resultsSection = document.getElementById('results-slot');
  if (resultsSection) {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Wire up the "Generate Random Tip" button in the Try New section.
 */
function initRandomTip() {
  const btnRandom = document.getElementById('btn-random-tip');
  if (btnRandom) {
    btnRandom.addEventListener('click', handleRandomTip);
  }
}

/**
 * Wire up the bottom dock navigation.
 * - Anchor links use native scroll behavior
 * - The "Try New" dock button triggers a random tip
 */
function initDock() {
  const dockTryNew = document.getElementById('dock-try-new');
  if (dockTryNew) {
    dockTryNew.addEventListener('click', () => {
      handleRandomTip();
    });
  }
}

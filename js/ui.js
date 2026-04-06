/**
 * ============================================================
 *  ui.js — DOM Rendering & Visual Updates
 * ============================================================
 *
 *  This module is responsible for all visual output:
 *    - Rendering result cards into the DOM
 *    - Showing/hiding error messages
 *    - Applying staggered animations
 *
 *  It is deliberately separated from agent.js so that the
 *  "brain" (agent) and the "display" (UI) stay decoupled.
 *
 * ============================================================
 */

/**
 * Card configuration — maps each data category to its
 * visual properties (icon, label, CSS modifier class).
 */
const CARD_CONFIG = [
  {
    key: 'dos',
    icon: '✅',
    itemIcon: '👍',
    title: "Do's",
    cssModifier: 'result-card--dos'
  },
  {
    key: 'donts',
    icon: '❌',
    itemIcon: '🚫',
    title: "Don'ts",
    cssModifier: 'result-card--donts'
  },
  {
    key: 'mistakes',
    icon: '⚠️',
    itemIcon: '💡',
    title: 'Common Mistakes',
    cssModifier: 'result-card--mistakes'
  },
  {
    key: 'sensitive',
    icon: '🔒',
    itemIcon: '🤫',
    title: 'Sensitive Topics',
    cssModifier: 'result-card--sensitive'
  }
];

/**
 * Render the guidance results into the results container.
 *
 * @param {object} result - The object returned by getGuidance()
 *   { success, data, meta }
 */
function renderResults(result) {
  const output = document.getElementById('results-output');
  if (!output) return;

  // ── No data → show fallback message ───────────────────────
  if (!result.success || !result.data) {
    output.innerHTML = `
      <div class="empty-state animate-fade-in">
        <div class="empty-state__icon">😕</div>
        <p class="empty-state__text">
          ${result.meta.note || 'Guidance not available for this selection.'}
        </p>
      </div>
    `;
    return;
  }

  // ── Build the heading ─────────────────────────────────────
  let headingHTML = `
    <h2 style="
      text-align: center;
      margin-bottom: var(--space-lg);
      font-size: 1.3rem;
      color: var(--color-text-muted);
      font-family: var(--font-heading);
    " class="animate-fade-in">
      Cultural Guide: 
      <span style="color: var(--color-primary-light); font-weight: 700;">
        ${result.meta.country}
      </span> 
      → 
      <span style="color: var(--color-accent); font-weight: 700;">
        ${result.meta.place}
      </span>
    </h2>
  `;

  // If heuristic fallback was used, show a note
  if (result.meta.strategy === 'heuristic-fallback' && result.meta.note) {
    headingHTML += `
      <p style="
        text-align: center;
        color: var(--color-mistakes);
        font-size: 0.85rem;
        margin-bottom: var(--space-lg);
      " class="animate-fade-in">
        ℹ️ ${result.meta.note}
      </p>
    `;
  }

  // ── Build the four result cards ───────────────────────────
  let cardsHTML = '<div class="results-grid">';

  CARD_CONFIG.forEach((config, index) => {
    const items = result.data[config.key] || [];
    const staggerClass = `stagger-${index + 1}`;

    cardsHTML += `
      <div class="result-card ${config.cssModifier} animate-slide-up ${staggerClass}">
        <div class="result-card__header">
          <span class="result-card__icon">${config.icon}</span>
          <h3 class="result-card__title">${config.title}</h3>
        </div>
        <ul class="result-card__list">
          ${items.map(item => `
            <li class="result-card__item">
              <span class="result-card__item-icon">${config.itemIcon}</span>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  });

  cardsHTML += '</div>';

  // ── Inject into DOM ───────────────────────────────────────
  output.innerHTML = headingHTML + cardsHTML;
}

/**
 * Show a validation error message below the form.
 * @param {string} message - Error text to display
 */
function showFormError(message) {
  const errorEl = document.getElementById('form-error');
  if (!errorEl) return;
  errorEl.textContent = message;
  errorEl.classList.add('form-error--visible');
}

/**
 * Hide the validation error message.
 */
function hideFormError() {
  const errorEl = document.getElementById('form-error');
  if (!errorEl) return;
  errorEl.textContent = '';
  errorEl.classList.remove('form-error--visible');
}

/**
 * Reset the results area to its default empty state.
 */
function resetResults() {
  const output = document.getElementById('results-output');
  if (!output) return;
  output.innerHTML = `
    <div class="empty-state">
      <div class="empty-state__icon">🧭</div>
      <p class="empty-state__text">
        Select a country and place type above to receive<br>
        personalized cultural guidance.
      </p>
    </div>
  `;
}

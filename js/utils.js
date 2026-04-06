/**
 * ============================================================
 *  utils.js — Helper Functions & Validation
 * ============================================================
 *
 *  This module provides reusable utility functions used by
 *  the other modules. Keeping helpers here avoids code
 *  duplication and keeps modules focused.
 *
 * ============================================================
 */

/**
 * Select a single DOM element (shorthand for querySelector).
 * @param {string} selector - CSS selector string
 * @returns {HTMLElement|null}
 */
function $(selector) {
  return document.querySelector(selector);
}

/**
 * Select multiple DOM elements (shorthand for querySelectorAll).
 * @param {string} selector - CSS selector string
 * @returns {NodeList}
 */
function $$(selector) {
  return document.querySelectorAll(selector);
}

/**
 * Validate that the user has selected both a country and a
 * place type before querying the agent.
 *
 * @param {string} country  - Selected country value
 * @param {string} place    - Selected place type value
 * @returns {{ valid: boolean, message: string }}
 */
function validateSelection(country, place) {
  if (!country && !place) {
    return {
      valid: false,
      message: '⚠️ Please select both a country and a place type.'
    };
  }
  if (!country) {
    return {
      valid: false,
      message: '⚠️ Please select a country.'
    };
  }
  if (!place) {
    return {
      valid: false,
      message: '⚠️ Please select a place type.'
    };
  }
  return { valid: true, message: '' };
}

/**
 * Load an external HTML component into a target element.
 * Used by main.js to assemble the page from component files.
 *
 * @param {string} url       - Path to the HTML component file
 * @param {string} targetId  - ID of the element to inject into
 * @returns {Promise<void>}
 */
async function loadComponent(url, targetId) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to load ${url}`);
    const html = await response.text();
    const target = document.getElementById(targetId);
    if (target) {
      target.innerHTML = html;
    }
  } catch (error) {
    console.error(`[Cultura] Error loading component "${url}":`, error);
  }
}

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

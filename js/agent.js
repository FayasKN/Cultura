/**
 * ============================================================
 *  agent.js — Rule-Based Intelligent Agent
 * ============================================================
 *
 *  AI CONCEPTS DEMONSTRATED
 *  ────────────────────────
 *
 *  1. RULE-BASED SYSTEM
 *     The agent matches user input (country + place) against
 *     a structured knowledge base using IF-THEN rules:
 *       IF culturalData[country][place] exists → return it
 *       ELSE → return a fallback message
 *
 *  2. HEURISTIC DECISION MAKING
 *     When an exact match isn't found, the agent uses heuristic
 *     strategies to provide the BEST AVAILABLE guidance:
 *       - Try the exact (country, place) pair first
 *       - Fall back to general country-level tips
 *       - Finally, return a generic fallback
 *     This "best-effort" approach mirrors how heuristic search
 *     algorithms pick the most promising path.
 *
 *  3. GOAL-BASED AGENT
 *     The agent's GOAL is to give the user relevant, accurate
 *     cultural guidance. Every decision it makes (which data
 *     to retrieve, what fallback to show) is driven by that
 *     single goal — satisfying the user's information need.
 *
 * ============================================================
 */

/**
 * Query the cultural knowledge base.
 *
 * @param {string} country - The selected country (e.g. "India")
 * @param {string} place   - The selected place type (e.g. "Temple")
 * @returns {object}       - { success, data, meta }
 *
 *  success : boolean — whether relevant data was found
 *  data    : { dos, donts, mistakes, sensitive } | null
 *  meta    : { country, place, strategy } — describes how the
 *            result was derived (for transparency / explainability)
 */
function getGuidance(country, place) {
  // ── Rule 1: Exact match (highest confidence) ──────────────
  if (
    culturalData[country] &&
    culturalData[country][place]
  ) {
    return {
      success: true,
      data: culturalData[country][place],
      meta: {
        country,
        place,
        strategy: 'exact-match'
      }
    };
  }

  // ── Rule 2: Country exists but place doesn't ──────────────
  //    Heuristic: pick the first available place type as a
  //    "closest match" and inform the user.
  if (culturalData[country]) {
    const availablePlaces = Object.keys(culturalData[country]);
    if (availablePlaces.length > 0) {
      const fallbackPlace = availablePlaces[0];
      return {
        success: true,
        data: culturalData[country][fallbackPlace],
        meta: {
          country,
          place: fallbackPlace,
          strategy: 'heuristic-fallback',
          note: `No data for "${place}" in ${country}. Showing guidance for "${fallbackPlace}" instead.`
        }
      };
    }
  }

  // ── Rule 3: No data at all → generic fallback ─────────────
  return {
    success: false,
    data: null,
    meta: {
      country,
      place,
      strategy: 'no-match',
      note: 'Guidance not available for this selection.'
    }
  };
}

/**
 * Return the list of countries available in the knowledge base.
 * @returns {string[]}
 */
function getAvailableCountries() {
  return Object.keys(culturalData);
}

/**
 * Return available place types for a given country.
 * @param {string} country
 * @returns {string[]}
 */
function getAvailablePlaces(country) {
  if (!culturalData[country]) return [];
  return Object.keys(culturalData[country]);
}

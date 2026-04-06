/**
 * ============================================================
 *  cursor.js — Custom Cursor & Magnetic Hover Effects
 * ============================================================
 *
 *  Replaces the default cursor with a soft glowing circle.
 *  Adds magnetic pull effects on interactive elements.
 *
 * ============================================================
 */

(function () {
  'use strict';

  // Don't apply on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  // ── Create custom cursor elements ─────────────────────────
  const cursorOuter = document.createElement('div');
  cursorOuter.className = 'custom-cursor custom-cursor--outer';

  const cursorInner = document.createElement('div');
  cursorInner.className = 'custom-cursor custom-cursor--inner';

  document.body.appendChild(cursorOuter);
  document.body.appendChild(cursorInner);

  // Hide system cursor
  document.body.classList.add('custom-cursor-active');

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;  // target x
  let ty = cy;  // target y
  let isHovering = false;
  let isPressed = false;

  // ── Mouse tracking ────────────────────────────────────────
  document.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  document.addEventListener('mousedown', () => {
    isPressed = true;
    cursorOuter.classList.add('custom-cursor--pressed');
    cursorInner.classList.add('custom-cursor--pressed');
  });

  document.addEventListener('mouseup', () => {
    isPressed = false;
    cursorOuter.classList.remove('custom-cursor--pressed');
    cursorInner.classList.remove('custom-cursor--pressed');
  });

  // ── Smooth follow animation ───────────────────────────────
  function animateCursor() {
    // Lerp for smooth trailing
    cx += (tx - cx) * 0.15;
    cy += (ty - cy) * 0.15;

    cursorOuter.style.left = cx + 'px';
    cursorOuter.style.top = cy + 'px';
    cursorInner.style.left = tx + 'px';
    cursorInner.style.top = ty + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ── Hover detection for interactive elements ──────────────
  const hoverTargets = 'a, button, select, .btn-primary, .dock__item, .form-group select';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      isHovering = true;
      cursorOuter.classList.add('custom-cursor--hover');
      cursorInner.classList.add('custom-cursor--hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      isHovering = false;
      cursorOuter.classList.remove('custom-cursor--hover');
      cursorInner.classList.remove('custom-cursor--hover');
    }
  });

  // ── Magnetic effect for CTA button & dropdowns ────────────
  function initMagneticEffects() {
    const magneticEls = document.querySelectorAll('.btn-primary, .form-group select, .dock__item');

    magneticEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;

        el.style.transform = `translate(${relX * 0.15}px, ${relY * 0.15}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        setTimeout(() => {
          el.style.transition = '';
        }, 400);
      });
    });
  }

  // Re-init after components load
  const observer = new MutationObserver(() => {
    initMagneticEffects();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Initial call
  setTimeout(initMagneticEffects, 500);
})();

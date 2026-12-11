/* ==========================================================================
   KRISHNA X EDITZ — THEME SWITCH
   Two modes: "dark" (charcoal + orange, default) and "light" (white).
   The choice is saved in localStorage and applied to every page.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'kxe-theme';
  var root = document.documentElement;

  function read() {
    try {
      return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function paintButton(btn) {
    if (!btn) return;
    var mode = root.getAttribute('data-theme') || 'dark';
    var label = btn.querySelector('.kxe-theme-label');
    var glyph = btn.querySelector('.kxe-theme-icon');
    var next = mode === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    btn.setAttribute('title', 'Switch to ' + next + ' theme');
    if (label) label.textContent = mode === 'dark' ? 'Dark' : 'Light';
    if (glyph) {
      glyph.innerHTML = mode === 'dark'
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'
        : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
    }
  }

  function retint() {
    [window.KXETheme, window.KXEAdminTheme].forEach(function (layer) {
      if (!layer) return;
      if (typeof layer.reset === 'function') layer.reset();
      if (typeof layer.apply === 'function') layer.apply();
    });
  }

  function setMode(mode) {
    root.setAttribute('data-theme', mode === 'light' ? 'light' : 'dark');
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    document.querySelectorAll('.kxe-theme-toggle').forEach(paintButton);
    retint();
  }

  function buildToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'kxe-theme-toggle';
    btn.innerHTML =
      '<svg class="kxe-theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>' +
      '<span class="kxe-theme-label">Dark</span>';
    btn.addEventListener('click', function () {
      setMode((root.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
    });
    paintButton(btn);
    return btn;
  }

  /* The emoji sweep empties the admin crown, which leaves a blank circle. */
  function fixAdminIcon() {
    var btn = document.querySelector('.studio-header-admin');
    if (!btn) return;
    if (btn.querySelector('svg')) return;
    var crown = btn.querySelector('.admin-crown-icon');
    if (!crown) {
      crown = document.createElement('span');
      crown.className = 'admin-crown-icon';
      btn.insertBefore(crown, btn.firstChild);
    }
    if (!crown.querySelector('svg')) {
      crown.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7z"/><path d="M12 10v4"/>' +
        '<circle cx="12" cy="8" r=".6"/></svg>';
    }
  }

  function mount() {
    fixAdminIcon();
    if (document.querySelector('.kxe-theme-toggle')) return;
    var host = document.querySelector('.studio-actions-wrap');
    if (!host) {
      var inner = document.querySelector('.studio-header-inner') || document.querySelector('.admin-nav');
      if (!inner) return;
      host = inner;
    }
    var btn = buildToggle();
    var admin = host.querySelector('.studio-header-admin, #adminPortalBtn');
    if (admin && admin.parentNode === host) host.insertBefore(btn, admin);
    else host.appendChild(btn);
  }

  root.setAttribute('data-theme', read());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
  window.addEventListener('load', mount);

  window.KXEThemeSwitch = { setMode: setMode, read: read };
})();

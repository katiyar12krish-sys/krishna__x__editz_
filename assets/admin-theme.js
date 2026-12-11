/* ==========================================================================
   KRISHNA X EDITZ — ADMIN PALETTE CLEAN-UP
   Inline gold/brown literals written into admin.html are rewritten to the new
   palette so no stray gold survives. Structure, text and behaviour are kept.
   ========================================================================== */
(function () {
  'use strict';

  var MAP = [
    [/rgba\(\s*212\s*,\s*175\s*,\s*55\s*,\s*([\d.]+)\s*\)/gi, 'rgba(249, 115, 22, $1)'],
    [/#d4af37/gi, '#f97316'],
    [/#fff2c6/gi, '#ffd9c7'],
    [/#f3d484/gi, '#f9b08a'],
    [/#f59e0b/gi, '#f97316'],
    [/#fbbf24/gi, '#ffb08c'],
    [/#ffd700/gi, '#ffd0b8'],
    [/rgba\(\s*18\s*,\s*14\s*,\s*10/gi, 'rgba(35, 42, 45'],
    [/rgba\(\s*22\s*,\s*17\s*,\s*12/gi, 'rgba(35, 42, 45'],
    [/rgba\(\s*14\s*,\s*10\s*,\s*6/gi, 'rgba(58, 67, 71'],
    [/rgba\(\s*10\s*,\s*8\s*,\s*6/gi, 'rgba(47, 55, 58'],
    [/#0e0a06/gi, '#2f373a'],
    [/#18130d/gi, '#3a4347'],
    [/#221a12/gi, '#434e52'],
    [/#0d0a07/gi, '#2f373a'],
    [/rgba\(\s*10\s*,\s*8\s*,\s*6/gi, 'rgba(47, 55, 58']
  ];

  function clean(root) {
    var nodes = root.querySelectorAll('[style]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.kxeAdmin === '1') continue;
      var style = el.getAttribute('style') || '';
      var next = style;
      for (var m = 0; m < MAP.length; m++) next = next.replace(MAP[m][0], MAP[m][1]);
      if (next !== style) el.setAttribute('style', next);
      el.dataset.kxeAdmin = '1';
    }
  }

  /* Light theme: light text painted on the (now white) panels turns charcoal. */
  function parseRgb(value) {
    if (!value) return null;
    var m = value.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/i);
    if (m) {
      if (m[4] !== undefined && parseFloat(m[4]) < 0.35) return null;
      return [+m[1], +m[2], +m[3]];
    }
    return null;
  }

  function lum(rgb) {
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  }

  function surfaceLum(el) {
    var node = el;
    while (node && node !== document.documentElement) {
      var bg = parseRgb(getComputedStyle(node).backgroundColor);
      if (bg) return lum(bg);
      node = node.parentElement;
    }
    return 1;
  }

  function lightTextFix() {
    if (document.documentElement.getAttribute('data-theme') !== 'light') return;
    // inline light colours may sit on an element that also holds an icon
    var inline = document.querySelectorAll('[style*="color"]');
    for (var j = 0; j < inline.length; j++) {
      var node = inline[j];
      if (node.dataset.kxeAdminInk === '1') continue;
      var rgb = parseRgb(getComputedStyle(node).color);
      if (!rgb || lum(rgb) < 0.7) continue;
      if (surfaceLum(node) < 0.6) continue;
      node.style.setProperty('color', '#30383b', 'important');
      node.dataset.kxeAdminInk = '1';
    }
    var nodes = document.querySelectorAll('p, span, td, th, label, strong, h1, h2, h3, h4, div, li, a, button');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length || el.dataset.kxeAdminInk === '1') continue;
      if (!(el.textContent || '').trim()) continue;
      var c = parseRgb(getComputedStyle(el).color);
      if (!c || lum(c) < 0.7) continue;
      if (surfaceLum(el) < 0.6) continue;
      el.style.setProperty('color', '#30383b', 'important');
      el.dataset.kxeAdminInk = '1';
    }
  }

  function resetInk() {
    document.querySelectorAll('[data-kxe-admin-ink="1"]').forEach(function (el) {
      el.style.removeProperty('color');
      delete el.dataset.kxeAdminInk;
    });
  }

  window.KXEAdminTheme = {
    apply: function () { clean(document); lightTextFix(); },
    reset: resetInk
  };

  function start() {
    clean(document);
    lightTextFix();
    // Dashboard views re-render after each API call.
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].addedNodes && list[i].addedNodes.length) { clean(document); lightTextFix(); return; }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

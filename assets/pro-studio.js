/* ==========================================================================
   KRISHNA X EDITZ — "BURNT EDIT" behaviour layer
   Additive only: no feature is removed, no existing handler is replaced.
   1. Normalises legacy inline colours + gradients to the new palette.
   2. Fixes text/background contrast clashes (white text on light surfaces).
   3. Cleans emoji out of UI chrome (eyebrows, labels, pills).
   4. Defers off-screen video loading/playback.
   5. Adds the motion layer: intro curtain, scroll progress, reveal on scroll.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('pro-studio');

  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pictographs, dingbats, geometric shapes and skin-tone joiners. \u2713 / \u2714 (check
  // marks) are intentionally preserved so feature lists keep their bullets.
  var EMOJI = /[\u2190-\u21FF\u2300-\u23FF\u25A0-\u25FF\u2600-\u2712\u2715-\u27BF\u2B00-\u2BFF\uFE0E\uFE0F\u200D]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g;

  /* New palette */
  var INK = '#30383b';
  var ORANGE = '#f97316';
  var ROSE = '#b04a55';
  var PAPER = '#f3f0e8';
  var PANEL = '#3a4347';

  /* Inline rainbow accents used across the older markup -> the studio palette:
     cool hues become charcoal, warm hues burnt orange, pink tones deep rose,
     and dark inline panels become the ivory surface. Layout is never touched. */
  var COLOR_MAP = [
    [/#00f2fe/gi, INK], [/#38bdf8/gi, INK], [/#22d3ee/gi, INK],
    [/#06b6d4/gi, INK], [/#0ea5e9/gi, INK], [/#3b82f6/gi, INK], [/#60a5fa/gi, INK],
    [/#10b981/gi, INK], [/#34d399/gi, INK], [/#22c55e/gi, INK], [/#059669/gi, INK],
    [/#8b5cf6/gi, ROSE], [/#a78bfa/gi, ROSE], [/#6366f1/gi, ROSE], [/#818cf8/gi, ROSE],
    [/#d946ef/gi, ORANGE], [/#ec4899/gi, ROSE], [/#f472b6/gi, ROSE], [/#e879f9/gi, ORANGE],
    [/#ef4444/gi, ORANGE], [/#f43f5e/gi, ORANGE], [/#fb7185/gi, ROSE], [/#e11d48/gi, ORANGE],
    [/#f59e0b/gi, ORANGE], [/#fbbf24/gi, ORANGE], [/#ffd700/gi, ORANGE],
    [/#f97316/gi, ORANGE], [/#fb923c/gi, ORANGE], [/#d4af37/gi, ORANGE],
    [/#c25b37/gi, ORANGE], [/#15645c/gi, INK], [/#a9482a/gi, '#e2621b'],
    [/rgba\(\s*2\s*,\s*132\s*,\s*199/gi, 'rgba(48, 56, 59'],
    [/rgba\(\s*28\s*,\s*21\s*,\s*14/gi, 'rgba(58, 67, 71'],
    [/rgba\(\s*2[02]\s*,\s*1[67]\s*,\s*12/gi, 'rgba(58, 67, 71'],
    [/rgba\(\s*212\s*,\s*175\s*,\s*55/gi, 'rgba(249, 115, 22'],
    [/rgba\(\s*255\s*,\s*215\s*,\s*0/gi, 'rgba(249, 115, 22'],
    [/rgba\(\s*194\s*,\s*91\s*,\s*55/gi, 'rgba(249, 115, 22'],
    [/#0e121a/gi, PANEL], [/#0e121b/gi, PANEL], [/#0e1219/gi, PANEL],
    [/#0f172a/gi, PANEL], [/#111827/gi, PANEL], [/#1e293b/gi, PANEL],
    [/#14100c/gi, PANEL], [/#14100C/gi, PANEL], [/#0f0d0a/gi, PANEL],
    [/#1a140e/gi, PANEL], [/#16110c/gi, PANEL], [/#0a0705/gi, PANEL],
    [/rgba\(\s*14\s*,\s*18\s*,\s*2[67]/gi, 'rgba(58, 67, 71'],
    [/rgba\(\s*0\s*,\s*242\s*,\s*254/gi, 'rgba(48, 56, 59'],
    [/rgba\(\s*16\s*,\s*185\s*,\s*129/gi, 'rgba(48, 56, 59'],
    [/rgba\(\s*139\s*,\s*92\s*,\s*246/gi, 'rgba(176, 74, 85'],
    [/rgba\(\s*245\s*,\s*158\s*,\s*11/gi, 'rgba(249, 115, 22'],
    [/rgba\(\s*6\s*,\s*182\s*,\s*212/gi, 'rgba(48, 56, 59'],
    [/rgba\(\s*225\s*,\s*29\s*,\s*72/gi, 'rgba(249, 115, 22']
  ];

  /* Dark gradient panels written inline (promo cards, pricing cards, partner
     spotlights) are lifted to ivory tones so no black blocks remain. */
  var GRADIENT = /(linear|radial|conic)-gradient\(([^;"]+)\)/gi;

  function liftGradientColors(style) {
    return style.replace(GRADIENT, function (match, kind, body) {
      var count = 0;
      var lifted = body.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)/g, function (token, r, g, b, a) {
        var alpha = a === undefined ? 1 : parseFloat(a);
        var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        if (lum >= 0.26 || alpha < 0.25) return token;
        count++;
        var tone = count % 2 ? '58, 67, 71' : '48, 56, 59';
        return 'rgba(' + tone + ', ' + alpha + ')';
      });
      return kind + '-gradient(' + lifted + ')';
    });
  }

  function lightenInlineGradients() {
    var nodes = document.querySelectorAll('[style*="gradient"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.proGrad === '1') continue;
      var style = el.getAttribute('style') || '';
      var next = liftGradientColors(style);
      if (next !== style) el.setAttribute('style', next);
      el.dataset.proGrad = '1';
    }
  }

  function normalizeInlineColours() {
    var nodes = document.querySelectorAll('[style]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var style = el.getAttribute('style');
      if (!style || el.dataset.proColor === '1') continue;
      var next = style;
      for (var c = 0; c < COLOR_MAP.length; c++) {
        next = next.replace(COLOR_MAP[c][0], COLOR_MAP[c][1]);
      }
      if (next !== style) el.setAttribute('style', next);
      el.dataset.proColor = '1';
    }
  }

  /* Inline white / near-white text was written for the old dark canvas. On a
     light page it disappears, so any such text sitting on a light surface is
     switched to charcoal. Text on saturated buttons keeps its white. */
  var WHITE_TEXT = /color\s*:\s*(#fff(?:fff)?|white|rgba?\(\s*255\s*,\s*255\s*,\s*255[^)]*\))\s*(;|$)/gi;

  function parseRgb(value) {
    if (!value) return null;
    var m = value.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/i);
    if (m) {
      var a = m[4] === undefined ? 1 : parseFloat(m[4]);
      if (a < 0.35) return null;
      return [+m[1], +m[2], +m[3]];
    }
    var hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      var h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    return null;
  }

  function surfaceLuminance(el) {
    var node = el;
    while (node && node !== document.documentElement) {
      var bg = parseRgb(getComputedStyle(node).backgroundColor);
      if (bg) return (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
      node = node.parentElement;
    }
    return 1;
  }

  function colorLuminance(value) {
    var rgb = parseRgb(value);
    if (!rgb) return null;
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  }

  /* Gradient-clipped text kept `-webkit-text-fill-color: transparent`; once the
     gradient is removed the text would vanish, so it is painted with its colour. */
  function fixGradientText() {
    var nodes = document.querySelectorAll('body *');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length || el.dataset.proFill === '1') continue;
      if (!(el.textContent || '').trim()) continue;
      var cs = getComputedStyle(el);
      if (!/rgba\(0, 0, 0, 0\)|transparent/.test(cs.webkitTextFillColor || '')) continue;
      var clip = cs.webkitBackgroundClip || cs.backgroundClip;
      if (clip === 'text') {
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
        el.style.setProperty('background-clip', 'border-box', 'important');
      }
      el.style.setProperty('-webkit-text-fill-color', 'currentColor', 'important');
      el.dataset.proFill = '1';
    }
  }

  function fixLightText() {
    var nodes = document.querySelectorAll('[style*="color"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.proInk === '1') continue;
      var style = el.getAttribute('style') || '';
      WHITE_TEXT.lastIndex = 0;
      if (!WHITE_TEXT.test(style)) continue;
      WHITE_TEXT.lastIndex = 0;
      if (surfaceLuminance(el) < 0.62) continue;
      el.setAttribute('style', style.replace(WHITE_TEXT, 'color: ' + INK + '$2'));
      el.dataset.proInk = '1';
    }

    /* Stylesheet rules (not just inline) were also written for the dark canvas:
       any still-light text painted on a light surface is switched to charcoal. */
    var all = document.querySelectorAll('p, li, span, strong, em, small, label, h1, h2, h3, h4, h5, a, button, div');
    for (var j = 0; j < all.length; j++) {
      var node = all[j];
      if (node.children.length > 0 || node.dataset.proInk === '1') continue;
      var text = (node.textContent || '').trim();
      if (!text) continue;
      var cs = getComputedStyle(node);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.3) continue;
      var cRgb = parseRgb(cs.color);
      if (!cRgb) continue;
      var cLum = colorLuminance(cs.color);
      var spread = Math.max(cRgb[0], cRgb[1], cRgb[2]) - Math.min(cRgb[0], cRgb[1], cRgb[2]);
      // light text, or a washed-out neutral grey, on a light surface
      if (cLum < 0.7 && !(spread < 40 && cLum > 0.15)) continue;
      if (surfaceLuminance(node) < 0.62) continue;
      node.style.setProperty('color', INK, 'important');
      node.dataset.proInk = '1';
    }
  }

  /* Solid dark panels that were written for the old canvas (FAQ rows, skill
     tiles, inquiry boxes) are lifted to the ivory surface. Media frames, the
     hero, the footer, modals and the featured offer keep their dark treatment. */
  var DARK_EXCLUDE = '.stage, footer, #footerSection, .kxe-festive-ribbon, .page-hero, #works-section, ' +
    '.price-card.featured, .pricing-card.featured, .modal, .kxe-curtain, .universal-mobile-drawer';
  var DARK_CLASS_SKIP = /thumb|overlay|scrim|player|video|poster|drawer|modal|curtain|stage|footer|hero/i;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function lightenDarkPanels() {
    if (!isLightTheme()) return;
    var nodes = document.querySelectorAll('div, section, article, aside, li, form, table, td, span, strong, blockquote, dl, dt, dd');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.proPanel === '1') continue;
      if (DARK_CLASS_SKIP.test(typeof el.className === 'string' ? el.className : '')) continue;
      if (el.closest(DARK_EXCLUDE)) continue;
      if (el.querySelector('img, video, canvas, picture')) continue;
      var bg = parseRgb(getComputedStyle(el).backgroundColor);
      if (!bg) continue;
      var alpha = (getComputedStyle(el).backgroundColor.match(/rgba?\([^)]*,\s*([\d.]+)\s*\)/) || [])[1];
      if (alpha !== undefined && parseFloat(alpha) < 0.5) continue;
      var lum = (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
      if (lum > 0.26) continue;
      var rect = el.getBoundingClientRect();
      if (rect.width * rect.height < 2600) continue;
      el.style.setProperty('background', '#eae5d9', 'important');
      el.style.setProperty('border-color', '#ded7c8', 'important');
      el.style.setProperty('box-shadow', 'none', 'important');
      el.dataset.proPanel = '1';

      // text inside the old dark panel was painted light: repaint it dark
      var kids = el.querySelectorAll('*');
      for (var k = 0; k < kids.length; k++) {
        var kid = kids[k];
        if (kid.children.length) continue;
        var kc = parseRgb(getComputedStyle(kid).color);
        if (!kc) continue;
        var kl = (0.2126 * kc[0] + 0.7152 * kc[1] + 0.0722 * kc[2]) / 255;
        if (kl >= 0.7) kid.style.setProperty('color', INK, 'important');
      }
    }
  }

  /* Dark text on a dark surface is invisible. Paint it ivory. */
  function fixDarkText() {
    var nodes = document.querySelectorAll('p, span, li, a, button, strong, h1, h2, h3, h4, small, label');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length || el.dataset.proLight === '1') continue;
      if (!(el.textContent || '').trim()) continue;
      if (surfaceLuminance(el) > 0.3) continue;
      var c = parseRgb(getComputedStyle(el).color);
      if (!c) continue;
      if ((0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255 > 0.32) continue;
      el.style.setProperty('color', '#f3f0e8', 'important');
      el.dataset.proLight = '1';
    }
  }

  function cleanText(text) {
    return text
      .replace(EMOJI, '')
      .replace(/\s*[|•]\s*$/g, '')
      .replace(/^\s*[-–—:]\s*/, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  var CHROME_SELECTOR =
    '.section-eyebrow, .page-hero-eyebrow, .doc-label, .btn-share-section-pill, ' +
    '.festive-tag-pill, .studio-brand-tag, .marquee-item, .share-pill-label, ' +
    'button, h1, h2, h3, h4, .badge, .tag, .price-card-badge, .work-card-category, ' +
    '.studio-nav-item, .studio-header-cta, .studio-header-admin';

  function sweepContentEmoji() {
    var zones = document.querySelectorAll('.content-wrapper, .page-hero, footer, .doc-section');
    zones.forEach(function (zone) {
      if (zone.dataset.proSwept === '1') return;
      zone.dataset.proSwept = '1';
      var walker = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest('script, style, textarea, input, select, option, .review-card, .review-text, #homeTestimonialsGrid')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var node;
      while ((node = walker.nextNode())) {
        var value = node.nodeValue || '';
        EMOJI.lastIndex = 0;
        if (!EMOJI.test(value)) continue;
        EMOJI.lastIndex = 0;
        node.nodeValue = value.replace(EMOJI, '').replace(/\s{2,}/g, ' ');
      }
      EMOJI.lastIndex = 0;
    });
  }

  function cleanChrome() {
    var targets = document.querySelectorAll(CHROME_SELECTOR);

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.dataset.proClean === '1') continue;

      var text = el.textContent || '';
      if (text.length > 160) { el.dataset.proClean = '1'; continue; }
      EMOJI.lastIndex = 0;
      if (!EMOJI.test(text)) { el.dataset.proClean = '1'; continue; }

      // Replace emoji inside every descendant text node, keeping markup intact.
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        var value = node.nodeValue || '';
        EMOJI.lastIndex = 0;
        if (!EMOJI.test(value)) continue;
        EMOJI.lastIndex = 0;
        var cleaned = cleanText(value);
        node.nodeValue = cleaned ? cleaned : '';
      }
      EMOJI.lastIndex = 0;

      // Drop wrappers that ended up empty next to real text.
      el.querySelectorAll('span').forEach(function (span) {
        if (!span.children.length && !(span.textContent || '').trim()) span.remove();
      });

      el.dataset.proClean = '1';
    }

    // Inline-styled micro labels (uppercase, small) also get cleaned.
    var leaves = document.querySelectorAll('span, div, small, strong, em');
    for (var j = 0; j < leaves.length; j++) {
      var node = leaves[j];
      if (node.children.length || node.dataset.proClean === '1') continue;
      var label = node.textContent || '';
      if (!label || label.length > 260) continue;
      if (node.closest('form, textarea, input, .review-text, .review-card p')) continue;
      EMOJI.lastIndex = 0;
      if (!EMOJI.test(label)) continue;
      EMOJI.lastIndex = 0;
      var value = cleanText(label);
      if (value) node.textContent = value;
      EMOJI.lastIndex = 0;
    }
  }

  /* ---------------------------------------------------------------------
     Deferred video loading — only videos near the viewport load or play.
     Videos inside modals keep their existing on-demand behaviour.
     --------------------------------------------------------------------- */
  function deferVideos() {
    var videos = Array.prototype.slice.call(document.querySelectorAll('video'));
    if (!videos.length || !('IntersectionObserver' in window)) return;

    var candidates = videos.filter(function (v) {
      if (v.id === 'heroDollVideo') return false;
      if (v.closest('.modal, [id$="Modal"], [id$="modal"]')) return false;
      return true;
    });
    if (!candidates.length) return;

    var wasPlaying = new WeakSet();

    candidates.forEach(function (v) {
      if (v.dataset.proLazy) return;
      v.dataset.proLazy = '1';
      /* Thumbnails set preload="none" and load only on hover. Keep them light:
         loading every card video up front makes long pages stutter. */
      if (v.getAttribute('preload') !== 'none') v.setAttribute('preload', 'metadata');
      try { v.pause(); } catch (e) {}
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          if (v.dataset.proLazyPlayed !== '1') {
            v.dataset.proLazyPlayed = '1';
            if (v.getAttribute('preload') !== 'none') v.setAttribute('preload', 'auto');
          }
          if (v.autoplay || wasPlaying.has(v)) {
            var p = v.play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
          }
        } else {
          if (!v.paused) {
            wasPlaying.add(v);
            try { v.pause(); } catch (e) {}
          }
        }
      });
    }, { rootMargin: '200px 0px', threshold: 0.15 });

    candidates.forEach(function (v) {
      if (!v.dataset.proObserved) {
        v.dataset.proObserved = '1';
        observer.observe(v);
      }
    });
  }

  /* ---------------------------------------------------------------------
     MOTION LAYER
     --------------------------------------------------------------------- */
  function buildCurtain() {
    if (REDUCED || document.querySelector('.kxe-curtain')) return;
    var curtain = document.createElement('div');
    curtain.className = 'kxe-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML =
      '<div><div class="kxe-curtain-mark">KRISHNA <em>X</em> EDITZ</div>' +
      '<div class="kxe-curtain-bar"></div></div>';
    document.body.appendChild(curtain);
    setTimeout(function () {
      if (curtain && curtain.parentNode) curtain.parentNode.removeChild(curtain);
      /* After the curtain lifts, bring the on-screen text back in from below,
         so the page keeps its slide-up entrance. */
      setTimeout(replayReveals, 80);
    }, 1900);
  }

  /* Re-run the slide-up entrance for the blocks that are on screen now. */
  function replayReveals() {
    var inView = [];
    document.querySelectorAll('.kxr-reveal.kxr-in').forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) inView.push(el);
    });
    if (!inView.length) return;
    inView.forEach(function (el) { el.classList.remove('kxr-in'); });
    setTimeout(function () {
      inView.forEach(function (el, i) {
        setTimeout(function () { el.classList.add('kxr-in'); }, i * 70);
      });
    }, 30);
  }
  window.refreshScrollReveals = replayReveals;

  function buildProgress() {
    if (document.querySelector('.kxe-progress')) return;
    var bar = document.createElement('div');
    bar.className = 'kxe-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var raf = false;
    function paint() {
      raf = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio + ')';
    }
    window.addEventListener('scroll', function () {
      if (!raf) { raf = true; requestAnimationFrame(paint); }
    }, { passive: true });
    window.addEventListener('resize', paint, { passive: true });
    paint();
  }

  function revealOnScroll() {
    if (!('IntersectionObserver' in window)) return;

    var targets = [];
    var groups = document.querySelectorAll('.section, .page-hero, footer');
    groups.forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child) {
        if (child.classList.contains('reveal-elem')) return;
        if (child.classList.contains('reveal-elem')) return;
        if (child.dataset.kxrReveal === '1') return;
        child.dataset.kxrReveal = '1';
        child.classList.add('kxr-reveal');
        targets.push(child);
      });
    });

    var cards = document.querySelectorAll(
      '.stat-card, .price-card, .review-card, .testimonial-card, .work-video-card, ' +
      '.portfolio-item-card, .real-work-card, .sw-card, .tier-card, .sorexa-service-card'
    );
    cards.forEach(function (card) {
      if (card.closest('.reveal-elem') || card.dataset.kxrReveal === '1') return;
      card.dataset.kxrReveal = '1';
      card.classList.add('kxr-reveal');
      targets.push(card);
    });

    /* The home hero (main.stage) is not inside a .section, so add its text
       blocks by hand: they must slide up too once the curtain lifts. */
    document.querySelectorAll('.inner-left-col > *, .inner-right-col > *').forEach(function (el) {
      if (el.dataset.kxrReveal === '1') return;
      el.dataset.kxrReveal = '1';
      el.classList.add('kxr-reveal');
      targets.push(el);
    });

    if (!targets.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, index) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(index * 60, 240);
        setTimeout(function () { el.classList.add('kxr-in'); }, delay);
        observer.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach(function (el) { observer.observe(el); });

    // Safety net: anything still hidden after 6s (observer miss, odd layout).
    setTimeout(function () {
      targets.forEach(function (el) { el.classList.add('kxr-in'); });
    }, 6000);
  }

  /* The theme switch clears the inline colours this layer painted, so the new
     mode starts from the stylesheet values again. */
  function clearRetint() {
    document.querySelectorAll('[data-pro-panel="1"]').forEach(function (el) {
      el.style.removeProperty('background');
      el.style.removeProperty('border-color');
      el.style.removeProperty('box-shadow');
      delete el.dataset.proPanel;
    });
    document.querySelectorAll('[data-pro-light="1"]').forEach(function (el) {
      el.style.removeProperty('color');
      delete el.dataset.proLight;
    });
    document.querySelectorAll('[data-pro-ink="1"]').forEach(function (el) {
      el.style.removeProperty('color');
      delete el.dataset.proInk;
    });
  }

  window.KXETheme = { apply: run, reset: clearRetint, isLight: isLightTheme };

  function run() {
    normalizeInlineColours();
    lightenInlineGradients();
    lightenDarkPanels();
    fixDarkText();
    fixGradientText();
    fixLightText();
    cleanChrome();
    sweepContentEmoji();
    deferVideos();
    buildProgress();
    revealOnScroll();
  }

  function start() {
    if (!REDUCED) buildCurtain();
    run();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // Later-injected chrome (festival ribbon, share pills, nav drawers)
  window.addEventListener('load', function () { setTimeout(run, 250); });

  // The festival engine re-renders the ribbon after its /api/festival call.
  var mo = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      if (mutations[i].addedNodes && mutations[i].addedNodes.length) {
        normalizeInlineColours();
        lightenInlineGradients();
        lightenDarkPanels();
        fixDarkText();
        fixGradientText();
        fixLightText();
        cleanChrome();
        return;
      }
    }
  });
  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      mo.observe(document.body, { childList: true, subtree: true });
    });
  }
})();

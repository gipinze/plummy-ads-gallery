/* Wireframe pictures for the Plummy Ads gallery. Neutral page mockups (grey tiles, abstract photos), the ad in Plummy plum.
   PLUMMY_SCENE(name, 'd' | 'm') returns an <svg> string, or '' when the unit has no version for that device.
   Colours come from CSS classes (style.css, .wf-*), so the pictures follow the light and dark themes. */
(function () {
  'use strict';
  var uid = 0;
  function r(x, y, w, h, cls, rx, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" class="' + cls + '"' + (extra || '') + '/>'; }
  function t(x, y, s, cls, size, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" class="' + cls + '" font-size="' + size + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (weight ? ' font-weight="' + weight + '"' : '') + '>' + s + '</text>';
  }
  function ln(x, y, w, cls, h) { return r(x, y, Math.max(2, w), h || 4, cls || 'wf-line', 2); }
  /* the upper half of an ellipse standing on a bottom edge: stays inside its frame */
  function hump(cx, bottom, rx, ry, cls) { return '<path d="M' + (cx - rx) + ' ' + bottom + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + bottom + 'Z" class="' + cls + '"/>'; }
  function circ(cx, cy, rr, cls) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" class="' + cls + '"/>'; }
  function tri(cx, cy, s, cls) { return '<path d="M' + (cx - s * 0.4) + ' ' + (cy - s * 0.5) + 'L' + (cx + s * 0.6) + ' ' + cy + 'L' + (cx - s * 0.4) + ' ' + (cy + s * 0.5) + 'Z" class="' + cls + '"/>'; }
  function x_(cx, cy, s, cls) { return '<path d="M' + (cx - s) + ' ' + (cy - s) + 'L' + (cx + s) + ' ' + (cy + s) + 'M' + (cx + s) + ' ' + (cy - s) + 'L' + (cx - s) + ' ' + (cy + s) + '" class="' + (cls || 'wf-x') + '"/>'; }
  /* the plum mark, small: plum disc, blush cheek, leaf */
  function mark(cx, cy, s) {
    return '<g transform="translate(' + (cx - s) + ',' + (cy - s * 1.05) + ') scale(' + (s / 34) + ')"><path d="M34 14c16 0 28 12 28 28s-12 26-28 26S6 58 6 42 18 14 34 14z" class="wf-mark-plum"/><ellipse cx="20" cy="34" rx="5" ry="8" class="wf-mark-cheek"/><path d="M38 9c6-6 14-6 18-2-5 6-12 7-18 2z" class="wf-mark-leaf"/></g>';
  }
  function chip(x, y, label, cls, size) {
    size = size || 7; var w = label.length * size * 0.62 + size * 1.4;
    return r(x, y, w, size + 5, cls || 'wf-adchip', (size + 5) / 2) + t(x + w / 2, y + size + 1.2, label, (cls || 'wf-adchip') + '-ink', size, 'middle', 600);
  }
  function hl(x, y, w, h, rx) { return r(x - 3, y - 3, w + 6, h + 6, 'wf-hl', (rx || 4) + 3); }

  /* an ad block. o: {video, label, cta, lines, close, hl:false, small, title} */
  function ad(x, y, w, h, o) {
    o = o || {};
    var s = '', sm = Math.min(w, h);
    s += r(x, y, w, h, o.video ? 'wf-adv' : 'wf-ad', o.rx != null ? o.rx : 4);
    var ms = Math.max(5, Math.min(sm * 0.2, 22));
    var showLines = (o.lines !== 0) && h > 34 && w > 50;
    var cy = y + h * (showLines ? 0.42 : 0.5);
    s += circ(x + w / 2, cy, ms * 1.3, 'wf-markbg') + mark(x + w / 2, cy + ms * 0.05, ms * 0.9);
    if (showLines) {
      var lw = Math.min(w * 0.6, 110);
      s += ln(x + (w - lw) / 2, cy + ms * 1.6, lw, 'wf-adline', Math.max(3, Math.min(5, h * 0.05)));
      if (h > 60) s += ln(x + (w - lw * 0.7) / 2, cy + ms * 1.6 + 8, lw * 0.7, 'wf-adline2', 3);
    }
    if (o.cta && h > 40 && w > 60) {
      var cw = Math.min(w * 0.5, o.cta.length * 4.6 + 16), chh = Math.min(14, h * 0.16);
      s += r(x + (w - cw) / 2, y + h - chh - Math.min(10, h * 0.1), cw, chh, 'wf-cta', chh / 2) + t(x + w / 2, y + h - Math.min(10, h * 0.1) - chh * 0.3, o.cta, 'wf-cta-ink', Math.min(7.5, chh * 0.55), 'middle', 600);
    }
    if (o.label !== false) s += chip(x + 4, y + 4, o.label || 'Ad', 'wf-adchip', sm < 40 ? 5 : 6.5);
    if (o.close) s += circ(x + w - 8, y + 8, 5.5, 'wf-closebg') + x_(x + w - 8, y + 8, 2.2);
    if (o.hl !== false) s = hl(x, y, w, h, o.rx != null ? o.rx : 4) + s;
    return s;
  }
  /* a neutral video thumbnail */
  function thumb(x, y, w, h, o) {
    o = o || {};
    var s = r(x, y, w, h, 'wf-tile', 3);
    s += '<path d="M' + x + ' ' + (y + h) + 'L' + (x + w * 0.35) + ' ' + (y + h * 0.55) + 'L' + (x + w * 0.55) + ' ' + (y + h * 0.75) + 'L' + (x + w * 0.75) + ' ' + (y + h * 0.45) + 'L' + (x + w) + ' ' + (y + h) + 'Z" class="wf-tile2"/>';
    if (w > 40) s += r(x + w - 18, y + h - 9, 15, 7, 'wf-dur', 2);
    if (o.title !== false) s += ln(x, y + h + 4, w * 0.85, 'wf-line', 3.5) + (w > 60 ? ln(x, y + h + 10, w * 0.45, 'wf-line2', 3) : '');
    return s;
  }
  function liveTile(x, y, w, h, o) {
    o = o || {};
    var s = r(x, y, w, h, 'wf-player', 3) + hump(x + w * 0.5, y + h, w * 0.26, h * 0.42, 'wf-scene') + circ(x + w * 0.5, y + h * 0.36, Math.min(w, h) * 0.17, 'wf-scene2');
    s += chip(x + 4, y + 4, '● LIVE', 'wf-livechip', Math.min(6.5, h * 0.12));
    if (w > 60) s += t(x + w - 4, y + h - 5, '1.2k', 'wf-onplayer', 6, 'end');
    s += chip(x + w - (w > 60 ? 18 : 16), y + 4, 'Ad', 'wf-adchip', 5.5);
    if (o.title !== false) s += ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5);
    return s;
  }
  function photo(x, y, w, h) {
    return r(x, y, w, h, 'wf-photo', 4) + circ(x + w * 0.72, y + h * 0.28, Math.min(w, h) * 0.09, 'wf-photo-sun') +
      '<path d="M' + x + ' ' + (y + h) + 'L' + (x + w * 0.3) + ' ' + (y + h * 0.5) + 'L' + (x + w * 0.5) + ' ' + (y + h * 0.72) + 'L' + (x + w * 0.7) + ' ' + (y + h * 0.42) + 'L' + (x + w) + ' ' + (y + h) + 'Z" class="wf-photo-hill"/>';
  }
  function player(P, o) {
    o = o || {};
    var s = r(P.x, P.y, P.w, P.h, 'wf-player', 3);
    if (!o.cover) {
      s += hump(P.x + P.w * 0.45, P.y + P.h, P.w * 0.2, P.h * 0.45, 'wf-scene') + circ(P.x + P.w * 0.45, P.y + P.h * 0.36, P.h * 0.15, 'wf-scene2');
    }
    if (o.dim) s += r(P.x, P.y, P.w, P.h, 'wf-dim', 3);
    if (o.controls !== false) {
      var by = P.y + P.h - 10;
      s += r(P.x + 22, by + 2, P.w - 34, 2.5, 'wf-track', 1) + r(P.x + 22, by + 2, (P.w - 34) * (o.progress != null ? o.progress : 0.3), 2.5, o.adProgress ? 'wf-progress-ad' : 'wf-progress', 1);
      s += o.paused ? tri(P.x + 11, by + 3, 7, 'wf-onplayer-f') : (r(P.x + 8, by - 1, 2, 7, 'wf-onplayer-f') + r(P.x + 12, by - 1, 2, 7, 'wf-onplayer-f'));
    }
    return s;
  }
  function chrome(c) {
    var s = r(0, 0, c.W, c.H, 'wf-bg');
    if (c.m) {
      s += r(0, 0, c.W, 24, 'wf-bar') + r(10, 9, 34, 6, 'wf-logo', 3) + r(c.W - 22, 8, 12, 1.8, 'wf-icon') + r(c.W - 22, 11.5, 12, 1.8, 'wf-icon') + r(c.W - 22, 15, 12, 1.8, 'wf-icon') + circ(c.W - 36, 12, 4, 'wf-icon-o');
    } else {
      s += r(0, 0, c.W, 32, 'wf-bar') + r(16, 12, 56, 8, 'wf-logo', 4) + r(200, 9, 240, 14, 'wf-search', 7);
      for (var i = 0; i < 4; i++) s += ln(470 + i * 38, 14, 28, 'wf-nav', 4);
    }
    return s;
  }
  function chips(x, y, n, step, active) {
    var s = '';
    for (var i = 0; i < n; i++) s += r(x + i * step, y, step - 6, 10, i === active ? 'wf-chip-on' : 'wf-chip', 5);
    return s;
  }

  /* ---- base pages ---- */
  function watch(c, o) {
    o = o || {};
    var s = chrome(c), g = {};
    if (c.m) {
      g.P = { x: 0, y: 24, w: 180, h: 101 };
      g.under = { x: 8, y: 160, w: 164, h: 205 };
      s += ln(8, 131, 140, 'wf-line-strong', 5) + chips(8, 142, 4, 34);
      g.chips = { x: 8, y: 142 };
      if (o.under !== false) for (var i = 0; i < 6; i++) s += thumb(8 + (i % 2) * 86, 162 + Math.floor(i / 2) * 64, 78, 44);
    } else {
      g.P = { x: 16, y: 44, w: 420, h: 236 };
      g.under = { x: 16, y: 318, w: 420, h: 76 };
      g.side = { x: 452, y: 44, w: 172, h: 350 };
      s += ln(16, 288, 300, 'wf-line-strong', 6) + chips(16, 300, 5, 44);
      g.chips = { x: 16, y: 300 };
      if (o.under !== false) for (var j = 0; j < 4; j++) s += thumb(16 + j * 108, 320, 96, 54);
      if (o.side !== false) for (var k = 0; k < 6; k++) s += thumb(452, 44 + k * 58, 72, 41, { title: false }) + ln(530, 48 + k * 58, 90, 'wf-line', 4) + ln(530, 57 + k * 58, 60, 'wf-line2', 3);
    }
    if (o.player !== false) s += player(g.P, o.playerOpts);
    g.s = s;
    return g;
  }
  function grid(c, o) {
    o = o || {};
    var s = o.noChrome ? '' : chrome(c), tiles = [];
    var cols = o.cols || (c.m ? 2 : 4), x0 = o.x0 != null ? o.x0 : (c.m ? 8 : 16), width = o.width || (c.m ? 164 : 608), gap = c.m ? 8 : 12;
    var w = (width - gap * (cols - 1)) / cols, h = w * 0.56, step = h + (c.m ? 20 : 24), y0 = o.y0 || (c.m ? 46 : 64);
    if (!o.noChips) s += c.m ? chips(8, 30, 4, 40, 1) : chips(x0, 44, 7, 60, 1);
    var rows = Math.ceil((c.H - y0) / step);
    for (var i = 0; i < rows * cols; i++) {
      var x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * step;
      if (o.skipRows && o.skipRows(y, h)) continue;
      tiles.push({ x: x, y: y, w: w, h: h });
      var over = o.tile && o.tile(i, x, y, w, h);
      s += over || thumb(x, y, w, h);
    }
    return { s: s, tiles: tiles, w: w, h: h, step: step };
  }
  function gallery(c, o) {
    o = o || {};
    var s = chrome(c), g = {};
    if (c.m) {
      g.Ph = { x: 0, y: 24, w: 180, h: 210 };
      g.below = 240;
      s += t(172, 232 + 14, '7 / 24', 'wf-muted', 7, 'end') + ln(8, 240, 100, 'wf-line-strong', 5);
      for (var i = 0; i < 4; i++) s += r(8 + i * 42, o.stripY || 320, 36, 26, 'wf-tile', 2);
    } else {
      g.Ph = { x: 150, y: 44, w: 340, h: 230 };
      g.below = 284;
      s += circ(126, 159, 11, 'wf-arrow') + circ(514, 159, 11, 'wf-arrow') + t(490, 40, '7 / 24', 'wf-muted', 8, 'end');
      for (var j = 0; j < 9; j++) s += r(140 + j * 40, o.stripY || 352, 34, 26, j === 3 ? 'wf-tile-on' : 'wf-tile', 2);
    }
    if (!o.noPhoto) s += photo(g.Ph.x, g.Ph.y, g.Ph.w, g.Ph.h);
    g.s = s;
    return g;
  }
  function article(c, o) {
    o = o || {};
    var s = chrome(c), col = c.m ? { x: 10, w: 160 } : { x: 40, w: 380 }, y = c.m ? 34 : 48;
    s += ln(col.x, y, col.w * 0.9, 'wf-line-strong', c.m ? 6 : 8) + ln(col.x, y + (c.m ? 10 : 13), col.w * 0.6, 'wf-line-strong', c.m ? 6 : 8);
    y += c.m ? 24 : 32;
    var gap = o.gap, lh = c.m ? 8 : 10;
    while (y < c.H) {
      if (gap && y >= gap[0] && y < gap[0] + gap[1]) { y = gap[0] + gap[1] + 8; continue; }
      for (var i = 0; i < 4 && y < c.H; i++) {
        if (gap && y + 4 > gap[0] && y < gap[0] + gap[1]) break;
        s += ln(col.x, y, col.w * (i === 3 ? 0.55 : 0.97 - (i % 2) * 0.05), 'wf-line', c.m ? 3.5 : 4); y += lh;
      }
      y += lh * 0.8;
    }
    if (!c.m && o.side !== false) {
      s += ln(452, 48, 110, 'wf-line-strong', 6);
      for (var k = 0; k < 5; k++) s += thumb(452, 64 + k * 64, 64, 40, { title: false }) + ln(524, 68 + k * 64, 96, 'wf-line', 4) + ln(524, 77 + k * 64, 60, 'wf-line2', 3);
    }
    return { s: s, col: col };
  }
  function reelBase(c) {
    var s = chrome(c), R;
    if (c.m) R = { x: 0, y: 24, w: 180, h: 346 };
    else {
      R = { x: 230, y: 40, w: 180, h: 320 };
      for (var i = 0; i < 6; i++) s += ln(24, 52 + i * 22, 120, i === 1 ? 'wf-line-strong' : 'wf-line', 5);
      s += circ(470, 180, 10, 'wf-arrow') + circ(470, 210, 10, 'wf-arrow');
    }
    return { s: s, R: R };
  }
  function railIcons(R) {
    var s = '';
    for (var i = 0; i < 3; i++) s += circ(R.x + R.w - 14, R.y + R.h * 0.5 + i * 24, 7, 'wf-onplayer-c');
    return s;
  }
  function frame(c, body) {
    uid++;
    return '<svg class="wf wf--' + (c.m ? 'm' : 'd') + '" viewBox="0 0 ' + c.W + ' ' + c.H + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><filter id="wfblur' + uid + '"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="wfclip' + uid + '"><rect width="' + c.W + '" height="' + c.H + '" rx="' + (c.m ? 14 : 6) + '"/></clipPath></defs>' +
      '<g clip-path="url(#wfclip' + uid + ')">' + body.replace(/__BLUR__/g, 'url(#wfblur' + uid + ')') + '</g></svg>';
  }

  /* ---- one function per unit ---- */
  var S = {
    preroll: function (c) {
      var g = watch(c, { playerOpts: { cover: true, adProgress: true, progress: 0.4 } }), P = g.P;
      var s = g.s + ad(P.x, P.y, P.w, P.h - 14, { video: true, cta: 'Visit site', label: 'Ad 1 of 2 · 0:12', hl: false, rx: 3 });
      var bw = c.m ? 40 : 66, bh = c.m ? 12 : 18;
      s += r(P.x + P.w - bw - 6, P.y + P.h - bh - 20, bw, bh, 'wf-skip', 3) + t(P.x + P.w - bw / 2 - 6, P.y + P.h - 20 - bh * 0.32, 'Skip ›', 'wf-onplayer', c.m ? 6.5 : 8.5, 'middle', 600);
      return s + hl(P.x, P.y, P.w, P.h, 3);
    },
    pause: function (c) {
      var g = watch(c, { playerOpts: { dim: true, paused: true } }), P = g.P;
      var w = P.w * (c.m ? 0.62 : 0.46), h = P.h * (c.m ? 0.66 : 0.58);
      return g.s + ad(P.x + (P.w - w) / 2, P.y + (P.h - h) / 2 - 4, w, h, { cta: 'Join free', close: true }) + tri(P.x + 11, P.y + P.h - 7, 7, 'wf-onplayer-f');
    },
    endcard: function (c) {
      var g = watch(c, { playerOpts: { dim: true, progress: 1, paused: true } }), P = g.P, s = g.s;
      var w = P.w * 0.36, h = w * 0.6, y = P.y + (P.h - h) / 2 - 6;
      s += t(P.x + P.w * 0.07, y - 5, 'Watch next', 'wf-onplayer', c.m ? 6 : 8, null, 600) + thumb(P.x + P.w * 0.07, y, w, h, { title: false });
      s += ad(P.x + P.w * 0.57, y, w, h, { cta: c.m ? null : 'Watch full', label: 'Ad' });
      return s;
    },
    reel: function (c) {
      var b = reelBase(c), R = b.R, s = b.s;
      s += r(R.x, R.y, R.w, R.h, 'wf-player', c.m ? 0 : 8);
      s += ad(R.x + 6, R.y + 6, R.w - 12, R.h - 34, { video: true, cta: 'Watch now', label: 'Ad · 0:08', rx: 6 });
      s += r(R.x + 10, R.y + R.h - 16, R.w - 20, 2.5, 'wf-track', 1) + r(R.x + 10, R.y + R.h - 16, (R.w - 20) * 0.35, 2.5, 'wf-progress-ad', 1);
      s += t(R.x + R.w / 2, R.y + R.h - 22, 'Swipe for next clip', 'wf-onplayer', 6.5, 'middle');
      return s + railIcons({ x: R.x - 2, y: R.y, w: R.w, h: R.h - 100 });
    },
    slider: function (c) {
      var g = watch(c, { playerOpts: { progress: 0.55 } }), P = g.P;
      var w = P.w * (c.m ? 0.42 : 0.3), h = w * 0.55;
      return g.s + ad(P.x + P.w - w - 8, P.y + P.h - h - 22, w, h, { close: true, lines: 0, label: 'Ad' });
    },
    midroll: function (c) {
      var g = watch(c, { playerOpts: { cover: true, progress: 0.52, adProgress: false } }), P = g.P, s = g.s;
      s += ad(P.x, P.y, P.w, P.h - 14, { video: true, cta: 'Visit site', label: 'Ad between scenes · 0:06', hl: false, rx: 3 });
      var by = P.y + P.h - 8, x0 = P.x + 22, tw = P.w - 34;
      [0.25, 0.52, 0.78].forEach(function (f, i) { s += r(x0 + tw * f - 1.5, by - 2, 3, 7, i === 1 ? 'wf-tick-on' : 'wf-tick', 1); });
      return s + hl(P.x, P.y, P.w, P.h, 3);
    },
    floating: function (c) {
      var a = article(c), s = a.s;
      if (c.m) return s + ad(70, 270, 104, 60, { video: true, close: true, lines: 0 });
      return s + ad(452, 290, 172, 98, { video: true, close: true, cta: 'Trailer' });
    },
    outstream: function (c) {
      var gy = c.m ? 120 : 140, gh = c.m ? 92 : 214;
      var a = article(c, { gap: [gy, gh] });
      return a.s + ad(a.col.x, gy, a.col.w, gh, { video: true, cta: 'Watch trailer', label: 'Ad · trailer' });
    },
    thumbs: function (c) {
      var at = c.m ? [3, 8] : [2, 9];
      return grid(c, { tile: function (i, x, y, w, h) { if (at.indexOf(i) >= 0) return ad(x, y, w, h, { lines: 0, label: 'Ad' }) + ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5); } }).s;
    },
    livetile: function (c) {
      var at = c.m ? 2 : 5;
      return grid(c, { tile: function (i, x, y, w, h) { if (i === at) return hl(x, y, w, h, 3) + liveTile(x, y, w, h); } }).s;
    },
    trailer: function (c) {
      var at = c.m ? 4 : 6;
      return grid(c, { tile: function (i, x, y, w, h) {
        if (i !== at) return;
        return hl(x, y, w, h, 3) + r(x, y, w, h, 'wf-adv', 3) + hump(x + w * 0.5, y + h, w * 0.26, h * 0.42, 'wf-scene') + tri(x + w / 2, y + h * 0.42, h * 0.26, 'wf-onplayer-f') +
          r(x + 4, y + h - 5, w - 8, 2, 'wf-track', 1) + r(x + 4, y + h - 5, (w - 8) * 0.6, 2, 'wf-progress-ad', 1) + chip(x + 4, y + 4, 'Ad · Preview', 'wf-adchip', 5.5) + ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5);
      } }).s;
    },
    reco: function (c) {
      var g = watch(c, { under: false }), s = g.s, U = g.under;
      if (c.m) {
        s += t(U.x, U.y + 6, 'More like this', 'wf-heading', 7.5, null, 600);
        for (var i = 0; i < 4; i++) { var x = U.x + (i % 2) * 86, y = U.y + 14 + Math.floor(i / 2) * 64; s += i === 1 ? ad(x, y, 78, 44, { lines: 0 }) + ln(x, y + 48, 60, 'wf-adline-out', 3.5) : thumb(x, y, 78, 44); }
        return s;
      }
      s += t(U.x, U.y + 6, 'More like this', 'wf-heading', 8, null, 600);
      for (var j = 0; j < 4; j++) { var xx = U.x + j * 108; s += j === 2 ? ad(xx, U.y + 12, 96, 48, { lines: 0 }) + ln(xx, U.y + 64, 80, 'wf-adline-out', 3.5) : thumb(xx, U.y + 12, 96, 48); }
      return s;
    },
    interscroller: function (c) {
      var band = c.m ? [150, 150] : [170, 130];
      var g = grid(c, { skipRows: function (y, h) { return y + h + 14 > band[0] && y < band[0] + band[1]; } });
      return g.s + r(0, band[0], c.W, band[1], 'wf-bg') + ad(0, band[0], c.W, band[1], { video: false, cta: 'Find out more', label: 'Ad · scroll to continue', rx: 0, hl: false }) + hl(3, band[0], c.W - 6, band[1], 0);
    },
    search: function (c) {
      var s = chrome(c);
      if (c.m) s += r(8, 30, 164, 14, 'wf-search-on', 7) + t(16, 40, 'cosplay', 'wf-ink', 7);
      else s = s.replace('class="wf-search"', 'class="wf-search-on"') + t(212, 19.5, 'cosplay', 'wf-ink', 8) + t(16, 52, 'Results for “cosplay”', 'wf-heading', 9, null, 600);
      var g = grid(c, { noChrome: true, noChips: true, y0: c.m ? 54 : 64, tile: function (i, x, y, w, h) {
        if (i < 2 && (i === 0 || !c.m || true)) return ad(x, y, w, h, { lines: 0, label: 'Sponsored' }) + ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5);
      } });
      return s + g.s;
    },
    category: function (c) {
      var s = chrome(c), bh = c.m ? 34 : 48, by = c.m ? 28 : 40;
      s += r(c.m ? 8 : 16, by, c.m ? 164 : 608, bh, 'wf-ad', 6) + hl(c.m ? 8 : 16, by, c.m ? 164 : 608, bh, 6);
      s += t(c.m ? 16 : 30, by + bh / 2 + (c.m ? 3 : 4), c.m ? 'Cosplay' : 'Cosplay', 'wf-ad-title', c.m ? 10 : 15, null, 600);
      s += t(c.m ? 16 : 30, by + bh - 6, 'presented by your brand', 'wf-ad-ink', c.m ? 6 : 7.5) + mark(c.m ? 158 : 600, by + bh / 2, c.m ? 9 : 14) + chip(c.m ? 120 : 520, by + 6, 'Ad', 'wf-adchip', 6);
      return s + grid(c, { noChrome: true, noChips: true, y0: by + bh + 12, tile: function (i, x, y, w, h) { if (i === 0) return ad(x, y, w, h, { lines: 0, hl: false }) + ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5); } }).s;
    },
    pick: function (c) {
      var g = watch(c, { side: false }), s = g.s;
      if (c.m) {
        s = watch(c, { under: false }).s;
        s += pickCard(8, 162, 164, 86) + thumb(8, 260, 78, 44) + thumb(94, 260, 78, 44);
        return s;
      }
      s += pickCard(452, 44, 172, 150);
      for (var k = 0; k < 3; k++) s += thumb(452, 208 + k * 58, 72, 41, { title: false }) + ln(530, 212 + k * 58, 90, 'wf-line', 4) + ln(530, 221 + k * 58, 60, 'wf-line2', 3);
      return s;
    },
    livestrip: function (c) {
      var g = watch(c, { under: false }), s = g.s, U = g.under;
      if (c.m) {
        s += t(U.x, U.y + 6, 'Live now, like this video', 'wf-heading', 7.5, null, 600);
        for (var i = 0; i < 3; i++) s += liveTile(U.x + i * 66, U.y + 14, 60, 76, { title: false });
        s += hl(U.x, U.y + 14, 172, 76, 3);
        for (var k = 0; k < 2; k++) s += thumb(8 + k * 86, 268, 78, 44);
        return s;
      }
      s += t(U.x, U.y + 6, 'Live now, like this video', 'wf-heading', 8, null, 600);
      for (var j = 0; j < 5; j++) s += liveTile(U.x + j * 86, U.y + 12, 78, 56, { title: false });
      return s + hl(U.x, U.y + 12, 422, 56, 3);
    },
    performer: function (c) {
      var g = watch(c, { under: false }), s = g.s, ch = g.chips;
      s += r(ch.x, ch.y, (c.m ? 34 : 44) - 6, 10, 'wf-chip-ad', 5);
      var x = c.m ? 8 : 16, y = c.m ? 160 : 318, w = c.m ? 164 : 260, h = c.m ? 62 : 72;
      s += hl(x, y, w, h, 8) + r(x, y, w, h, 'wf-card', 8) + circ(x + h / 2, y + h / 2, h * 0.32, 'wf-avatar') + circ(x + h / 2, y + h / 2, h * 0.36, 'wf-ring-live');
      s += chip(x + h - 4, y + 8, '● LIVE NOW', 'wf-livechip', 6) + ln(x + h - 4, y + 26, w * 0.4, 'wf-line-strong', 5) + ln(x + h - 4, y + 36, w * 0.3, 'wf-line2', 3.5);
      s += r(x + w - 72, y + h - 22, 64, 14, 'wf-cta', 7) + t(x + w - 40, y + h - 12.5, 'Watch live', 'wf-cta-ink', 7, 'middle', 600) + chip(x + w - 22, y + 6, 'Ad', 'wf-adchip', 6);
      if (c.m) for (var k = 0; k < 2; k++) s += thumb(8 + k * 86, 236, 78, 44);
      else s += thumb(292, 320, 144, 54);
      return s;
    },
    showreminder: function (c) {
      var g = watch(c, { under: false }), s = g.s, ch = g.chips;
      s += r(ch.x, ch.y, (c.m ? 34 : 44) - 6, 10, 'wf-chip-ad', 5);
      var x = c.m ? 8 : 16, y = c.m ? 160 : 318, w = c.m ? 164 : 270, h = c.m ? 66 : 72, q = c.m ? 14 : 17, bw = (w - 22) / 2;
      s += hl(x, y, w, h, 8) + r(x, y, w, h, 'wf-card', 8) + circ(x + 8 + q, y + 8 + q, q, 'wf-avatar');
      s += t(x + 2 * q + 16, y + (c.m ? 16 : 18), 'Next live show', 'wf-muted', c.m ? 6 : 7) + t(x + 2 * q + 16, y + (c.m ? 27 : 31), 'Fri 25 Dec, 21:00', 'wf-ink', c.m ? 7.5 : 9.5, null, 600) + chip(x + w - 22, y + 6, 'Ad', 'wf-adchip', 6);
      s += r(x + 8, y + h - 22, bw, 14, 'wf-cta', 7) + t(x + 8 + bw / 2, y + h - 12.5, 'Add to calendar', 'wf-cta-ink', c.m ? 6 : 7, 'middle', 600);
      s += r(x + 14 + bw, y + h - 22, bw, 14, 'wf-chip', 7) + t(x + 14 + bw * 1.5, y + h - 12.5, 'See their page', 'wf-ink', c.m ? 6 : 7, 'middle', 600);
      if (c.m) for (var k = 0; k < 2; k++) s += thumb(8 + k * 86, 240, 78, 44);
      else s += thumb(302, 320, 134, 54);
      return s;
    },
    nearby: function (c) {
      var at = c.m ? 4 : 5;
      return grid(c, { tile: function (i, x, y, w, h) {
        if (i !== at) return;
        return hl(x, y, w, h + 12, 6) + r(x, y, w, h + 12, 'wf-card', 6) + '<path d="M' + (x + 16) + ' ' + (y + 26) + 'c-6-7-9-11-9-15a9 9 0 0 1 18 0c0 4-3 8-9 15z" class="wf-pin"/>' + circ(x + 16, y + 11, 3, 'wf-card') +
          t(x + 32, y + 14, 'Singles in Berlin', 'wf-ink', c.m ? 6.5 : 8, null, 600) + ln(x + 32, y + 20, w * 0.4, 'wf-line2', 3) + r(x + 8, y + h - 8, w - 16, 14, 'wf-cta', 7) + t(x + w / 2, y + h + 1.5, 'Sign up free', 'wf-cta-ink', 7, 'middle', 600) + chip(x + w - 20, y + 4, 'Ad', 'wf-adchip', 5.5);
      } }).s;
    },
    quality: function (c) {
      /* the site's quality menu under the player (1080p picked, locked), the card over the paused video: watch one ad, or the partner's trial */
      var g = watch(c, { playerOpts: { dim: true, paused: true } }), P = g.P, s = g.s, k = c.m ? 0.82 : 1;
      var qy = P.y + P.h - (c.m ? 14 : 18), qx = P.x + P.w - (c.m ? 92 : 150);
      ['480p', '720p', '1080p', '4K'].forEach(function (q, i) {
        var qw = c.m ? 20 : 32, x = qx + i * (qw + 3);
        s += (i === 2 ? hl(x, qy, qw, c.m ? 9 : 12, 3) : '') + r(x, qy, qw, c.m ? 9 : 12, 'wf-card', 3) + t(x + qw / 2, qy + (c.m ? 6.5 : 8.5), q + (i > 1 ? '*' : ''), 'wf-ink', c.m ? 4.5 : 6.5, 'middle', i === 2 ? 600 : 400);
      });
      var w = P.w * (c.m ? 0.82 : 0.5), h = c.m ? P.h * 0.74 : 96, x = P.x + (P.w - w) / 2, y = P.y + (P.h - h) / 2 - (c.m ? 6 : 8);
      s += hl(x, y, w, h, 8) + r(x, y, w, h, 'wf-card-float', 8) + x_(x + w - 9, y + 9, 2.5, 'wf-x-dark');
      s += t(x + w / 2, y + 14 * k, 'Watch in 1080p for free', 'wf-heading', c.m ? 6.5 : 9, 'middle', 600);
      s += ln(x + w * 0.2, y + 20 * k, w * 0.6, 'wf-line2', 3);
      s += r(x + 10, y + 28 * k, w - 20, c.m ? 11 : 15, 'wf-cta', 6) + t(x + w / 2, y + 28 * k + (c.m ? 7.5 : 10.5), 'Watch a short ad', 'wf-cta-ink', c.m ? 5.5 : 7.5, 'middle', 600);
      var oy = y + (c.m ? 44 : 50);
      s += r(x + 10, oy, w - 20, c.m ? 15 : 22, 'wf-card', 4) + r(x + 14, oy + 3, c.m ? 9 : 15, c.m ? 9 : 15, 'wf-adbg', 3) + t(x + (c.m ? 27 : 34), oy + (c.m ? 6 : 8), 'Ad · Partner', 'wf-adlabel', c.m ? 4.5 : 6, null, 600) + ln(x + (c.m ? 27 : 34), oy + (c.m ? 9 : 12), w * 0.45, 'wf-line-strong', 3);
      s += t(x + w / 2, y + h - 5, 'Not now', 'wf-ink', c.m ? 4.5 : 6, 'middle');
      return s;
    },
    notice: function (c) {
      var s = grid(c).s, w = c.m ? 160 : 230, h = c.m ? 44 : 52, x = c.m ? 10 : 386, y = c.m ? 30 : 42;
      s += hl(x, y, w, h, 10) + r(x, y, w, h, 'wf-card-float', 10) + circ(x + h / 2, y + h / 2, h * 0.3, 'wf-adbg') + mark(x + h / 2, y + h / 2 + 1, h * 0.18);
      s += t(x + h, y + 14, 'Ad · Brand name', 'wf-adlabel', 6.5, null, 600) + ln(x + h, y + 21, w * 0.5, 'wf-line-strong', 4.5) + ln(x + h, y + 30, w * 0.35, 'wf-line2', 3.5) + x_(x + w - 10, y + 10, 2.5, 'wf-x-dark');
      return s;
    },
    exit: function (c) {
      var s = grid(c).s + r(0, 0, c.W, c.H, 'wf-scrim');
      var w = c.m ? 160 : 360, h = c.m ? 230 : 210, x = (c.W - w) / 2, y = c.m ? 70 : 90;
      s += r(x, y, w, h, 'wf-card-float', 12) + t(x + 14, y + 22, 'Before you go', 'wf-heading', c.m ? 9 : 11, null, 600) + x_(x + w - 14, y + 14, 3, 'wf-x-dark');
      if (c.m) {
        s += thumb(x + 10, y + 34, 66, 38) + thumb(x + 84, y + 34, 66, 38) + thumb(x + 10, y + 92, 66, 38) + ad(x + 84, y + 92, 66, 38, { lines: 0 }) + ln(x + 84, y + 134, 50, 'wf-adline-out', 3.5);
        s += r(x + 10, y + h - 30, w - 20, 16, 'wf-cta', 8) + t(x + w / 2, y + h - 19, 'Keep watching', 'wf-cta-ink', 7, 'middle', 600);
      } else {
        for (var i = 0; i < 3; i++) s += thumb(x + 14 + i * 84, y + 36, 76, 43);
        s += ad(x + 266, y + 36, 80, 120, { cta: 'Join', lines: 1 });
        s += r(x + 14, y + h - 34, 244, 18, 'wf-cta', 9) + t(x + 136, y + h - 22, 'Keep watching', 'wf-cta-ink', 8, 'middle', 600);
      }
      return s;
    },
    display: function (c) {
      if (c.m) {
        var g = watch(c, { under: false }), s = g.s;
        s += ad(15, 162, 150, 125, { cta: 'Join free' }) + thumb(8, 300, 78, 44) + thumb(94, 300, 78, 44);
        return s;
      }
      var d = watch(c, { side: false, under: false }), ss = d.s;
      ss += ad(452, 44, 172, 143, { cta: 'Join free', label: 'Ad · 300x250' }) + ad(452, 204, 172, 190, { label: 'Ad · 300x600', cta: 'Watch' });
      ss += ad(16, 322, 420, 56, { label: 'Ad · 728x90', lines: 1 });
      return ss;
    },
    footer: function (c) {
      if (c.m) {
        var g = watch(c, { under: false }), s = g.s;
        return s + ad(15, 162, 150, 125, { cta: 'Join free', label: 'Ad 1 of 3' }) + r(84, 294, 4, 4, 'wf-dot-on', 2) + r(91, 294, 4, 4, 'wf-dot', 2) + r(98, 294, 4, 4, 'wf-dot', 2) + thumb(8, 306, 78, 44) + thumb(94, 306, 78, 44);
      }
      var d = watch(c, { under: false }), ss = d.s;
      for (var i = 0; i < 3; i++) ss += ad(40 + i * 128, 318, 116, 76, { lines: 1, hl: false, label: 'Ad' });
      return ss + hl(40, 318, 372, 76, 4);
    },
    sticky: function (c) {
      var s = grid(c).s;
      if (c.m) return s + r(0, 318, 180, 52, 'wf-bar') + ad(10, 326, 160, 30, { lines: 0, close: true, label: 'Ad' });
      return s + r(0, 342, 640, 58, 'wf-bar') + ad(84, 350, 472, 42, { lines: 1, close: true, label: 'Ad' });
    },
    topsticky: function (c) {
      var s = grid(c, { y0: c.m ? 84 : 112 }).s;
      if (c.m) return s + r(0, 24, 180, 36, 'wf-bar') + ad(10, 28, 160, 26, { lines: 0, close: true });
      return s + r(0, 32, 640, 66, 'wf-bar') + ad(84, 40, 472, 50, { lines: 1, close: true });
    },
    rail: function (c) {
      if (c.m) return '';
      return grid(c, { cols: 3, width: 470 }).s + ad(500, 44, 124, 340, { cta: 'Join free', label: 'Ad · 160x600' });
    },
    corner: function (c) {
      var s = grid(c).s;
      if (c.m) return s + ad(84, 290, 90, 66, { close: true, lines: 0 });
      return s + ad(478, 286, 150, 104, { close: true, cta: 'Live now' });
    },
    interstitial: function (c) {
      var s = grid(c).s + r(0, 0, c.W, c.H, 'wf-scrim');
      if (c.m) return s + ad(10, 40, 160, 300, { cta: 'Continue', close: true, label: 'Ad' }) + t(90, 356, 'Continue to site ›', 'wf-onscrim', 7, 'middle');
      return s + ad(150, 40, 340, 310, { cta: 'Visit site', close: true, label: 'Ad' }) + t(320, 372, 'Continue to site ›', 'wf-onscrim', 9, 'middle');
    },
    underimage: function (c) {
      var g = gallery(c, { stripY: c.m ? 330 : 362 }), Ph = g.Ph;
      if (c.m) return g.s + ad(0, 254, 180, 60, { lines: 1, label: 'Ad' });
      return g.s + ad(Ph.x, 284, Ph.w, 62, { lines: 1, label: 'Ad' });
    },
    inimage: function (c) {
      var g = gallery(c), Ph = g.Ph, h = Ph.h * 0.2;
      return g.s + ad(Ph.x + 6, Ph.y + Ph.h - h - 6, Ph.w - 12, h, { lines: 0, close: true, label: 'Ad' });
    },
    gallerybreak: function (c) {
      var g = gallery(c, { noPhoto: true }), Ph = g.Ph;
      return g.s + ad(Ph.x, Ph.y, Ph.w, Ph.h, { cta: 'Visit site', label: 'Ad · swipe to continue' });
    },
    skin: function (c) {
      if (c.m) return '';
      var s = chrome(c) + r(0, 32, 640, 368, 'wf-ad', 0) + mark(60, 200, 26) + mark(580, 200, 26) + r(18, 250, 84, 16, 'wf-cta', 8) + t(60, 261, 'Live now', 'wf-cta-ink', 8, 'middle', 600);
      s += r(120, 32, 400, 368, 'wf-bg') + chip(8, 38, 'Ad · skin', 'wf-adchip', 7);
      s += grid(c, { noChrome: true, cols: 3, x0: 132, width: 376 }).s;
      return s + hl(3, 35, 112, 362, 0) + hl(525, 35, 112, 362, 0);
    },
    ask: function (c) {
      var g = watch(c, c.m ? { under: false } : { side: false }), s = g.s;
      var x = c.m ? 8 : 452, y = c.m ? 160 : 44, w = c.m ? 164 : 172, h = c.m ? 190 : 340;
      s += r(x, y, w, h, 'wf-card', 10) + t(x + 10, y + 16, '✦ Ask this site', 'wf-heading', c.m ? 7.5 : 8.5, null, 600);
      s += r(x + w - w * 0.8 - 8, y + 26, w * 0.8, 18, 'wf-bubble-me', 9) + t(x + w - w * 0.8, y + 38, 'More videos like this?', 'wf-ink', 6.5);
      s += ln(x + 10, y + 54, w * 0.8, 'wf-line', 4) + ln(x + 10, y + 63, w * 0.7, 'wf-line', 4);
      for (var i = 0; i < 2; i++) s += thumb(x + 10 + i * (w - 20) / 2, y + 76, (w - 26) / 2, (w - 26) / 2 * 0.56, { title: false });
      var ay = y + 76 + (w - 26) / 2 * 0.56 + 10, ah = c.m ? 52 : 70;
      s += ad(x + 10, ay, w - 20, ah, { label: 'Sponsored answer', cta: 'Try it' });
      s += r(x + 10, y + h - 26, w - 20, 16, 'wf-search', 8) + t(x + 18, y + h - 15, 'Ask a question…', 'wf-muted', 6.5);
      return s;
    },
    aicompanion: function (c) {
      var s = grid(c).s, w = c.m ? 168 : 220, h = c.m ? 180 : 230, x = c.m ? 6 : 404, y = c.m ? 186 : 158;
      if (c.m) s += r(0, 0, c.W, c.H, 'wf-scrim');
      s += hl(x, y, w, h, 12) + r(x, y, w, h, 'wf-card-float', 12) + r(x, y, w, 30, 'wf-ad', 12) + r(x, y + 18, w, 12, 'wf-ad');
      s += circ(x + 16, y + 15, 9, 'wf-avatar') + t(x + 30, y + 13, 'AI character', 'wf-ad-title', 8, null, 600) + t(x + 30, y + 23, 'Ad · Brand name', 'wf-ad-ink', 6) + x_(x + w - 12, y + 15, 2.5);
      s += r(x + 10, y + 40, w * 0.62, 26, 'wf-bubble-ai', 8) + ln(x + 16, y + 47, w * 0.5, 'wf-adline', 3.5) + ln(x + 16, y + 55, w * 0.35, 'wf-adline2', 3);
      s += r(x + w - w * 0.5 - 10, y + 74, w * 0.5, 18, 'wf-bubble-me', 8) + ln(x + w - w * 0.5 - 4, y + 81, w * 0.36, 'wf-line', 3.5);
      s += r(x + 10, y + 100, w * 0.55, 18, 'wf-bubble-ai', 8) + ln(x + 16, y + 107, w * 0.4, 'wf-adline', 3.5);
      s += t(x + w / 2, y + h - 38, '2 of 3 free messages', 'wf-muted', 6.5, 'middle');
      s += r(x + 10, y + h - 26, w - 20, 16, 'wf-cta', 8) + t(x + w / 2, y + h - 15, 'Continue on the site', 'wf-cta-ink', 7, 'middle', 600);
      return s;
    },
    stories: function (c) {
      if (c.m) {
        var s = chrome(c) + r(0, 24, 180, 346, 'wf-player');
        for (var i = 0; i < 5; i++) s += r(8 + i * 33.6, 30, 30, 2.5, i < 2 ? 'wf-seg-on' : (i === 2 ? 'wf-progress-ad' : 'wf-seg'), 1);
        s += circ(18, 46, 8, 'wf-avatar') + ln(30, 43, 50, 'wf-onplayer-l', 4);
        return s + ad(8, 62, 164, 270, { video: true, cta: 'Learn more', label: 'Ad · 0:06' });
      }
      var ss = chrome(c);
      for (var j = 0; j < 9; j++) {
        var cx = 44 + j * 66;
        ss += circ(cx, 70, 24, j === 0 ? 'wf-ring-ad' : 'wf-ring') + circ(cx, 70, 20, 'wf-avatar') + ln(cx - 18, 100, 36, j === 0 ? 'wf-adline-out' : 'wf-line', 3.5);
      }
      ss += chip(52, 46, 'Ad', 'wf-adchip', 6) + hl(17, 43, 54, 66, 27);
      return ss + grid(c, { noChrome: true, noChips: true, y0: 120 }).s;
    },
    rewarded: function (c) {
      var g = watch(c, { playerOpts: { dim: true, paused: true } }), P = g.P, s = g.s;
      var w = P.w * (c.m ? 0.9 : 0.6), h = P.h * (c.m ? 0.86 : 0.62), x = P.x + (P.w - w) / 2, y = P.y + (P.h - h) / 2 - 4;
      s += hl(x, y, w, h, 10) + r(x, y, w, h, 'wf-card-float', 10);
      s += t(x + w / 2, y + h * 0.26, c.m ? 'Watch 1 ad, get HD' : 'Watch one short ad, get HD for 30 min', 'wf-heading', c.m ? 7.5 : 10, 'middle', 600);
      var bw = w * 0.38, bh = c.m ? 14 : 20, by = y + h * 0.48;
      s += r(x + w / 2 - bw - 4, by, bw, bh, 'wf-cta', bh / 2) + t(x + w / 2 - bw / 2 - 4, by + bh * 0.67, 'Watch ad', 'wf-cta-ink', c.m ? 6.5 : 8.5, 'middle', 600);
      s += r(x + w / 2 + 4, by, bw, bh, 'wf-btn-ghost', bh / 2) + t(x + w / 2 + bw / 2 + 4, by + bh * 0.67, 'No thanks', 'wf-ink', c.m ? 6.5 : 8.5, 'middle');
      return s + chip(x + 6, y + 6, 'Ad offer', 'wf-adchip', 6);
    },
    discreet: function (c) {
      var g = grid(c, { tile: function (i, x, y, w, h) {
        if (i !== (c.m ? 3 : 2) && i !== (c.m ? 6 : 9)) return;
        return hl(x, y, w, h, 4) + '<g filter="__BLUR__">' + ad(x, y, w, h, { lines: 1, label: false, hl: false }) + '</g>' + r(x, y, w, h, 'wf-veil', 4) +
          t(x + w / 2, y + h / 2 - 1, '◉ Tap to show', 'wf-onplayer', c.m ? 6.5 : 8, 'middle', 600) + t(x + w / 2, y + h / 2 + 10, 'Ad · Brand name', 'wf-onplayer', c.m ? 5.5 : 6.5, 'middle') + ln(x, y + h + 4, w * 0.8, 'wf-adline-out', 3.5);
      } });
      var s = g.s;
      s += c.m ? r(112, 28, 60, 14, 'wf-chip-on', 7) + t(142, 37.5, 'Discreet: on', 'wf-chip-ink', 6, 'middle', 600) : r(532, 40, 92, 16, 'wf-chip-on', 8) + t(578, 51, 'Discreet mode: on', 'wf-chip-ink', 7, 'middle', 600);
      return s;
    },
    dco: function (c) {
      var g = watch(c, c.m ? { under: false } : { side: false }), s = g.s;
      var x = c.m ? 8 : 452, y = c.m ? 162 : 44, w = c.m ? 164 : 172;
      s += ad(x, y, w, c.m ? 110 : 150, { cta: 'Join tonight', label: 'Ad' }) + '<path d="M' + (x + w - 20) + ' ' + (y + 10) + 'a8 8 0 1 0 8 10a6 6 0 1 1 -8 -10z" class="wf-moon"/>';
      var ty = y + (c.m ? 118 : 160);
      s += t(x, ty + 8, 'This view:', 'wf-muted', 7) + chip(x, ty + 12, 'DE', 'wf-chip-ad', 6.5) + chip(x + 24, ty + 12, '23:40', 'wf-chip-ad', 6.5) + chip(x + 60, ty + 12, 'Cosplay', 'wf-chip-ad', 6.5);
      if (!c.m) {
        s += t(x, ty + 46, 'Other variants', 'wf-muted', 7);
        for (var i = 0; i < 3; i++) s += r(x + i * 58, ty + 52, 52, 40, 'wf-ad-faded', 4) + mark(x + 26 + i * 58, ty + 70, 8);
      }
      return s;
    },
    shopscene: function (c) {
      var g = watch(c, { under: false }), s = g.s, U = g.under;
      var n = c.m ? 2 : 4, w = c.m ? 78 : 96, h = c.m ? 92 : 70, gap = c.m ? 8 : 12;
      s += t(U.x, U.y + 6, 'Shop the scene', 'wf-heading', c.m ? 7.5 : 8, null, 600) + chip(U.x + (c.m ? 62 : 70), U.y - 2, 'Ad · Shop name', 'wf-adchip', 5.5);
      for (var i = 0; i < n; i++) s += product(U.x + i * (w + gap), U.y + 12, w, h);
      return s + hl(U.x, U.y + 12, n * w + (n - 1) * gap, h, 6);
    },
    carousel: function (c) {
      var gy = c.m ? 120 : 150, gh = c.m ? 112 : 120, a = article(c, { gap: [gy, gh] }), s = a.s, col = a.col;
      var n = c.m ? 2 : 4, w = (col.w - 12 * (n - 1) - (c.m ? 12 : 0)) / n;
      s += chip(col.x, gy, 'Ad · Shop name', 'wf-adchip', 6);
      for (var i = 0; i < n; i++) s += product(col.x + i * (w + 12), gy + 16, w, gh - 20);
      if (c.m) s += r(col.x + 2 * (w + 12) - 4, gy + 16, 20, gh - 20, 'wf-card', 6);
      s += circ(col.x + col.w - 4, gy + gh / 2 + 8, 8, 'wf-arrow');
      return s + hl(col.x, gy, col.w, gh, 6);
    },
    chapter: function (c) {
      var top = c.m ? 128 : 150, h = c.m ? 66 : 62, g = article(c, { gap: [top, h + (c.m ? 52 : 58)] }), s = g.s, x = g.col.x, w = g.col.w, p = c.m ? 26 : 38, y = top + (c.m ? 24 : 24);
      s += t(x, top + 6, 'Advertisement', 'wf-muted', c.m ? 5.5 : 6.5) + t(x, top + (c.m ? 17 : 18), 'Chapter 4 is brought to you by Brand', 'wf-ink', c.m ? 7.5 : 9.5, null, 600);
      s += hl(x, y, w, p + 12, 8) + r(x, y, w, p + 12, 'wf-card', 8) + photo(x + 6, y + 6, p, p);
      s += t(x + p + 14, y + (c.m ? 17 : 22), 'Hear this story', 'wf-adlabel', c.m ? 7 : 9, null, 600) + ln(x + p + 14, y + (c.m ? 23 : 30), c.m ? 48 : 130, 'wf-line2', 3.5);
      s += r(x + w - (c.m ? 46 : 72), y + p / 2 - 2, c.m ? 40 : 62, 16, 'wf-cta', 8) + t(x + w - (c.m ? 26 : 41), y + p / 2 + 8.5, 'Listen', 'wf-cta-ink', 7, 'middle', 600);
      s += t(x, y + p + (c.m ? 32 : 36), 'Chapter 4', 'wf-heading', c.m ? 9 : 12, null, 600);
      return s;
    },
    toysync: function (c) {
      var g = watch(c, { under: false }), s = g.s;
      var x = c.m ? 8 : 16, y = c.m ? 160 : 318, w = c.m ? 164 : 420, h = c.m ? 40 : 30;
      s += hl(x, y, w, h, 8) + r(x, y, w, h, 'wf-card', 8) + '<path d="M' + (x + 10) + ' ' + (y + h / 2) + 'q4 -8 8 0t8 0t8 0" class="wf-wave"/>';
      s += t(x + 40, y + (c.m ? 15 : 13), 'This video works with', 'wf-ink', c.m ? 6.5 : 8) + t(x + 40, y + (c.m ? 26 : 24), 'Brand name toys', 'wf-adlabel', c.m ? 7 : 8, null, 600);
      s += r(x + w - (c.m ? 52 : 74), y + h / 2 - 7, c.m ? 44 : 66, 14, 'wf-cta', 7) + t(x + w - (c.m ? 30 : 41), y + h / 2 + 2.5, c.m ? 'Shop' : 'See the toy', 'wf-cta-ink', 7, 'middle', 600) + chip(x + w - (c.m ? 74 : 98), y + h / 2 - 6, 'Ad', 'wf-adchip', 6);
      if (c.m) for (var k = 0; k < 4; k++) s += thumb(8 + (k % 2) * 86, 214 + Math.floor(k / 2) * 64, 78, 44);
      else s += thumb(16, 358, 96, 30, { title: false }) + thumb(124, 358, 96, 30, { title: false }) + thumb(232, 358, 96, 30, { title: false }) + thumb(340, 358, 96, 30, { title: false });
      return s;
    },
    pass: function (c) {
      var g = watch(c, { under: false }), s = g.s;
      var x = c.m ? 8 : 16, y = c.m ? 160 : 318, w = c.m ? 164 : 420, h = c.m ? 70 : 54;
      s += hl(x, y, w, h, 10) + r(x, y, w, h, 'wf-site-offer', 10);
      s += t(x + 12, y + 18, 'Go ad-free', 'wf-heading', c.m ? 9 : 11, null, 600) + t(x + 12, y + 30, 'The site\'s own pass', 'wf-muted', c.m ? 6.5 : 7.5);
      var opts = ['1 day', '1 week', '1 month'];
      for (var i = 0; i < 3; i++) {
        var bx = c.m ? x + 12 + i * 50 : x + 170 + i * 80, by = c.m ? y + 40 : y + 16;
        s += r(bx, by, c.m ? 44 : 70, c.m ? 20 : 24, i === 1 ? 'wf-pass-on' : 'wf-pass', 6) + t(bx + (c.m ? 22 : 35), by + (c.m ? 13 : 15.5), opts[i], i === 1 ? 'wf-pass-on-ink' : 'wf-ink', c.m ? 6.5 : 8, 'middle', 600);
      }
      if (c.m) for (var k = 0; k < 2; k++) s += thumb(8 + k * 86, 242, 78, 44);
      else s += thumb(16, 380, 96, 20, { title: false });
      return s;
    }
  };
  function pickCard(x, y, w, h) {
    var s = hl(x, y, w, h, 8) + r(x, y, w, h, 'wf-card', 8);
    var lw = Math.min(h - 16, w * 0.42);
    s += liveTile(x + 8, y + 8, lw, h - 16, { title: false });
    var tx = x + lw + 16, tw = w - lw - 24;
    s += chip(tx, y + 10, 'Pick · Cam', 'wf-chip-ad', 6) + ln(tx, y + 30, tw, 'wf-line-strong', 5) + ln(tx, y + 40, tw * 0.7, 'wf-line2', 3.5);
    if (h > 100) s += ln(tx, y + 50, tw * 0.8, 'wf-line2', 3.5);
    s += r(tx, y + h - 26, Math.min(tw, 70), 16, 'wf-cta', 8) + t(tx + Math.min(tw, 70) / 2, y + h - 15, 'Join free', 'wf-cta-ink', 7, 'middle', 600);
    return s;
  }
  function product(x, y, w, h) {
    var ih = h * 0.62;
    return r(x, y, w, h, 'wf-card', 6) + r(x + 4, y + 4, w - 8, ih - 4, 'wf-product-bg', 4) +
      r(x + w / 2 - ih * 0.14, y + ih * 0.18, ih * 0.28, ih * 0.6, 'wf-product', ih * 0.14) +
      ln(x + 6, y + ih + 6, w * 0.7, 'wf-line', 3.5) + t(x + 6, y + h - 6, '€29', 'wf-price', 7, null, 600);
  }

  window.PLUMMY_SCENE = function (name, dev) {
    var c = dev === 'm' ? { m: true, W: 180, H: 370 } : { m: false, W: 640, H: 400 };
    var fn = S[name]; if (!fn) return '';
    var body = fn(c);
    return body ? frame(c, body) : '';
  };
  window.PLUMMY_SCENES = Object.keys(S);
})();

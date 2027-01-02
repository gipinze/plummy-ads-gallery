/* The night look: finished-looking pictures (dark page, neon, velvet, silk; invented brands) for every format, in place of the wireframes of
   scenes.js. No people are drawn. Each ad has a picture slot (pictures.js): with a file there, it replaces the drawn art.
   Always dark, in both themes. A format without a night picture keeps its wireframe. */
(function () {
  'use strict';
  var uid = 0, P = '';
  var PIC = window.PLUMMY_PICTURES || {};
  function g(id) { return 'url(#' + P + id + ')'; }
  function r(x, y, w, h, fill, rx, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function c_(x, y, q, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  function p(d, fill, more) { return '<path d="' + d + '" fill="' + fill + '" ' + (more || '') + '/>'; }
  /* the family is set inline: the .wf text rule of style.css would win over an attribute */
  function t(x, y, s, size, fill, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" style="font-family:' + (o.d ? 'Fredoka' : 'Inter') + ',Arial,sans-serif"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + ' font-weight="' + (o.w || 400) + '" ' + (o.more || '') + '>' + s + '</text>';
  }
  var PINK = '#ff3d8b', CORAL = '#ff8a7a', CREAM = '#ffe9f1', MUTE = '#c9a3bd', CARD = '#1f0d1f', LINE = '#4a2145';

  function defs() {
    function lin(id, stops, v, more) { return '<linearGradient id="' + P + id + '" ' + (v || 'x1="0" y1="0" x2="0" y2="1"') + ' ' + (more || '') + '>' + st(stops) + '</linearGradient>'; }
    function rad(id, stops, more) { return '<radialGradient id="' + P + id + '" ' + (more || '') + '>' + st(stops) + '</radialGradient>'; }
    function st(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join(''); }
    return '<defs>' +
      lin('page', [[0, '#1b0a1a'], [1, '#0e050e']]) +
      lin('scrim', [[0, '#1a0518', 0.88], [0.42, '#1a0518', 0.7], [0.72, '#1a0518', 0]], 'x1="0" y1="0" x2="1" y2="0"') +
      lin('up2', [[0, '#1a0518', 0], [0.36, '#1a0518', 0.08], [0.56, '#1a0518', 0.72], [0.7, '#1a0518', 1]]) + lin('up3', [[0, '#1a0518', 0], [0.5, '#1a0518', 0.05], [0.74, '#1a0518', 0.78], [1, '#1a0518', 0.96]]) + lin('left', [[0, '#2a0b28'], [1, '#2a0b28', 0]], 'x1="0" y1="0" x2="1" y2="0"') + lin('up', [[0, '#1a0518', 0], [0.38, '#1a0518', 0.12], [0.68, '#1a0518', 0.82], [1, '#1a0518', 0.96]]) +
      lin('cta', [[0, '#ff5c9d'], [1, '#ff8a7a']], 'x1="0" y1="0" x2="1" y2="0"') +
      lin('room', [[0, '#3a0f3c'], [0.6, '#1d0720'], [1, '#0f0410']]) +
      lin('gap', [[0, '#ffd9e8'], [0.5, '#ff6fa8'], [1, '#ff3d8b']]) +
      lin('spill', [[0, '#ff5c9d', 0.75], [1, '#ff5c9d', 0]]) +
      lin('leaf', [[0, '#2b0d2f'], [1, '#4d1a4e']], 'x1="0" y1="0" x2="1" y2="0"') +
      lin('fold', [[0, '#3a0620'], [0.35, '#a3164f'], [0.55, '#d9316f'], [0.75, '#8a1244'], [1, '#3a0620']], 'x1="0" y1="0" x2="13" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat"') +
      lin('shade', [[0, '#12040f', 0.75], [0.45, '#12040f', 0.05], [1, '#12040f', 0.85]]) +
      lin('silk', [[0, '#5a1650'], [0.5, '#c23a86'], [1, '#4a1046']], 'x1="0" y1="0" x2="1" y2="1"') +
      lin('silk2', [[0, '#ff8fb8', 0.55], [1, '#7a2268', 0]]) +
      lin('silk3', [[0, '#2a0826', 0.8], [1, '#2a0826', 0]]) +
      rad('plum', [[0, '#e56ac0'], [0.35, '#a02d8c'], [0.8, '#4b1148'], [1, '#2a0829']], 'cx=".34" cy=".3" r=".8"') +
      rad('drop', [[0, '#fff', 0.95], [0.5, '#ffd0e4', 0.45], [1, '#fff', 0.7]], 'cx=".3" cy=".3" r=".8"') +
      rad('glow', [[0, '#ff3d8b', 0.75], [1, '#ff3d8b', 0]]) +
      rad('warm', [[0, '#ffc27a', 0.85], [1, '#ffc27a', 0]]) +
      rad('violet', [[0, '#8f3bff', 0.55], [1, '#8f3bff', 0]]) +
      rad('glass', [[0, '#5b2560'], [1, '#1a0a20']], 'cx=".4" cy=".3" r=".9"') +
      lin('n0', [[0, '#4a1440'], [1, '#170818']], 'x1="0" y1="0" x2="1" y2="1"') + lin('n1', [[0, '#2a1450'], [1, '#120816']], 'x1="1" y1="0" x2="0" y2="1"') +
      lin('n2', [[0, '#5a1f2c'], [1, '#180810']], 'x1="0" y1="1" x2="1" y2="0"') + lin('n3', [[0, '#1b2146'], [1, '#150a1c']], 'x1="0" y1="0" x2="1" y2="1"') +
      '<filter id="' + P + 'neon" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="' + P + 'soft"><feGaussianBlur stdDeviation="6"/></filter></defs>';
  }
  function neon(s) { return '<g filter="' + g('neon') + '">' + s + '</g>'; }

  /* ---- drawn art, 160 x 90 or 100 x 100 ---- */
  function silk(w, h) {
    return r(0, 0, w, h, g('silk')) +
      p('M0 ' + h * 0.2 + 'C' + w * 0.3 + ' ' + h * 0.55 + ' ' + w * 0.5 + ' ' + -h * 0.1 + ' ' + w + ' ' + h * 0.3 + 'V' + h * 0.62 + 'C' + w * 0.6 + ' ' + h * 0.25 + ' ' + w * 0.35 + ' ' + h * 0.85 + ' 0 ' + h * 0.5 + 'Z', g('silk2')) +
      p('M0 ' + h * 0.55 + 'C' + w * 0.35 + ' ' + h * 0.9 + ' ' + w * 0.6 + ' ' + h * 0.35 + ' ' + w + ' ' + h * 0.68 + 'V' + h + 'H0Z', g('silk3')) +
      p('M0 ' + h * 0.78 + 'C' + w * 0.3 + ' ' + h * 1.05 + ' ' + w * 0.65 + ' ' + h * 0.55 + ' ' + w + ' ' + h * 0.86 + 'V' + h + 'H0Z', g('silk2'), 'opacity=".6"');
  }
  var ART = {
    /* a door ajar, pink light on the floor */
    door: function (W, H, narrow) {
      return r(0, 0, 160, 90, g('room')) + '<ellipse cx="88" cy="46" rx="62" ry="50" fill="' + g('glow') + '"/>' +
        p('M80 72L98 72L138 90L58 90Z', g('spill')) + r(80, 12, 18, 60, g('gap')) + p('M80 12L56 6V80L80 72Z', g('leaf')) + c_(75, 44, 1.6, '#ffc27a') +
        r(52, 71.5, 28, 0.8, '#ff5c9d', 0, 'opacity=".35"') + r(98, 71.5, 62, 0.8, '#ff5c9d', 0, 'opacity=".25"') + r(98.5, 10, 1.4, 62, '#5d2058') +
        (narrow ? '' : neon(p('M114 30c-3-5-10-3-10 2.5 0 5 6 8 10 11.5 4-3.5 10-6.5 10-11.5 0-5.5-7-7.5-10-2.5z', 'none', 'stroke="#ff8fb8" stroke-width="1.6"')));
    },
    /* velvet curtain and a neon sign */
    curtain: function (W, H) {
      var x = W / 2, y = H > W ? H * 0.38 : H * 0.5;
      return r(0, 0, W, H, g('fold')) + r(0, 0, W, H, g('shade')) + '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="60" ry="40" fill="' + g('glow') + '" opacity=".8"/>' +
        neon(r(x - 36, y - 17, 72, 34, '#1a0614', 17, 'fill-opacity=".55" stroke="#ff8fb8" stroke-width="1.8"') + t(x, y + 7.5, 'LIVE', 20, '#fff', { d: 1, a: 'middle', w: 600, more: 'letter-spacing="3" ' }));
    },
    /* a plum with drops, on silk */
    plum: function () {
      return silk(160, 90) + '<ellipse cx="112" cy="78" rx="38" ry="7" fill="#1a0518" opacity=".6"/>' + c_(112, 46, 33, g('plum')) +
        p('M112 14c-5 18-6 44 1 64', 'none', 'stroke="#2a0829" stroke-width="1.4" opacity=".55"') + p('M111 15c1-6 4-9 8-11', 'none', 'stroke="#5a3a1c" stroke-width="2.2" stroke-linecap="round"') + p('M118 5c8-5 16-2 19 3-7 3-14 3-19-3z', '#9bdb4d') +
        p('M88 34c3-9 9-13 16-14', 'none', 'stroke="#ffd6e8" stroke-width="3" stroke-linecap="round" opacity=".7"') +
        c_(96, 56, 3.6, g('drop')) + c_(105, 64, 2.2, g('drop')) + c_(126, 38, 2.8, g('drop')) + c_(131, 52, 1.8, g('drop')) + c_(100, 44, 1.5, g('drop')) +
        p('M122 62c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z', g('drop'));
    },
    /* a dressing-room mirror */
    mirror: function () {
      var s = r(0, 0, 100, 100, g('room')) + c_(50, 50, 50, g('warm'), 'opacity=".45"') + c_(50, 50, 34, '#2b0f2c') + c_(50, 50, 30, g('glass'));
      for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, x = (50 + 38 * Math.cos(a)).toFixed(1), y = (50 + 38 * Math.sin(a)).toFixed(1); s += c_(x, y, 8, g('warm')) + c_(x, y, 3.2, '#fff3dc'); }
      return s + p('M30 40L46 24M34 48L58 24', 'none', 'stroke="#fff" stroke-width="1.6" opacity=".18"') +
        neon(p('M50 34l4.9 10.2 11.1 1.5-8.1 7.8 2 11.1L50 59.2l-9.9 5.4 2-11.1-8.1-7.8 11.1-1.5z', 'none', 'stroke="#ff8fb8" stroke-width="2" stroke-linejoin="round"'));
    },
    /* a moon over the city: tonight */
    moon: function () {
      var s = r(0, 0, 100, 100, g('n1')) + c_(50, 40, 44, g('violet')) + neon(p('M58 16a24 24 0 1 0 14 38A20 20 0 0 1 58 16z', '#ffd6e8'));
      [[0, 74, 14], [14, 66, 12], [26, 78, 10], [36, 70, 16], [52, 80, 12], [64, 64, 13], [77, 74, 11], [88, 69, 12]].forEach(function (b, i) { s += r(b[0], b[1], b[2] + 0.3, 40, '#16061a'); for (var k = 0; k < 3; k++) if ((i + k) % 3) s += r(b[0] + 3 + (k % 2) * 4, b[1] + 5 + k * 6, 2, 2.5, k % 2 ? '#ffc27a' : '#ff5c9d', 0, 'opacity=".85"'); });
      return s + c_(80, 18, 0.9, '#fff') + c_(18, 14, 0.8, '#fff') + c_(88, 40, 0.7, '#fff') + c_(12, 44, 0.7, '#fff');
    },
    /* two glasses, clinking */
    glasses: function () {
      function gl(x, a) { return '<g transform="translate(' + x + ' 48) rotate(' + a + ')">' + p('M-10-26C-10-6-7 2 0 3 7 2 10-6 10-26Z', '#ffd6e8', 'fill-opacity=".14" stroke="#ffd6e8" stroke-width="1.2"') + p('M-9.4-14C-9-3-6 1.6 0 2.4 6 1.6 9-3 9.4-14Z', g('gap'), 'opacity=".9"') + c_(-3, -8, 0.9, '#fff', 'opacity=".8"') + c_(2, -4, 0.7, '#fff', 'opacity=".8"') + c_(4, -11, 0.8, '#fff', 'opacity=".8"') + p('M0 3V26M-8 27H8', 'none', 'stroke="#ffd6e8" stroke-width="1.6" stroke-linecap="round"') + '</g>'; }
      return r(0, 0, 160, 90, g('n0')) + '<ellipse cx="80" cy="40" rx="66" ry="44" fill="' + g('glow') + '" opacity=".8"/>' + '<ellipse cx="80" cy="78" rx="50" ry="8" fill="' + g('warm') + '" opacity=".35"/>' +
        c_(22, 22, 8, '#ff8a7a', 'opacity=".2"') + c_(140, 30, 11, '#ffd6e8', 'opacity=".14"') + c_(126, 66, 6, '#ffc27a', 'opacity=".25"') + c_(34, 62, 9, '#8f3bff', 'opacity=".3"') + gl(67, 11) + gl(93, -11) +
        neon(p('M80 6v7M70 9l3 5.5M90 9l-3 5.5', 'none', 'stroke="#fff" stroke-width="1.4" stroke-linecap="round"'));
    },
    /* a hotel key on velvet */
    key: function () {
      return r(0, 0, 160, 90, g('fold')) + r(0, 0, 160, 90, g('shade')) + '<ellipse cx="80" cy="42" rx="58" ry="40" fill="' + g('warm') + '" opacity=".35"/>' +
        '<g transform="rotate(-14 80 45)">' + r(84, 27, 40, 27, g('plum'), 6, 'stroke="#ff8fb8" stroke-width=".8"') + c_(90, 40, 2, '#1a0614') + t(107, 45.5, '12', 14, '#ffe9f1', { d: 1, a: 'middle', w: 600 }) + p('M88 40C82 30 74 34 70 38', 'none', 'stroke="#ffc27a" stroke-width="1.2"') +
        '<g fill="none" stroke="#ffc27a" stroke-width="4">' + '<circle cx="60" cy="40" r="9"/>' + p('M51 40H22M27 40v9M34 40v7', 'none', 'stroke-linecap="round"') + '</g></g>';
    },
    /* oil and a candle */
    oil: function () {
      return silk(100, 100) + c_(68, 36, 34, g('warm'), 'opacity=".8"') + '<ellipse cx="50" cy="84" rx="42" ry="6" fill="#1a0518" opacity=".6"/>' + r(24, 40, 24, 44, g('plum'), 6) + r(31, 28, 10, 13, '#1a0820', 2) + r(29, 54, 14, 16, '#ffe9f1', 2, 'fill-opacity=".85"') + p('M27 46v30', 'none', 'stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"') +
        r(56, 56, 24, 28, '#ffe0ea', 4) + r(56, 56, 24, 8, '#ffc9da', 4) + p('M68 56v-5', 'none', 'stroke="#2a0829" stroke-width="1.2"') + neon(p('M68 34c5 7 5 11 0 16-5-5-5-9 0-16z', '#ffd28a'));
    },
    /* a window at night, city lights behind the blinds */
    window: function () {
      var s = r(0, 0, 160, 90, g('n1')) + '<ellipse cx="112" cy="44" rx="60" ry="44" fill="' + g('glow') + '" opacity=".7"/><ellipse cx="42" cy="56" rx="46" ry="40" fill="' + g('violet') + '"/>';
      for (var i = 0; i < 16; i++) s += c_((i * 37) % 160, 18 + (i * 23) % 62, 3 + (i * 5) % 7, ['#ff8a7a', '#ffd6e8', '#ffc27a', '#ff5c9d'][i % 4], 'opacity=".38"');
      for (var k = 0; k < 10; k++) s += r(0, k * 9.2, 160, 3.2, '#12040f', 0, 'fill-opacity=".62"');
      return s + r(78, 0, 3, 90, '#12040f') + r(0, 80, 160, 10, '#12040f') + r(116, 60, 12, 20, g('plum'), 3) + p('M122 60c-1-10-8-13-7-22M122 60c2-9 8-10 9-18', 'none', 'stroke="#9bdb4d" stroke-width="1.2"') + c_(115, 37, 4, '#ff5c9d') + c_(131, 41, 3.5, '#ff8fb8');
    },
    /* headphones on silk */
    headphones: function (W, H) {
      var k = Math.min(W, H) / 100 * (W === H ? 1 : 0.9);
      return silk(W, H) + '<g transform="translate(' + (W / 2 - 50 * k) + ' ' + ((W === H ? 50 : H * 0.47) - 50 * k) + ') scale(' + k + ')">' + '<ellipse cx="50" cy="84" rx="36" ry="6" fill="#1a0518" opacity=".55"/>' + p('M22 60V50a28 28 0 0 1 56 0v10', 'none', 'stroke="#1a0820" stroke-width="7" stroke-linecap="round"') + p('M24 48a26 26 0 0 1 40-20', 'none', 'stroke="#ff8fb8" stroke-width="1.4" stroke-linecap="round" opacity=".9"') +
        r(13, 52, 18, 30, g('plum'), 9) + r(69, 52, 18, 30, g('plum'), 9) + r(28, 55, 6, 24, '#12040f', 3) + r(66, 55, 6, 24, '#12040f', 3) +
        neon(p('M42 60v8M50 54v20M58 60v8', 'none', 'stroke="#fff" stroke-width="2.2" stroke-linecap="round"')) + '</g>';
    }
  };
  /* one picture box: the slot's file when there is one, else the drawn art */
  function pic(x, y, w, h, slot, art, rx) {
    var id = P + 'clip' + (uid++), R = w / h, sq = /^(mirror|moon|oil)$/.test(art) || (art === 'headphones' && R > 0.7 && R < 1.4), tall = R < 0.8 && /^(curtain|headphones)$/.test(art);
    var W = sq ? 100 : tall ? 90 : 160, H = sq ? 100 : tall ? 160 : 90, vb = '0 0 ' + W + ' ' + H, par = (slot === 'slider' || (art === 'window' && !PIC[slot]) ? 'xMax' : 'xMid') + (PIC[slot] && /^(portrait|dating|trailer)$/.test(slot) ? 'YMin' : 'YMid') + ' slice';
    var inner = PIC[slot] ? '<image href="' + PIC[slot] + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="' + par + '"/>'
      : '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + vb + '" preserveAspectRatio="' + par + '">' + ART[art](W, H, R < 0.8) + '</svg>';
    return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '"/></clipPath><g clip-path="url(#' + id + ')" data-slot="' + slot + '">' + inner + '</g>';
  }

  /* ---- the page around the ad ---- */
  function halo(x, y, w, h, rx) { return neon(r(x, y, w, h, 'none', rx, 'stroke="#ff5c9d" stroke-width="1.6"')); }
  function btn(x, y, w, h, s, size, ghost) { return r(x, y, w, h, ghost ? 'none' : g('cta'), h / 2, ghost ? 'stroke="#ff8fb8" stroke-width="1"' : '') + t(x + w / 2, y + h / 2 + size * 0.36, s, size, ghost ? CREAM : '#2a0820', { a: 'middle', w: 600 }); }
  function tag(x, y, s, size, live) { var w = s.length * size * 0.6 + size * 1.5; return r(x, y, w, size + 5, live ? '#e8245f' : '#12040f', (size + 5) / 2, live ? '' : 'fill-opacity=".72"') + t(x + w / 2, y + size + 1.3, s, size, '#fff', { a: 'middle', w: 600 }); }
  function bar(c) {
    var s = r(0, 0, c.W, c.H, g('page'));
    if (c.m) return s + r(0, 0, c.W, 24, '#1a0a1a') + t(9, 16, 'afterdark', 10, CREAM, { d: 1, w: 600 }) + r(c.W - 21, 8, 12, 1.6, MUTE) + r(c.W - 21, 11.5, 12, 1.6, MUTE) + r(c.W - 21, 15, 12, 1.6, MUTE);
    return s + r(0, 0, c.W, 32, '#1a0a1a') + t(16, 21.5, 'afterdark', 14, CREAM, { d: 1, w: 600 }) + r(200, 8, 240, 16, '#2b122b', 8) + t(212, 19, 'Search', 8, MUTE) + t(478, 19.5, 'New', 8.5, MUTE) + t(512, 19.5, 'Stories', 8.5, MUTE) + t(556, 19.5, 'Live', 8.5, '#ff8fb8', { w: 600 }) + r(590, 9, 34, 14, 'none', 7, 'stroke="#4a2145"') + t(607, 18.8, 'Log in', 7, CREAM, { a: 'middle' });
  }
  var DUR = ['12:40', '8:05', '21:18', '15:32', '6:47', '18:20', '9:54', '24:10'];
  /* a site thumbnail: coloured light out of focus */
  function thumb(x, y, w, h, i, title) {
    var id = P + 'clip' + (uid++), s = '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/></clipPath><g clip-path="url(#' + id + ')">' + r(x, y, w, h, g('n' + (i % 4)));
    s += '<ellipse cx="' + (x + w * (0.2 + (i * 0.37) % 0.6)) + '" cy="' + (y + h * 0.5) + '" rx="' + w * 0.45 + '" ry="' + h * 0.6 + '" fill="' + g(['glow', 'violet', 'warm'][i % 3]) + '" opacity=".55"/>';
    for (var k = 0; k < 4; k++) s += c_((x + w * ((i * 0.21 + k * 0.27) % 1)).toFixed(1), (y + h * ((i * 0.33 + k * 0.23) % 1)).toFixed(1), (h * (0.05 + 0.035 * ((i + k) % 3))).toFixed(1), k % 2 ? '#ffd6e8' : '#ff8a7a', 'opacity=".22"');
    s += '</g>';
    if (w > 50) s += r(x + w - 21, y + h - 10, 18, 8, '#0a0309', 2, 'fill-opacity=".7"') + t(x + w - 12, y + h - 4, DUR[i % 8], 5.5, '#fff', { a: 'middle' });
    if (title !== false) s += r(x, y + h + 5, w * (0.62 + (i % 3) * 0.12), 3.5, '#4b2747', 1.7) + r(x, y + h + 11.5, w * 0.4, 2.8, '#331a31', 1.4);
    return s;
  }
  function grid(c, at, tile) {
    var s = bar(c), cols = c.m ? 2 : 4, x0 = c.m ? 8 : 16, gap = c.m ? 8 : 12, w = ((c.m ? 164 : 608) - gap * (cols - 1)) / cols, h = w * 0.5625, step = h + (c.m ? 22 : 26), y0 = c.m ? 48 : 66;
    (c.m ? ['Hot', 'New', 'Live', 'Stories'] : ['Hot', 'New', 'Live', 'Couples', 'Stories', 'Top rated']).forEach(function (n, i) { var cw = c.m ? 36 : 62; s += r(x0 + i * (cw + 6), c.m ? 30 : 42, cw, c.m ? 11 : 14, i ? '#2b122b' : PINK, 7) + t(x0 + i * (cw + 6) + cw / 2, c.m ? 37.8 : 51.8, n, c.m ? 6 : 7.5, i ? MUTE : '#fff', { a: 'middle', w: 600 }); });
    var ad = '';
    for (var i = 0; y0 + Math.floor(i / cols) * step < c.H; i++) {
      var x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * step;
      if (i === at) ad = tile(x, y, w, h); else s += thumb(x, y, w, h, i);
    }
    return s + ad;
  }
  function player(c, o) {
    var B = c.m ? { x: 0, y: 24, w: 180, h: 101 } : { x: 16, y: 44, w: 420, h: 236 }, s = bar(c);
    s += pic(B.x, B.y, B.w, B.h, 'player', 'door', c.m ? 0 : 5);
    var by = B.y + B.h - 11;
    s += r(B.x, by - 9, B.w, 20, '#0a0309', 0, 'fill-opacity=".35"') + r(B.x + 24, by + 2, B.w - 60, 2.5, '#fff', 1, 'fill-opacity=".3"') + r(B.x + 24, by + 2, (B.w - 60) * o.at, 2.5, PINK, 1) + c_(B.x + 24 + (B.w - 60) * o.at, by + 3.2, 3, '#fff') + r(B.x + 9, by - 1, 2.2, 8, '#fff') + r(B.x + 13.5, by - 1, 2.2, 8, '#fff') + t(B.x + B.w - 6, by + 6, '9:12', 6.5, '#fff', { a: 'end' });
    if (c.m) s += t(8, 137, 'The late checkout', 9, CREAM, { w: 600 }) + t(8, 147, '18K views', 6.5, MUTE);
    else {
      s += t(16, 297, 'The late checkout', 13, CREAM, { w: 600 }) + t(436, 297, '18K views', 8, MUTE, { a: 'end' });
      for (var k = 0; k < 6; k++) s += thumb(452, 44 + k * 58, 80, 45, k + 2, false) + r(540, 50 + k * 58, 78 - (k % 3) * 12, 4, '#4b2747', 2) + r(540, 60 + k * 58, 46, 3, '#331a31', 1.5);
    }
    return { s: s, B: B };
  }
  var N = {
    livetile: function (c) {
      return grid(c, c.m ? 2 : 5, function (x, y, w, h) {
        return halo(x, y, w, h, 5) + pic(x, y, w, h, 'livetile', 'curtain', 5) + tag(x + 4, y + 4, '● LIVE', c.m ? 5.5 : 6.5, true) + tag(x + w - (c.m ? 15.5 : 18), y + 4, 'Ad', c.m ? 5 : 6) + (c.m ? '' : tag(x + 4, y + h - 15, '1.2k watching', 6)) +
          t(x, y + h + (c.m ? 8.5 : 11), c.m ? 'Come in, we’re live' : 'Come in, the show has started', c.m ? 6.8 : 8.5, CREAM, { w: 600 }) + t(x, y + h + (c.m ? 16.5 : 21), 'Velvet Room', c.m ? 5.8 : 7.5, '#ff8fb8');
      });
    },
    slider: function (c) {
      var q = player(c, { at: 0.55 }), B = q.B, w = c.m ? 104 : 212, h = c.m ? 42 : 78, x = B.x + B.w - w - (c.m ? 6 : 12), y = B.y + B.h - h - (c.m ? 22 : 30), s = q.s;
      s += halo(x, y, w, h, 7) + pic(x, y, w, h, 'slider', 'plum', 7) + r(x, y, w, h, g('scrim'), 7) + tag(x + 5, y + 5, 'Ad', c.m ? 4.5 : 6);
      s += t(x + (c.m ? 6 : 10), y + (c.m ? 23 : 36), 'Ripe tonight', c.m ? 8.5 : 15, '#fff', { d: 1, w: 600 }) + (c.m ? '' : t(x + 10, y + 47, '7 nights free at Midnight Club', 7.5, CREAM));
      s += btn(x + (c.m ? 6 : 10), y + h - (c.m ? 14 : 23), c.m ? 40 : 66, c.m ? 10 : 15, 'Take a bite', c.m ? 5 : 7.5) + c_(x + w - 9, y + 9, c.m ? 4.5 : 6, '#0a0309', 'fill-opacity=".7"') + p('M' + (x + w - 11) + ' ' + (y + 7) + 'l4 4m0-4l-4 4', 'none', 'stroke="#fff" stroke-width="1.2"');
      if (c.m) for (var k = 0; k < 6; k++) s += thumb(8 + (k % 2) * 86, 160 + Math.floor(k / 2) * 68, 78, 44, k);
      else for (var j = 0; j < 4; j++) s += thumb(16 + j * 108, 314, 96, 54, j + 1);
      return s;
    },
    performer: function (c) {
      var s = player(c, { at: 0.3 }).s, x = c.m ? 8 : 16, y = c.m ? 158 : 310, w = c.m ? 164 : 300, h = c.m ? 84 : 78, q = c.m ? 48 : 58;
      s += halo(x, y, w, h, 10) + r(x, y, w, h, CARD, 10) + pic(x + 10, y + 10, q, q, 'performer', 'mirror', q / 2) + '<circle cx="' + (x + 10 + q / 2) + '" cy="' + (y + 10 + q / 2) + '" r="' + (q / 2 + 2) + '" fill="none" stroke="#e8245f" stroke-width="2"/>';
      var tx = x + q + 20;
      s += t(tx, y + (c.m ? 22 : 25), 'Mara Vale', c.m ? 11 : 14, '#fff', { d: 1, w: 600 }) + tag(tx, y + (c.m ? 28 : 32), '● On stage now', c.m ? 5.5 : 6.5, true) + (c.m ? t(tx, y + 51, 'Lights down, door open', 6, MUTE) : t(tx, y + 58, 'Lights down, door open.', 8, MUTE));
      s += c.m ? btn(x + 10, y + h - 21, w - 20, 14, 'Watch live', 7) : btn(x + w - 88, y + h - 28, 78, 18, 'Watch live', 8.5);
      s += (c.m ? t(x + w - 9, y + 11, 'Ad', 5, MUTE, { a: 'end' }) + t(tx, y + 59, 'Velvet Room', 5.5, '#ff8fb8') : t(x + w - 9, y + 14, 'Ad · Velvet Room', 6.5, MUTE, { a: 'end' }));
      if (c.m) for (var k = 0; k < 4; k++) s += thumb(8 + (k % 2) * 86, 254 + Math.floor(k / 2) * 66, 78, 44, k);
      else s += thumb(330, 310, 106, 60, 3);
      return s;
    },
    showreminder: function (c) {
      var s = player(c, { at: 0.72 }).s, x = c.m ? 8 : 16, y = c.m ? 158 : 310, w = c.m ? 164 : 300, h = c.m ? 88 : 80, q = c.m ? 48 : 60;
      s += halo(x, y, w, h, 10) + r(x, y, w, h, CARD, 10) + pic(x + 10, y + 10, q, q, 'performer', 'moon', 8);
      var tx = x + q + 20;
      s += t(tx, y + (c.m ? 19 : 21), 'Mara Vale · next live show', c.m ? 6 : 8, '#ff8fb8', { w: 600 }) + t(tx, y + (c.m ? 34 : 39), c.m ? 'Friday, 21:00' : 'Friday 25 Dec, 21:00', c.m ? 12 : 16, '#fff', { d: 1, w: 600 });
      if (c.m) s += t(tx, y + 45, 'Your time', 6, MUTE) + btn(x + 10, y + h - 21, 80, 14, 'Add to calendar', 6.5) + btn(x + 95, y + h - 21, 59, 14, 'Their page', 6.5, true) + t(x + w - 9, y + 57, 'Ad · Velvet Room', 4.8, MUTE, { a: 'end' });
      else s += btn(tx, y + 48, 92, 18, 'Add to calendar', 8) + btn(tx + 98, y + 48, 70, 18, 'Their page', 8, true) + t(x + w - 9, y + 75, 'Ad · Velvet Room', 6, MUTE, { a: 'end' });
      if (c.m) for (var k = 0; k < 4; k++) s += thumb(8 + (k % 2) * 86, 258 + Math.floor(k / 2) * 66, 78, 44, k + 1);
      else s += thumb(330, 310, 106, 60, 0);
      return s;
    },
    chapter: function (c) {
      var x = c.m ? 10 : 100, w = c.m ? 160 : 440, s = bar(c), lh = c.m ? 9 : 13, fs = c.m ? 6.8 : 10;
      function lines(y, a) { a.forEach(function (l, i) { s += t(x, y + i * lh, l, fs, '#dcc0d2', { more: 'opacity=".9"' }); }); }
      s += t(x, c.m ? 44 : 66, 'The night train', c.m ? 13 : 22, CREAM, { d: 1, w: 600 }) + t(x, c.m ? 54 : 80, 'Chapter 3', c.m ? 6.5 : 9, '#ff8fb8');
      if (c.m) lines(68, ['The corridor was empty when the lights went', 'low. She found the last cabin by the sound', 'of a record, and a line of gold under the', 'door. “You are late,” said the voice inside.']);
      else lines(100, ['The corridor was empty when the lights went low. She found the last cabin by', 'the sound of a record, and a thin line of gold under the door. “You are late,”', 'said the voice inside. She smiled, and knocked anyway.']);
      var y = c.m ? 118 : 148, h = c.m ? 92 : 104, q = c.m ? 46 : 80;
      s += t(x, y + 5, 'Advertisement', c.m ? 5 : 7, MUTE) + t(x, y + (c.m ? 16 : 20), 'Chapter 4 is brought to you by Nightcap Stories', c.m ? 6.6 : 11, CREAM, { w: 600 });
      y += c.m ? 23 : 29; h = c.m ? 82 : 96;
      s += halo(x, y, w, h, 10) + r(x, y, w, h, CARD, 10) + pic(x + 8, y + 8, q, q, 'chapter', 'headphones', 8);
      var tx = x + q + (c.m ? 16 : 24);
      if (c.m) s += t(tx, y + 20, 'Close your eyes.', 9.5, '#fff', { d: 1, w: 600 }) + t(tx, y + 31, 'We’ll read you', 7, MUTE) + t(tx, y + 40, 'the rest.', 7, MUTE) + btn(x + 8, y + h - 21, w - 16, 14, 'Listen, first story free', 7);
      else s += t(tx, y + 32, 'Close your eyes.', 20, '#fff', { d: 1, w: 600 }) + t(tx, y + 48, 'We’ll read you the rest.', 10.5, MUTE) + btn(tx, y + 60, 130, 20, 'Listen, first story free', 9);
      y += h + (c.m ? 22 : 34);
      s += t(x, y, 'Chapter 4', c.m ? 12 : 18, CREAM, { d: 1, w: 600 });
      if (c.m) lines(y + 14, ['Rain ran sideways down the window. He', 'poured two glasses and left one on the sill,', 'where the city lights could get at it.', '“Next stop is an hour away,” he said.', '', 'She sat down by the window to hear the', 'story, and let the coffee go cold.', '', 'Outside, the stations went by unread.']);
      else lines(y + 18, ['Rain ran sideways down the window. He poured two glasses and left one on the', 'sill, where the city lights could get at it. “Next stop is an hour away,” he said.', 'She sat down to hear the story.', '', 'Outside, the stations went by unread.']);
      return s;
    }
  };

  /* ================= the other formats ================= */
  var CODE = 'M0 0h7v1h-7zM8 0h1v1h-1zM11 0h2v1h-2zM14 0h1v1h-1zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM13 1h2v1h-2zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM13 2h2v1h-2zM16 2h1v1h-1zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM13 3h2v1h-2zM16 3h1v1h-1zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM10 4h1v1h-1zM13 4h2v1h-2zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h3v1h-3zM13 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM9 7h2v1h-2zM12 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM11 8h2v1h-2zM15 8h2v1h-2zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM1 9h3v1h-3zM5 9h1v1h-1zM8 9h1v1h-1zM10 9h4v1h-4zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM0 10h3v1h-3zM4 10h1v1h-1zM6 10h1v1h-1zM10 10h2v1h-2zM15 10h1v1h-1zM19 10h4v1h-4zM24 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM21 11h1v1h-1zM0 12h1v1h-1zM3 12h5v1h-5zM11 12h2v1h-2zM15 12h2v1h-2zM18 12h1v1h-1zM24 12h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM12 13h2v1h-2zM15 13h5v1h-5zM23 13h2v1h-2zM0 14h2v1h-2zM4 14h3v1h-3zM9 14h1v1h-1zM12 14h2v1h-2zM15 14h1v1h-1zM18 14h1v1h-1zM21 14h2v1h-2zM24 14h1v1h-1zM2 15h1v1h-1zM5 15h1v1h-1zM9 15h1v1h-1zM11 15h2v1h-2zM14 15h1v1h-1zM17 15h1v1h-1zM19 15h3v1h-3zM0 16h2v1h-2zM3 16h1v1h-1zM6 16h2v1h-2zM9 16h1v1h-1zM13 16h2v1h-2zM16 16h5v1h-5zM23 16h1v1h-1zM8 17h3v1h-3zM13 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM10 18h2v1h-2zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM13 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM9 20h1v1h-1zM11 20h3v1h-3zM15 20h6v1h-6zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM10 21h1v1h-1zM12 21h1v1h-1zM15 21h1v1h-1zM17 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM12 22h3v1h-3zM17 22h1v1h-1zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM11 23h2v1h-2zM14 23h1v1h-1zM16 23h5v1h-5zM0 24h7v1h-7zM8 24h1v1h-1zM13 24h2v1h-2zM16 24h1v1h-1zM18 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z'; // a QR code of https://plummyads.com, 25 x 25
  /* invented advertisers; a format picks one, so the gallery shows a mix */
  var AD = {
    velvet: { art: 'curtain', slot: 'livetile', brand: 'Velvet Room', head: 'The show has started', sub: 'Live every night', cta: 'Come in' },
    club: { art: 'plum', slot: 'slider', brand: 'Midnight Club', head: 'Ripe tonight', sub: '7 nights free', cta: 'Take a bite' },
    nightcap: { art: 'headphones', slot: 'chapter', brand: 'Nightcap Stories', head: 'Close your eyes', sub: 'First story free', cta: 'Listen' },
    glasses: { art: 'glasses', slot: 'dating', brand: 'Two Glasses', head: 'Up late too?', sub: 'Dating for night owls', cta: 'Join free' },
    key: { art: 'key', slot: 'trailer', brand: 'Red Key Films', head: 'Some doors open late', sub: 'New film, out Friday', cta: 'Watch trailer' },
    moon: { art: 'moon', slot: 'showreminder', brand: 'Moonlit AI', head: 'Still awake?', sub: 'An AI character to talk to', cta: 'Say hello' },
    silk: { art: 'oil', slot: 'shop', brand: 'Silk &amp; Candle', head: 'Take it slow', sub: 'Lace, silk, candles', cta: 'Shop now' }
  };
  function wid(s, size, d) { return s.replace(/&\w+;/g, '&').length * size * (d ? 0.53 : 0.56); }
  /* text no wider than max */
  function ft(x, y, s, size, fill, max, o) { var w = wid(s, size, o && o.d); return t(x, y, s, w > max ? +(size * max / w).toFixed(2) : size, fill, o); }
  function two(s) { var a = s.split(' '), best = 1, m = 1e9; for (var i = 1; i < a.length; i++) { var q = Math.max(a.slice(0, i).join(' ').length, a.slice(i).join(' ').length); if (q < m) { m = q; best = i; } } return [a.slice(0, best).join(' '), a.slice(best).join(' ')]; }
  function closeX(x, y, q) { var k = q * 0.36; return c_(x, y, q, '#0a0309', 'fill-opacity=".72"') + p('M' + (x - k) + ' ' + (y - k) + 'l' + 2 * k + ' ' + 2 * k + 'm0-' + 2 * k + 'l-' + 2 * k + ' ' + 2 * k, 'none', 'stroke="#fff" stroke-width="1.1"'); }
  function rights(x, y, s, size) { var w = s.length * size * 0.6 + size * 1.5; return tag(x - w, y, s, size); }
  function card(x, y, w, h, rx) { return halo(x, y, w, h, rx || 10) + r(x, y, w, h, CARD, rx || 10); }

  /* an ad of any shape. o: {label, close, halo, cta, head, sub, rx, lift, plain} */
  function ad(x, y, w, h, key, o) {
    o = o || {};
    var A = AD[key], rx = o.rx != null ? o.rx : 6, R = w / h, s = o.halo === false ? '' : halo(x, y, w, h, rx), slot = key === 'velvet' && R < 0.9 && PIC.portrait ? 'portrait' : A.slot;
    var head = o.head || A.head, sub = o.sub || A.sub, cta = o.cta || A.cta, label = o.label || 'Ad', ls = Math.max(4.5, Math.min(7, Math.min(w, h) * 0.09));
    if (R >= 2.6) { // a banner: words left, picture right
      var ph = w < 200, big = h > 100, aw = Math.min(w * (ph ? 0.27 : 0.4), h * 1.9), hs = big ? 30 : ph ? 11.5 : Math.min(h * 0.34, 19), tx = x + (ph ? 9 : big ? 40 : 14), bh = big ? 28 : ph ? 14 : Math.min(h * 0.4, 19), bs = bh * 0.46;
      var bw = wid(cta, bs) + bs * 2.4, bx = big ? tx : x + w - aw - bw - 2, max = (big ? x + w - aw : bx) - tx - 6;
      s += r(x, y, w, h, '#2a0b28', rx) + pic(x + w - aw, y, aw, h, slot, A.art, rx) + r(x + w - aw - 1, y, aw * 0.6, h, g('left'));
      if (big) s += t(tx, y + h * 0.42, head, hs, '#fff', { d: 1, w: 600 }) + t(tx, y + h * 0.55, A.brand + ' · ' + sub, 12, MUTE) + btn(tx, y + h * 0.66, bw, bh, cta, bs);
      else if (ph) s += ft(tx, y + h / 2 + (h > 50 ? 3 : 6), head, hs, '#fff', max, { d: 1, w: 600 }) + (h > 50 ? ft(tx, y + h / 2 + 14, A.brand, 6.5, MUTE, max) : '') + btn(bx, y + (h - bh) / 2 + 1, bw, bh, cta, bs);
      else s += ft(tx, y + h * 0.58, head, hs, '#fff', max, { d: 1, w: 600 }) + ft(tx, y + h * 0.84, A.brand + ' · ' + sub, 8, MUTE, max) + btn(bx, y + (h - bh) / 2, bw, bh, cta, bs);
      return s + tag(x + 4, y + 3, label, big ? 7 : ph ? 4.8 : 5.5) + (o.close ? closeX(x + w - 9, y + 9, ph ? 4.5 : 6) : '');
    }
    var low = h < 130, words = w >= 88 && h >= 50, drawn = words && !PIC[slot], film = !drawn && R > 1.4 && h > 180;
    if (low && words && !drawn && (w >= 150 || R > 1.4)) return s + besideFace(x, y, w, h, A, slot, { head: head, cta: cta, lift: o.lift }) + tag(x + 4, y + 4, label, ls) + (o.close ? closeX(x + w - 9, y + 9, Math.min(6.5, h * 0.1)) : '');
    s += drawn ? r(x, y, w, h, '#1a0518', rx) + pic(x, y, w, h * (low ? 0.64 : 0.76), slot, A.art, rx) : pic(x, y, w, h, slot, A.art, rx);
    if (words) {
      var u = Math.min(w / 11, h / 6.4, o.lift && low ? 12.5 : 21), bh2 = Math.max(u * 0.92, 10), bs2 = bh2 * 0.46, bw2 = Math.min(w - 16, wid(cta, bs2) + bs2 * 3), by = y + h - bh2 - Math.max(5, u * 0.5) - (o.lift || 0), cx = x + w / 2, lines = [head], yy;
      if (wid(head, u, 1) > w - 16 && !low) lines = two(head);
      s += r(x, y, w, h, g(drawn ? 'up2' : film ? 'up3' : 'up'), rx) + btn(cx - bw2 / 2, by, bw2, bh2, cta, bs2);
      yy = by - u * 0.55;
      if (!film && (!low || (h > 95 && w < 150))) { s += ft(cx, yy, sub, Math.max(u * 0.5, 5.8), CREAM, w - 14, { a: 'middle' }); yy -= Math.max(u * 0.5, 5.8) + u * 0.42; }
      for (var i = lines.length - 1; i >= 0; i--) { s += ft(cx, yy, lines[i], u, '#fff', w - 14, { d: 1, a: 'middle', w: 600 }); yy -= u * 1.08; }
    }
    return s + tag(x + 4, y + 4, label + (w > 130 && h > 90 && !o.plain ? ' · ' + A.brand.replace('&amp;', '+') : ''), ls) + (o.close ? closeX(x + w - 9, y + 9, Math.min(6.5, h * 0.1)) : '');
  }
  /* a short ad with a photo: the words on the left, the face on the right, neither over the other */
  function besideFace(x, y, w, h, A, slot, o) {
    var pw = w * 0.68, u = Math.min(w / 12.5, 14), bh = Math.max(12, u * 0.95), bs = bh * 0.48, tx = x + 10, by = y + h - bh - 8 - (o.lift || 0), L = two(o.head), rx = 6;
    return r(x, y, w, h, '#2a0b28', rx) + pic(x + w - pw, y, pw, h, slot, A.art, rx) + r(x + w - pw - 1, y, pw * 0.5, h, g('left')) +
      ft(tx, by - u * 1.65, L[0], u, '#fff', w * 0.46, { d: 1, w: 600 }) + ft(tx, by - u * 0.6, L[1], u, '#fff', w * 0.46, { d: 1, w: 600 }) + btn(tx, by, wid(o.cta, bs) + bs * 2.6, bh, o.cta, bs);
  }
  /* a sponsored tile in a grid or a row */
  function tile(x, y, w, h, key, o) {
    o = o || {}; var A = AD[key], m = w < 90;
    return halo(x, y, w, h, 5) + pic(x, y, w, h, A.slot, A.art, 5) + tag(x + 4, y + 4, o.label || 'Ad', m ? 5 : 6) + (o.extra || '') + (o.title === false ? '' : ft(x, y + h + (m ? 8.5 : 11), o.head || A.head, m ? 6.8 : 8.5, CREAM, w, { w: 600 }) + (o.sub === false ? '' : ft(x, y + h + (m ? 16 : 21), o.by || A.brand, m ? 5.8 : 7.5, '#ff8fb8', w)));
  }

  /* ---- pages ---- */
  /* the watch page. o: at, dim, paused, side, art(B) in place of the video, bar */
  function watch(c, o) {
    o = o || {};
    var B = c.m ? { x: 0, y: 24, w: 180, h: 101 } : { x: 16, y: 44, w: 420, h: 236 }, s = bar(c), by = B.y + B.h - 11, tw = B.w - 60, at = o.at != null ? o.at : 0.3;
    s += o.art ? o.art(B) : pic(B.x, B.y, B.w, B.h, 'player', 'door', c.m ? 0 : 5);
    if (o.dim) s += r(B.x, B.y, B.w, B.h, '#0a0309', c.m ? 0 : 5, 'fill-opacity=".66"');
    if (o.controls !== false) {
      s += r(B.x, by - 6, B.w, 17, '#0a0309', 0, 'fill-opacity=".5"') + r(B.x + 24, by + 2, tw, 2.5, '#fff', 1, 'fill-opacity=".3"') + r(B.x + 24, by + 2, tw * at, 2.5, o.bar || PINK, 1) + c_(B.x + 24 + tw * at, by + 3.2, 3, '#fff') + t(B.x + B.w - 6, by + 6, o.time || '9:12', 6.5, '#fff', { a: 'end' });
      s += o.paused ? p('M' + (B.x + 9) + ' ' + (by - 1) + 'l7 4.2-7 4.2z', '#fff') : r(B.x + 9, by - 1, 2.2, 8, '#fff') + r(B.x + 13.5, by - 1, 2.2, 8, '#fff');
    }
    var name = o.name || 'The late checkout';
    if (c.m) s += t(8, 137, name, 9, CREAM, { w: 600 }) + t(8, 147, '18K views', 6.5, MUTE);
    else {
      s += t(16, 297, name, 13, CREAM, { w: 600 }) + t(436, 297, '18K views', 8, MUTE, { a: 'end' });
      if (o.side !== false) s += side(44, 6);
    }
    return { s: s, B: B, tx: B.x + 24, tw: tw, by: by };
  }
  function side(y, n) { var s = ''; for (var k = 0; k < n; k++) s += thumb(452, y + k * 58, 80, 45, k + 2, false) + r(540, y + 6 + k * 58, 78 - (k % 3) * 12, 4, '#4b2747', 2) + r(540, y + 16 + k * 58, 46, 3, '#331a31', 1.5); return s; }
  /* thumbnails from y to the end of the page: 2 across on a phone, 4 under the desktop player */
  function rest(c, y, seed) {
    var s = '', i, n = 0;
    if (c.m) for (; y < c.H; y += 66) for (i = 0; i < 2; i++) s += thumb(8 + i * 86, y, 78, 44, (seed || 0) + n++);
    else for (; y < c.H; y += 76) for (i = 0; i < 4; i++) s += thumb(16 + i * 108, y, 96, 54, (seed || 0) + n++);
    return s;
  }
  /* rows of thumbnails anywhere. o: x, w, cols, y, tile(i,x,y,w,h), skip(y,h) */
  function rows(c, o) {
    var s = '', ads = '', cols = o.cols || (c.m ? 2 : 4), x0 = o.x != null ? o.x : (c.m ? 8 : 16), W = o.w || (c.m ? 164 : 608), gap = c.m ? 8 : 12, w = (W - gap * (cols - 1)) / cols, h = w * 0.5625, step = h + (c.m ? 22 : 26);
    for (var i = 0; o.y + Math.floor(i / cols) * step < c.H; i++) {
      var x = x0 + (i % cols) * (w + gap), y = o.y + Math.floor(i / cols) * step, a = o.tile && o.tile(i, x, y, w, h);
      if (a) ads += a; else if (!(o.skip && o.skip(y, h))) s += thumb(x, y, w, h, i);
    }
    return s + ads;
  }
  function pills(c, on) { var s = ''; (c.m ? ['Hot', 'New', 'Live', 'Stories'] : ['Hot', 'New', 'Live', 'Couples', 'Stories', 'Top rated']).forEach(function (n, i) { var cw = c.m ? 36 : 62, x = (c.m ? 8 : 16) + i * (cw + 6); s += r(x, c.m ? 30 : 42, cw, c.m ? 11 : 14, i === (on || 0) ? PINK : '#2b122b', 7) + t(x + cw / 2, c.m ? 37.8 : 51.8, n, c.m ? 6 : 7.5, i === (on || 0) ? '#fff' : MUTE, { a: 'middle', w: 600 }); }); return s; }
  function tiles(c, fn, o) { o = o || {}; return bar(c) + pills(c) + rows(c, { y: o.y || (c.m ? 48 : 66), tile: fn, cols: o.cols, w: o.w, skip: o.skip }); }
  function veil(c) { return r(0, 0, c.W, c.H, '#0a0309', 0, 'fill-opacity=".72"'); }
  /* a review page. o: title, by, gap [y, h] */
  function article(c, o) {
    var x = c.m ? 10 : 40, w = c.m ? 160 : 380, s = bar(c), y = c.m ? 70 : 96, lh = c.m ? 8 : 11, i = 0;
    s += ft(x, c.m ? 45 : 62, o.title, c.m ? 12 : 20, CREAM, w, { d: 1, w: 600 }) + t(x, c.m ? 55 : 77, o.by, c.m ? 6 : 8, '#ff8fb8');
    for (; y < c.H; i++) {
      if (o.gap && y + 5 > o.gap[0] && y < o.gap[0] + o.gap[1]) { y = o.gap[0] + o.gap[1] + 4; i = 0; }
      s += r(x, y, w * (i % 5 === 4 ? 0.55 : 0.98 - (i % 3) * 0.04), c.m ? 3.4 : 4, '#3d1f3a', 2); y += lh * (i % 5 === 4 ? 1.8 : 1);
    }
    if (!c.m && o.side !== false) s += t(452, 62, 'Read next', 11, CREAM, { d: 1, w: 600 }) + side(74, 6);
    return { s: s, x: x, w: w };
  }
  function set(c, o) { // a photo set
    o = o || {};
    var s = bar(c), F = c.m ? { x: 0, y: 24, w: 180, h: 210 } : { x: 150, y: 58, w: 340, h: 222 }, sy = c.m ? 326 : 358;
    s += o.art ? o.art(F) : pic(F.x, F.y, F.w, F.h, 'photo', 'window', c.m ? 0 : 5);
    if (c.m) s += t(8, 247, 'City lights', 9, CREAM, { w: 600 }) + t(172, 247, '7 / 24', 7, MUTE, { a: 'end' });
    else s += t(150, 50, 'City lights', 11, CREAM, { w: 600 }) + t(490, 50, '7 / 24', 8, MUTE, { a: 'end' }) + arrow(124, 168, -1) + arrow(516, 168, 1);
    for (var i = 0; i < (c.m ? 4 : 9); i++) s += (i === 3 && !c.m ? r(140 + i * 40 - 1.5, sy - 1.5, 37, 29, PINK, 4) : '') + thumb(c.m ? 8 + i * 42 : 140 + i * 40, sy, c.m ? 38 : 34, 26, i, false);
    return { s: s, F: F };
  }
  function arrow(x, y, d) { return c_(x, y, 11, '#2b122b') + p('M' + (x - 2.5 * d) + ' ' + (y - 5) + 'l' + 5 * d + ' 5l' + -5 * d + ' 5', 'none', 'stroke="#ffe9f1" stroke-width="1.6" stroke-linecap="round"'); }
  function bubble(x, y, w, s, size, me) { return r(x, y, w, size + 10, me ? '#5a1f52' : '#33183a', (size + 10) / 2) + t(x + 8, y + size + 3.6, s, size, CREAM); }
  /* a small product card */
  var GOODS = [['Warm oil', '€19', 'bottle'], ['Slow candle', '€24', 'candle'], ['Silk mask', '€29', 'mask'], ['Gift box', '€49', 'box']];
  function goodPic(x, y, w, h, i) {
    var d = { bottle: r(-9, -10, 18, 32, g('plum'), 5) + r(-4, -20, 8, 11, '#12040f', 2) + r(-5, 0, 10, 11, '#ffe9f1', 1.5, 'fill-opacity=".85"'),
      candle: c_(0, -8, 20, g('warm')) + r(-10, 0, 20, 22, '#ffe0ea', 3) + p('M0-18c4 6 4 9 0 13-4-4-4-7 0-13z', '#ffd28a'),
      mask: p('M-24-4C-14-14-6-8 0-8S14-14 24-4C22 12 8 12 0 4-8 12-22 12-24-4Z', g('plum'), 'stroke="#ff8fb8" stroke-width=".8"') + p('M-24-4l-6-5M24-4l6-5', 'none', 'stroke="#ff8fb8" stroke-width="1.4"'),
      box: r(-18, -8, 36, 28, g('plum'), 3) + r(-20, -13, 40, 9, '#7a2268', 2) + r(-3, -13, 6, 33, '#ff8fb8') + p('M0-13c-8-10-14-3-8 0zm0 0c8-10 14-3 8 0z', '#ff8fb8') }[GOODS[i][2]];
    return r(x, y, w, h, g('n0'), 4) + '<g transform="translate(' + (x + w / 2) + ' ' + (y + h / 2) + ') scale(' + (Math.min(h, w + 8) / 60).toFixed(2) + ')">' + d + '</g>';
  }
  function good(x, y, w, h, i) {
    var G = GOODS[i], ih = h - (w < 85 && h < 80 ? 24 : 26);
    return r(x, y, w, h, CARD, 6, 'stroke="#4a2145"') + goodPic(x + 4, y + 4, w - 8, ih, i) + ft(x + 6, y + h - 13, G[0], 7, CREAM, w - 12, { w: 600 }) + t(x + 6, y + h - 4.5, G[1], 7, '#ff8fb8', { w: 600 });
  }

  var MORE = {
    preroll: function (c) {
      var q = watch(c, { at: 0.4, bar: '#9bdb4d', time: '0:12', art: function (B) { return ad(B.x, B.y, B.w, B.h, 'key', { label: 'Ad 1 of 2 · 0:12', rx: c.m ? 0 : 5, lift: 14, plain: 1 }); } }), B = q.B, bw = c.m ? 34 : 60, bh = c.m ? 11 : 18;
      return q.s + r(B.x + B.w - bw - 6, B.y + B.h - bh - 24, bw, bh, '#0a0309', 3, 'fill-opacity=".7" stroke="#fff" stroke-opacity=".6"') + t(B.x + B.w - bw / 2 - 6, B.y + B.h - 24 - bh * 0.32, 'Skip ›', c.m ? 6 : 8.5, '#fff', { a: 'middle', w: 600 }) + rest(c, c.m ? 158 : 314, 1);
    },
    pause: function (c) {
      var q = watch(c, { at: 0.42, dim: true, paused: true }), B = q.B, w = c.m ? 104 : 200, h = c.m ? 82 : 180;
      return q.s + ad(B.x + (B.w - w) / 2, B.y + (c.m ? 4 : 20), w, h, 'glasses', { close: true }) + rest(c, c.m ? 158 : 314, 2);
    },
    endcard: function (c) {
      var q = watch(c, { at: 1, dim: true, paused: true }), B = q.B, w = c.m ? 74 : 172, h = c.m ? 48 : 112, y = B.y + (c.m ? 24 : 54), x1 = B.x + (c.m ? 12 : 28), x2 = B.x + B.w - w - (c.m ? 12 : 28);
      return q.s + t(x1, y - 6, 'Watch next', c.m ? 6.5 : 10, '#fff', { w: 600 }) + thumb(x1, y, w, h, 1, false) + (c.m ? tile(x2, y, w, h, 'club', { title: false }) : ad(x2, y, w, h, 'club')) + rest(c, c.m ? 158 : 314, 3);
    },
    /* the tag above the bar and, on a desktop, the card a tap opens; the mark on the bar is the booked moment */
    scenemarker: function (c) {
      var q = watch(c, { at: 0.42 }), B = q.B, s = q.s, x = B.x + (c.m ? 6 : 12), h = c.m ? 17 : 22, w = c.m ? 122 : 172, y = q.by - h - (c.m ? 9 : 10), f = c.m ? 7.6 : 9.6;
      s += r(q.tx + q.tw * 0.4 - 1.5, q.by - 0.5, 3, 7.5, '#ffc27a', 1);
      if (!c.m) {
        var cw = 236, ch = 84, cy = y - ch - 7, tx = x + 82;
        s += card(x, cy, cw, ch, 10) + pic(x + 9, cy + 9, 64, 66, 'shop', 'oil', 7) + t(tx, cy + 19, 'Ad · Silk &amp; Candle', 7, MUTE) + t(tx, cy + 36, 'Warm candle oil', 14, '#fff', { d: 1, w: 600 }) + t(tx, cy + 49, '€24.00', 9, '#ff8fb8', { w: 600 }) + btn(tx, cy + 56, 80, 18, 'See it', 8.5);
      }
      s += r(x, y, w, h, '#12040f', h / 2, 'stroke="#ff8fb8" stroke-width=".9"') + t(x + (c.m ? 7 : 10), y + h * 0.66, 'Ad', f * 0.88, CREAM) + t(x + (c.m ? 20 : 28), y + h * 0.66, 'Seen in this scene' + (c.m ? ' ↗' : ''), f, '#fff', { w: 600 }) + closeX(x + w - h / 2, y + h / 2, c.m ? 4.5 : 6);
      return s + rest(c, c.m ? 158 : 314, 2);
    },
    /* a story, scrolled down: the reading bar at the top edge, the sponsor's tag, two booked words and the card of the first one */
    storypack: function (c) {
      var x = c.m ? 10 : 100, w = c.m ? 160 : 440, fs = c.m ? 7.2 : 11, lh = c.m ? 11 : 17, s = r(0, 0, c.W, c.H, g('page')), y = c.m ? 42 : 62, wx, wy;
      /* lines of the story; {word} is a booked one, always first on its line, so its underline needs no measuring of the words before it */
      var L = c.m ? ['The lamp had gone out an hour ago. On the', 'sill of room twelve stood a tall old', '{candle}, half burnt, and the rain ran', '', '', '', '', '', '', '', '', '', 'The bed was still made, with its two', '{silk sheets} folded back at one corner.', 'Below them the last train pulled out, all', 'its windows lit.', '', 'Nobody looked at the clock again until', 'the kettle began to sing. Morning could', 'wait outside, like everybody else.', '', 'She laughed, and took the other chair.', 'The city went on blinking, floor by floor.', '', '“Tell me about the red umbrella,” he said,', 'and she did, from the very beginning.', '', 'By then the rain had stopped.', '', 'Room twelve stayed taken.']
        : ['The lamp had gone out an hour ago. On the sill of room twelve stood one last', '{candle}, half burnt, and the rain ran sideways down the window behind it.', '', '“You kept the room,” she said. “I kept the view,” he said, and moved his coat', 'from the other chair. The city went on blinking, floor by floor.', '', 'She sat down and told him about the train, the wrong platform, and the man', 'with the red umbrella who knew every station by heart.', '', '', '{Silk sheets} lay folded back at one corner of the bed. Below them the last', 'train pulled out, all its windows lit, and nobody looked at the clock again.', '', 'Morning could wait outside, like everybody else. When the kettle began to', 'sing, neither of them got up.', '', '“Tell me about the red umbrella,” he said, and she did, from the very', 'beginning. By then the rain had stopped.', '', 'Room twelve stayed taken.'];
      L.forEach(function (l, i) {
        var m = /^\{(.+?)\}(.*)$/.exec(l), ly = y + i * lh, ww;
        if (!m) { s += t(x, ly, l, fs, '#dcc0d2'); return; }
        ww = m[1].length * fs * (m[1] === 'candle' ? 0.525 : 0.46);
        if (!wx) { wx = x; wy = ly; }
        s += '<text x="' + x + '" y="' + ly + '" font-size="' + fs + '" fill="#fff" textLength="' + ww.toFixed(1) + '" style="font-family:Inter,Arial,sans-serif">' + m[1] + '</text>' + p('M' + x + ' ' + (ly + 2.6) + 'h' + ww.toFixed(1), 'none', 'stroke="#ff8fb8" stroke-width="1.2" stroke-dasharray="1.4 1.6"') + c_(x + ww + 3, ly - fs * 0.62, c.m ? 1.3 : 1.9, '#ff8fb8') + t(x + ww + (c.m ? 5 : 6.5) + (m[2][0] === ' ' ? 1.5 : 0), ly, m[2].trim(), fs, '#dcc0d2');
      });
      s += r(0, 0, c.W, c.m ? 2.6 : 3.5, '#2b122b') + r(0, 0, c.W * 0.38, c.m ? 2.6 : 3.5, g('cta'));
      var pw = c.m ? 70 : 194, ph = c.m ? 15 : 22, px = c.W - pw - (c.m ? 7 : 14), py = c.m ? 9 : 13, lw = c.m ? 46 : 58, lf = c.m ? 5.8 : 7;
      function logo(lx, ly, hh) { return r(lx, ly, lw, hh, '#ff8fb8', 3) + t(lx + lw / 2, ly + hh / 2 + lf * 0.36, 'Silk &amp; Candle', lf, '#2a0820', { d: 1, a: 'middle', w: 600 }); }
      s += halo(px, py, pw, ph, ph / 2) + r(px, py, pw, ph, CARD, ph / 2) + logo(px + (c.m ? 6 : 9), py + (c.m ? 3 : 4.5), ph - (c.m ? 6 : 9)) + (c.m ? '' : t(px + 73, py + 14.4, 'Presented by Silk &amp; Candle', 7.4, '#fff', { w: 600 })) + t(px + pw - (c.m ? 7 : 9), py + ph / 2 + 2.3, 'Ad', c.m ? 6 : 7, MUTE, { a: 'end' });
      var cw = c.m ? 148 : 226, ch = c.m ? 91 : 122, cx = wx, cy = wy + (c.m ? 8 : 9), ih = c.m ? 42 : 58, q = c.m ? 7 : 10, iy = cy + (c.m ? 20 : 27);
      s += card(cx, cy, cw, ch, 9) + logo(cx + q, cy + (c.m ? 5.5 : 7), c.m ? 10 : 14) + t(cx + cw - (c.m ? 19 : 25), cy + (c.m ? 13 : 17), 'Ad', c.m ? 6 : 7.5, MUTE, { a: 'end' }) + closeX(cx + cw - (c.m ? 10 : 13), cy + (c.m ? 10.5 : 14), c.m ? 4.5 : 6) + pic(cx + q, iy, cw - 2 * q, ih, 'shop', 'oil', 6);
      s += t(cx + q, iy + ih + (c.m ? 20 : 25), 'Candles and linen', c.m ? 7.6 : 11, '#fff', { d: 1, w: 600 }) + btn(cx + cw - q - (c.m ? 50 : 76), iy + ih + (c.m ? 10 : 12), c.m ? 50 : 76, c.m ? 15 : 20, 'See the shop', c.m ? 6.4 : 8.5);
      return s;
    },
    midroll: function (c) {
      var q = watch(c, { at: 0.5, art: function (B) { return ad(B.x, B.y, B.w, B.h, 'nightcap', { label: 'Ad between scenes · 0:06', rx: c.m ? 0 : 5, lift: 14, plain: 1 }); } }), s = q.s;
      [0.25, 0.5, 0.78].forEach(function (f, i) { s += r(q.tx + q.tw * f - 1.5, q.by - 0.5, 3, 7.5, i === 1 ? '#9bdb4d' : '#fff', 1); });
      return s + rest(c, c.m ? 158 : 314, 4);
    },
    audioads: function (c) {
      function wave(x, y, n, step, h, on) { var s = ''; for (var i = 0; i < n; i++) { var v = h * (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))); s += r((x + i * step).toFixed(1), (y - v / 2).toFixed(1), step * 0.55, v.toFixed(1), i < on ? '#ff8fb8' : '#6b3a64', step * 0.27); } return s; }
      var x = c.m ? 8 : 60, w = c.m ? 164 : 520, s = bar(c);
      s += t(x, c.m ? 44 : 64, 'The night train', c.m ? 13 : 22, CREAM, { d: 1, w: 600 }) + t(x, c.m ? 54 : 79, 'Audio story, 24 min', c.m ? 6.5 : 9, '#ff8fb8');
      var y = c.m ? 64 : 94, h = c.m ? 136 : 142, q = c.m ? 52 : 112;
      s += card(x, y, w, h, 12) + pic(x + (c.m ? 10 : 15), y + (c.m ? 10 : 15), q, q, 'chapter', 'headphones', 8);
      if (c.m) s += tag(x + 70, y + 10, 'Audio ad · 0:15', 5.5) + t(x + 70, y + 35, 'Nightcap Stories', 9.5, '#fff', { d: 1, w: 600 }) + t(x + 70, y + 47, 'Close your eyes.', 6.5, MUTE) + wave(x + 12, y + 80, 28, 5, 20, 11) + btn(x + 10, y + 100, 84, 16, 'First story free', 6.8) + t(x + w - 12, y + 111, 'Skip in 5', 6.5, MUTE, { a: 'end' }) + t(x + w / 2, y + 128, 'Your story starts after this', 6, MUTE, { a: 'middle' });
      else s += tag(x + 146, y + 16, 'Audio ad · 0:15', 7) + t(x + 146, y + 52, 'Nightcap Stories', 20, '#fff', { d: 1, w: 600 }) + wave(x + 146, y + 77, 46, 7.6, 30, 18) + btn(x + 146, y + 104, 110, 20, 'First story free', 8.5) + t(x + w - 18, y + 117, 'Skip in 5', 8.5, MUTE, { a: 'end' }) + t(x + 270, y + 117, 'Your story starts after this', 8, MUTE);
      s += t(x, y + h + (c.m ? 20 : 26), 'Chapters', c.m ? 9 : 13, CREAM, { d: 1, w: 600 });
      ['The last cabin', 'A line of gold', 'Rain on the window', 'The hour between', 'Morning'].forEach(function (n, i) { var yy = y + h + (c.m ? 28 : 36) + i * (c.m ? 26 : 25); s += r(x, yy, w, c.m ? 21 : 20, '#1f0d1f', 6) + t(x + 10, yy + 13.5, (i + 1) + '.  ' + n, c.m ? 7 : 9, CREAM) + t(x + w - 10, yy + 13.5, ['4:10', '5:32', '3:48', '6:05', '4:25'][i], c.m ? 6.5 : 8, MUTE, { a: 'end' }); });
      return s;
    },
    reel: function (c) {
      var s = bar(c), R = c.m ? { x: 0, y: 24, w: 180, h: 346 } : { x: 230, y: 40, w: 180, h: 346 };
      if (!c.m) { ['For you', 'Following', 'Live', 'Couples', 'Stories', 'Top rated'].forEach(function (n, i) { s += t(24, 66 + i * 24, n, 11, i ? MUTE : '#fff', { w: i ? 400 : 600 }); }); s += arrowV(440, 190, -1) + arrowV(440, 220, 1); }
      s += ad(R.x, R.y, R.w, R.h, 'velvet', { label: 'Ad · 0:08', rx: c.m ? 0 : 10, lift: 30, plain: 1 });
      ['♥', '↗', '♪'].forEach(function (n, i) { s += c_(R.x + R.w - 16, R.y + 130 + i * 28, 10, '#0a0309', 'fill-opacity=".5"') + t(R.x + R.w - 16, R.y + 133.5 + i * 28, n, 10, '#fff', { a: 'middle' }); });
      return s + t(R.x + R.w / 2, R.y + R.h - 20, 'Swipe for the next clip', 6.5, CREAM, { a: 'middle' }) + r(R.x + 10, R.y + R.h - 11, R.w - 20, 2.5, '#fff', 1, 'fill-opacity=".3"') + r(R.x + 10, R.y + R.h - 11, (R.w - 20) * 0.35, 2.5, '#9bdb4d', 1);
    },
    floating: function (c) {
      if (c.m) return ''; // off on phones
      var s = article(c, { title: 'Five films for a late night', by: 'Reviews, 22 December' }).s;
      return s + ad(440, 272, 188, 114, 'key', { close: true });
    },
    outstream: function (c) {
      var gy = c.m ? 112 : 142, gh = c.m ? 96 : 214, a = article(c, { title: 'Some doors open late: our review', by: 'Reviews, 22 December', gap: [gy, gh] }), x = a.x, w = a.w;
      return a.s + ad(x, gy, w, gh, 'key', { label: 'Ad · trailer', lift: 9, plain: 1 }) + r(x + 10, gy + gh - 8, w - 20, 2.5, '#fff', 1, 'fill-opacity=".3"') + r(x + 10, gy + gh - 8, (w - 20) * 0.45, 2.5, '#9bdb4d', 1) + rights(x + w - 5, gy + 4, 'Sound off', c.m ? 5 : 6.5);
    },
    thumbs: function (c) { var at = c.m ? { 3: 'club', 6: 'glasses' } : { 2: 'club', 9: 'glasses' }; return tiles(c, function (i, x, y, w, h) { return at[i] && tile(x, y, w, h, at[i]); }); },
    /* one cell of the grid: the picture like its neighbours, then ad label, name, line and link; the rows under it start lower */
    creator: function (c) {
      var cols = c.m ? 2 : 4, x0 = c.m ? 8 : 16, gap = c.m ? 8 : 12, w = ((c.m ? 164 : 608) - gap * (cols - 1)) / cols, h = w * 0.5625, y1 = c.m ? 48 : 66, y2 = y1 + h + (c.m ? 22 : 26), at = c.m ? 0 : 1, x = x0 + at * (w + gap), s = bar(c) + pills(c), id = P + 'clip' + (uid++), i;
      for (i = 0; i < cols; i++) s += thumb(x0 + i * (w + gap), y1, w, h, i) + (i === at ? '' : thumb(x0 + i * (w + gap), y2, w, h, i + cols));
      s += rows(c, { y: y2 + h + (c.m ? 41 : 63) }) + halo(x, y2, w, h, 5) + '<clipPath id="' + id + '">' + r(x, y2, w, h, '#000', 5) + '</clipPath><g clip-path="url(#' + id + ')"><svg x="' + x + '" y="' + y2 + '" width="' + w + '" height="' + h + '" viewBox="0 31 100 56.25">' + pic(0, 0, 100, 100, 'performer', 'mirror') + '</svg></g>';
      var ts = c.m ? 4.8 : 6.5, tw = ts * 9.9, ty = y2 + h - ts - (c.m ? 7 : 9); // the tag under the face, not on it
      s += r(x + 4, ty, tw, ts + 4, '#12040f', (ts + 4) / 2, 'fill-opacity=".76"') + t(x + 4 + tw / 2, ty + ts + 0.6, 'Creator of the day', ts, '#fff', { a: 'middle', w: 600 });
      var b = y2 + h, link = 'See their page', lf = c.m ? 6.8 : 9, ly = b + (c.m ? 32 : 51);
      s += t(x, b + (c.m ? 8.5 : 11.5), 'Ad · Velvet Room', c.m ? 5.6 : 7, MUTE) + t(x, b + (c.m ? 20 : 26), 'Mara Vale', c.m ? 9.5 : 13, '#fff', { d: 1, w: 600 }) + (c.m ? '' : t(x, b + 37.5, 'New films every Friday night', 8, CREAM));
      return s + '<text x="' + x + '" y="' + ly + '" font-size="' + lf + '" font-weight="600" fill="#ff8fb8" text-decoration="underline" style="font-family:Inter,Arial,sans-serif">' + link + '</text>';
    },
    trailer: function (c) {
      return tiles(c, function (i, x, y, w, h) {
        if (i !== (c.m ? 2 : 5)) return;
        var q = c.m ? 6.5 : 10, cx = x + w - q - 5, cy = y + h - q - 10; // in the corner, off the face
        return tile(x, y, w, h, 'key', { label: 'Ad · Preview', extra: c_(cx, cy, q, '#0a0309', 'fill-opacity=".6"') + p('M' + (cx - q * 0.3) + ' ' + (cy - q * 0.45) + 'l' + q * 0.85 + ' ' + q * 0.45 + 'l' + -q * 0.85 + ' ' + q * 0.45 + 'z', '#fff') + r(x + 5, y + h - 6, w - 10, 2, '#fff', 1, 'fill-opacity=".35"') + r(x + 5, y + h - 6, (w - 10) * 0.6, 2, '#9bdb4d', 1) });
      });
    },
    reco: function (c) {
      var s = watch(c).s, y = c.m ? 160 : 312, n = 0;
      s += t(c.m ? 8 : 16, y + 4, 'More like this', c.m ? 9 : 11, CREAM, { d: 1, w: 600 });
      if (c.m) { for (var j = 0; j < 6; j++) { var x = 8 + (j % 2) * 86, yy = y + 12 + Math.floor(j / 2) * 68; s += j === 1 ? tile(x, yy, 78, 44, 'club') : thumb(x, yy, 78, 44, n++); } return s; }
      for (var i = 0; i < 4; i++) s += i === 2 ? tile(16 + i * 108, y + 12, 96, 52, 'club', { sub: false }) : thumb(16 + i * 108, y + 12, 96, 52, i);
      return s;
    },
    interscroller: function (c) {
      var b = c.m ? [112, 192] : [164, 216];
      return tiles(c, null, { skip: function (y, h) { return y + h + 12 > b[0] && y < b[0] + b[1]; } }) + ad(0, b[0], c.W, b[1], 'silk', { rx: 0, label: 'Ad · keep scrolling', plain: 1 });
    },
    search: function (c) {
      var s = bar(c), y = c.m ? 66 : 72;
      if (c.m) s += r(8, 30, 164, 15, '#2b122b', 7.5, 'stroke="#ff5c9d"') + t(17, 40.3, 'late night', 7.5, '#fff') + t(8, 58, '214 results', 6.5, MUTE);
      else s += r(200, 8, 240, 16, '#2b122b', 8, 'stroke="#ff5c9d"') + t(212, 19, 'late night', 8, '#fff') + t(16, 55, 'Results for “late night”', 13, CREAM, { d: 1, w: 600 }) + t(624, 55, '214 videos', 8, MUTE, { a: 'end' });
      return s + rows(c, { y: y, tile: function (i, x, y, w, h) { return i < 2 && tile(x, y, w, h, i ? 'club' : 'key', { label: 'Sponsored' }); } });
    },
    category: function (c) {
      var x = c.m ? 8 : 16, w = c.m ? 164 : 608, y = c.m ? 30 : 42, h = c.m ? 44 : 62;
      return bar(c) + halo(x, y, w, h, 8) + r(x, y, w, h, '#2a0b28', 8) + pic(x + w * 0.55, y, w * 0.45, h, 'slider', 'plum', 8) + r(x + w * 0.55 - 1, y, w * 0.3, h, g('left')) + t(x + (c.m ? 10 : 18), y + (c.m ? 21 : 32), 'Late night', c.m ? 14 : 24, '#fff', { d: 1, w: 600 }) + t(x + (c.m ? 10 : 18), y + (c.m ? 33 : 48), 'presented by Midnight Club', c.m ? 6 : 9, '#ff8fb8', { w: 600 }) + rights(x + w - 5, y + 5, 'Ad', c.m ? 5 : 6.5) +
        rows(c, { y: y + h + 12, tile: function (i, x, y, w, h) { return i === 0 && tile(x, y, w, h, 'club'); } });
    },
    sponsoredtag: function (c) {
      var s = watch(c, { name: 'The late checkout' }).s, y = c.m ? 156 : 308, x = c.m ? 8 : 16, z = c.m ? 6.5 : 8.5, row = 0;
      (c.m ? ['Hotel', 'Couples', '*Red Key Films'] : ['Hotel', 'Couples', 'Late night', '*Hotel · Red Key Films']).forEach(function (n) {
        var on = n[0] === '*', l = on ? 'Ad · ' + n.slice(1) : n, w = wid(l, z) + z * 2, h = z + 8;
        if (x + w > (c.m ? 172 : 436)) { x = 8; row++; }
        var yy = y + row * (h + 5);
        s += (on ? halo(x, yy, w, h, h / 2) : '') + r(x, yy, w, h, '#2b122b', h / 2) + t(x + w / 2, yy + h / 2 + z * 0.36, l, z, on ? CREAM : MUTE, { a: 'middle', w: on ? 600 : 400 }); x += w + 6;
      });
      return s + rest(c, c.m ? 200 : 336, 1);
    },
    threadad: function (c) {
      var x = c.m ? 8 : 60, w = c.m ? 164 : 520, s = bar(c), y = c.m ? 62 : 86, lh = c.m ? 8 : 10;
      s += ft(x, c.m ? 44 : 62, 'Best film for a night in?', c.m ? 11.5 : 19, CREAM, w, { d: 1, w: 600 }) + t(x, c.m ? 54 : 76, 'Forum, 38 replies', c.m ? 6 : 8, '#ff8fb8');
      [['quietstorm', 2], ['*', 0], ['nightowl_77', 2], ['room12', 2], ['velvetfan', 2], ['lateagain', 2]].forEach(function (p_, i) {
        if (y > c.H - 10) return;
        if (p_[0] === '*') {
          var h = c.m ? 92 : 92, q = c.m ? 40 : 72;
          s += card(x, y, w, h) + pic(x + 10, y + 10, q, q, 'trailer', 'key', 7) + tag(x + q + 20, y + 9, 'Ad · Red Key Films', c.m ? 5 : 6.5);
          s += c.m ? t(x + 60, y + 33, 'Some doors', 9.5, '#fff', { d: 1, w: 600 }) + t(x + 60, y + 44, 'open late', 9.5, '#fff', { d: 1, w: 600 }) + t(x + 10, y + 63, 'New film, out Friday', 6.5, MUTE) + btn(x + 10, y + 70, w - 20, 14, 'Watch trailer', 7) : t(x + 92, y + 44, 'Some doors open late', 17, '#fff', { d: 1, w: 600 }) + t(x + 92, y + 58, 'New film, out Friday', 8.5, MUTE) + btn(x + 92, y + 66, 86, 17, 'Watch trailer', 8);
          y += h + (c.m ? 10 : 12); return;
        }
        var hh = c.m ? 46 : 54;
        s += r(x, y, w, hh, '#1a0a1a', 8) + c_(x + 16, y + 16, 8, g('n' + (i % 4)), 'stroke="#4a2145"') + t(x + 30, y + 14, p_[0], c.m ? 7 : 9, CREAM, { w: 600 }) + t(x + 30, y + 22.5, (i + 2) + ' h ago', c.m ? 5.5 : 6.5, MUTE);
        for (var k = 0; k < 2; k++) s += r(x + 30, y + 29 + k * lh, (w - 44) * (k ? 0.6 : 0.95), 3.4, '#3d1f3a', 1.7);
        y += hh + (c.m ? 8 : 10);
      });
      return s;
    },
    /* the site's message, then its own videos as tiles, then one marked ad, as the unit draws them */
    removed: function (c) {
      var s = bar(c), x = c.m ? 8 : 16, w = c.m ? 78 : 143, h = c.m ? 44 : 80, gap = c.m ? 8 : 12, y = c.m ? 82 : 118, cols = c.m ? 2 : 4;
      s += t(x, c.m ? 43 : 60, 'This video was removed', c.m ? 12 : 20, CREAM, { d: 1, w: 600 }) + t(x, c.m ? 54 : 76, 'It is no longer on this site.', c.m ? 6.5 : 9, MUTE) + t(x, c.m ? 75 : 108, 'Maybe you were looking for:', c.m ? 8.5 : 12, CREAM, { w: 600 });
      ['City lights', 'Rooftop at dusk', 'The slow train', 'Room 214'].forEach(function (n, i) { var X = x + (i % cols) * (w + gap), Y = y + Math.floor(i / cols) * 62; s += thumb(X, Y, w, h, i + 1, false) + t(X, Y + h + (c.m ? 9 : 13), n, c.m ? 6.8 : 9, CREAM); });
      return s + (c.m ? ad(15, 214, 150, 125, 'key', { plain: 1 }) : ad(200, 232, 240, 152, 'key', { plain: 1 }));
    },
    photoviewer: function (c) {
      var s = r(0, 0, c.W, c.H, '#070207'), x = c.m ? 10 : 190, w = c.m ? 160 : 260, y = c.m ? 60 : 44, h = c.m ? 240 : 300;
      s += t(c.m ? 10 : 20, c.m ? 24 : 26, '8 / 24', c.m ? 8 : 10, CREAM) + closeX(c.W - 18, 20, 8);
      if (!c.m) s += thumb(-60, 74, 210, 240, 2, false) + thumb(490, 74, 210, 240, 0, false) + r(0, 60, 640, 270, '#070207', 0, 'fill-opacity=".55"') + arrow(168, 194, -1) + arrow(472, 194, 1);
      s += ad(x, y, w, h, 'silk', { label: 'Ad · picture 8', plain: 1 }) + t(c.W / 2, y + h + (c.m ? 16 : 18), 'Swipe for the next picture', c.m ? 7 : 9, MUTE, { a: 'middle' });
      for (var i = 0; i < 7; i++) s += c_(c.W / 2 - 24 + i * 8, y + h + (c.m ? 28 : 32), 2, i === 3 ? PINK : '#4a2145');
      return s;
    },
    pick: function (c) {
      var s, lab = 'Pick · Live cam';
      if (c.m) return watch(c).s + ad(8, 158, 164, 108, 'velvet', { label: lab, plain: 1 }) + rest(c, 278, 1);
      s = watch(c, { side: false }).s + ad(452, 44, 172, 204, 'velvet', { label: lab, plain: 1 });
      return s + t(452, 264, 'Picked for this scene', 7.5, MUTE) + side(274, 3) + rest(c, 314, 1);
    },
    /* the cover left; label, title, both lengths, price and button right, as the unit draws it */
    house: function (c) {
      if (c.m) return tiles(c) + r(0, 322, 180, 48, '#12040f') + card(8, 328, 164, 36) + t(16, 343, 'Our newsletter', 9, '#fff', { d: 1, w: 600 }) + t(16, 355, 'New films, every Friday.', 6, CREAM) + btn(112, 337, 42, 18, 'Join', 7.5) + t(164, 338, '×', 9, MUTE, { a: 'middle' });
      var s = watch(c, { name: 'One more song', time: '9:40' }).s + card(16, 306, 420, 88) + pic(24, 314, 112, 72, '', 'door', 6);
      return s + ft(152, 338, 'Go premium', 17, '#fff', 160, { d: 1, w: 600 }) + t(152, 356, 'No ads, full quality.', 8.5, CREAM) + t(152, 369, 'Every film from its first day.', 8.5, CREAM) + btn(326, 338, 94, 24, 'See the plans', 8.5) + rest(c, 404, 2);
    },
    /* one ad space of the site, before and after: left empty by its network, then with our ad over it */
    zonefill: function (c) {
      function gap(x, y, w, h) { return r(x, y, w, h, '#170a17', 4, 'stroke="#6b3a63" stroke-dasharray="4 3"') + t(x + w / 2, y + h / 2 - 1, 'Ad space', c.m ? 8 : 10, MUTE, { a: 'middle', w: 600 }) + t(x + w / 2, y + h / 2 + (c.m ? 9 : 12), 'left empty by its network', c.m ? 6 : 7.5, MUTE, { a: 'middle' }); }
      function word(x, y, s) { return t(x, y, s, c.m ? 7.5 : 9, CREAM, { w: 600 }); }
      if (c.m) return watch(c).s + word(24, 164, 'Before') + gap(24, 169, 132, 62) + word(24, 245, 'After') + ad(24, 250, 132, 110, 'glasses', { plain: 1, rx: 4 });
      return watch(c, { side: false }).s + word(452, 54, 'Before') + gap(452, 60, 172, 143) + word(452, 222, 'After') + ad(452, 228, 172, 143, 'glasses', { plain: 1, rx: 4 }) + rest(c, 314, 1);
    },
    /* the end of a grid page: the site's page numbers, then our ad and the big button to the next page */
    endpage: function (c) {
      var m = c.m, end = m ? 180 : 270, q = m ? 13 : 18, gap = m ? 4 : 6, n = ['1', '2', '3', '4', '5', '›'], x = (c.W - n.length * q - (n.length - 1) * gap) / 2, y = m ? 184 : 280;
      var s = bar(c) + pills(c) + rows(c, { y: m ? 48 : 66, skip: function (top) { return top > end - 30; } });
      n.forEach(function (k, i) { var on = i === 1, px = x + i * (q + gap); s += r(px, y, q, q, on ? PINK : '#2b122b', 4) + t(px + q / 2, y + q / 2 + (m ? 2.4 : 3), k, m ? 7 : 9, on ? '#fff' : MUTE, { a: 'middle', w: 600 }); });
      s += m ? ad(8, 210, 164, 82, 'key', { plain: 1 }) + btn(30, 310, 120, 20, 'Next page ›', 9) : ad(72, 314, 344, 62, 'key', { plain: 1 }) + btn(440, 328, 128, 34, 'Next page ›', 13);
      [0, 1, 2, 3].forEach(function (i) { s += r((m ? 20 : 170) + i * (m ? 37 : 80), m ? 352 : 389, m ? 28 : 60, 3, '#331a31', 1.5); });
      return s;
    },
    premiere: function (c) {
      var m = c.m, out = m, x = m ? 8 : 16, y = m ? 156 : 306, w = m ? 164 : 420, h = m ? 104 : 88, pw = m ? 54 : 50, ph = m ? 81 : 72, tx = x + pw + (m ? 17 : 22), end = x + w - (m ? 8 : 14);
      var s = watch(c, { name: 'The late checkout', time: '8:05' }).s + card(x, y, w, h) + pic(x + 8, y + (m ? 11 : 8), pw, ph, '', 'glasses', 5);
      s += t(tx, y + (m ? 17 : 17), 'Ad · Red Key Films', m ? 5.5 : 7, MUTE) + t(tx, y + (m ? 29 : 30), out ? 'New film · Out now' : 'New film · Out on 14 February', m ? 6.8 : 9, '#ff8fb8', { w: 600 }) + ft(tx, y + (m ? 43 : 47), 'The Night Ferry', m ? 11 : 15, '#fff', end - tx, { d: 1, w: 600 });
      if (m) s += t(tx, y + 54, 'The last boat of the', 6.2, CREAM) + t(tx, y + 62, 'season, and who took it.', 6.2, CREAM) + btn(tx, y + 72, end - tx, 18, 'See the film', 7.5);
      else s += t(tx, y + 60, 'The last boat of the season, and who took it.', 8, CREAM) + btn(tx, y + 66, 84, 16, 'Add to calendar', 7.5) + btn(tx + 92, y + 66, 78, 16, 'See the trailer', 7.5, true);
      return s + rest(c, m ? 274 : 404, 2);
    },
    /* desktop: on a category page, above the videos. Phone: under a video */
    freefilm: function (c) {
      var m = c.m, x = m ? 8 : 16, y = m ? 156 : 68, w = m ? 164 : 420, h = m ? 110 : 112, pw = m ? 54 : 64, ph = m ? 81 : 96, tx = x + pw + (m ? 17 : 24), end = x + w - (m ? 8 : 14), q = end - tx;
      var s = (m ? watch(c, { name: 'The late checkout', time: '8:05' }).s : bar(c) + pills(c)) + card(x, y, w, h) + pic(x + 8, y + (m ? 14 : 8), pw, ph, '', 'window', 5);
      s += t(tx, y + (m ? 17 : 18), 'Ad · Red Key Films', m ? 5.5 : 7.5, MUTE) + ft(tx, y + (m ? 29 : 33), 'Free to watch until 31 January', m ? 6.8 : 10, '#ff8fb8', q, { w: 600 }) + ft(tx, y + (m ? 43 : 52), 'Room for the night', m ? 11 : 16, '#fff', q, { d: 1, w: 600 });
      if (m) s += t(tx, y + 54, '95 min', 6.2, CREAM) + t(tx, y + 62.5, 'No payment card needed', 6.2, CREAM) + t(tx, y + 71, 'E-mail address needed', 6.2, CREAM);
      else s += t(tx, y + 67, '95 min · No payment card needed · E-mail address needed', 8, CREAM) + t(tx, y + 79, 'Two guests, one key, and a clerk who saw nothing.', 8, MUTE);
      s += btn(tx, y + (m ? 80 : 87), m ? q : 134, 18, 'Watch it at Red Key Films', m ? 6 : 8.5);
      return s + (m ? rest(c, 280, 2) : rows(c, { y: 196 }));
    },
    /* four covers of one studio's films, the last with how many more; the count, the titles, one price with its day */
    filmbundle: function (c) {
      var m = c.m, x = m ? 8 : 452, y = m ? 156 : 44, w = m ? 164 : 172, k = 8, q = w - 2 * k, px = x + k, py = y + (m ? 15 : 19), gap = 4, cw = (q - 3 * gap) / 4, ch = cw * 1.5, b = py + ch, lx = px + 3 * (cw + gap);
      var s = watch(c, { side: false }).s + card(x, y, w, ch + (m ? 97 : 122), 12) + t(px, y + (m ? 10.5 : 13), 'Ad · Red Key Films', m ? 5.8 : 7.5, MUTE);
      ['glasses', 'window', 'moon', 'plum'].forEach(function (a, i) { s += pic(px + i * (cw + gap), py, cw, ch, '', a, 4); });
      s += r(lx, py, cw, ch, '#12040f', 4, 'fill-opacity=".66"') + t(lx + cw / 2, py + ch / 2 + 4, '+6', 12, '#fff', { a: 'middle', w: 600 });
      s += ft(px, b + (m ? 14 : 18), 'The Night Collection', m ? 11 : 14, '#fff', q, { d: 1, w: 600 }) + t(px, b + (m ? 25 : 32), '10 films, one payment', m ? 7.5 : 9.5, '#ff8fb8', { w: 600 });
      s += t(px, b + (m ? 35 : 45), 'The Night Ferry · Room 12 ·', m ? 6.2 : 8, CREAM) + t(px, b + (m ? 43 : 55), 'Late checkout · Red Key · +6', m ? 6.2 : 8, CREAM);
      s += t(px, b + (m ? 56 : 71), '€24.90', m ? 9 : 11.5, '#fff', { w: 600 }) + t(px + (m ? 33 : 42), b + (m ? 56 : 71), '· price read on 22 Dec', m ? 5.8 : 7.5, MUTE) + btn(px, b + (m ? 61 : 78), q, m ? 14 : 18, 'See the bundle', m ? 7 : 8.5);
      return s + (m ? rest(c, 316, 2) : side(238, 3) + rest(c, 312, 1));
    },
    lookaround: function (c) {
      var m = c.m, x = m ? 8 : 452, y = m ? 156 : 44, w = m ? 164 : 172, k = 8, q = w - 2 * k, px = x + k, py = y + (m ? 15 : 19), ph = q * 9 / 16, b = py + ph, cy = py + ph / 2;
      var s = watch(c, { side: false }).s + card(x, y, w, ph + (m ? 87 : 108), 12) + t(px, y + (m ? 10.5 : 13), 'Ad · Glass House VR', m ? 5.8 : 7.5, MUTE) + pic(px, py, q, ph, 'photo', 'window', 7);
      [[px + 13, 1], [px + q - 13, -1]].forEach(function (a) { s += c_(a[0], cy, 9, '#12040f', 'fill-opacity=".72"') + p('M' + (a[0] + 2 * a[1]) + ' ' + (cy - 4) + 'l' + -4 * a[1] + ' 4 ' + 4 * a[1] + ' 4', 'none', 'stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"'); });
      s += r(px + q / 2 - 42, b - 19, 84, 14, '#12040f', 7, 'fill-opacity=".8"') + t(px + q / 2, b - 9.5, 'Drag to look around', 7, '#fff', { a: 'middle', w: 600 });
      s += ft(px, b + (m ? 14 : 18), 'The glass house', m ? 11 : 14, '#fff', q, { d: 1, w: 600 }) + t(px, b + (m ? 25 : 32), 'VR film · 52 min', m ? 7.5 : 9.5, '#ff8fb8', { w: 600 }) + t(px, b + (m ? 35 : 44), 'Plays on Orbit One, Visor 2', m ? 6.2 : 7.8, CREAM);
      s += t(px, b + (m ? 47 : 59), '€19.90', m ? 9 : 11.5, '#fff', { w: 600 }) + t(px + (m ? 33 : 42), b + (m ? 47 : 59), '· price read on 2 Jan', m ? 5.8 : 7.5, MUTE) + btn(px, b + (m ? 52 : 66), q, m ? 14 : 18, 'See the film', m ? 7 : 8.5);
      return s + (m ? rest(c, 342, 2) : side(256, 3) + rest(c, 312, 1));
    },
    episode: function (c) {
      var m = c.m, w = m ? 150 : 196, x = m ? 15 : 412, y = m ? 62 : 42, k = m ? 7 : 8, pw = w - 2 * k, px = x + k, py = y + (m ? 17 : 19), ph = m ? 228 : 290, cx = px + pw / 2, h = ph + (m ? 47 : 51), f = m ? 6.8 : 10, lh = m ? 9 : 14;
      var s = bar(c) + t(m ? 10 : 24, m ? 42 : 66, 'The night train', m ? 13 : 22, CREAM, { d: 1, w: 600 }) + (m ? '' : t(24, 82, 'Chapter 3', 9, '#ff8fb8'));
      (m ? ['The corridor was empty when the lights'] : ['The corridor was empty when the lights went low. She found the last', 'cabin by the sound of a record, and a thin line of gold under the', 'door. “You are late,” said the voice inside. She smiled, and', 'knocked anyway.', '', 'Rain ran sideways down the window. He poured two glasses and', 'left one on the sill, where the city lights could get at it. “Next', 'stop is an hour away,” he said.', '', 'She sat down to hear the story, and let the coffee go cold.', 'Outside, the stations went by unread.', '', 'The record ended. Neither of them got up to turn it over, and', 'for a while there was only the sound of the rails.', '', '“Tell me the rest,” she said.']).forEach(function (l, i) { s += t(m ? 10 : 24, (m ? 54 : 106) + i * lh, l, m ? f : 11, '#dcc0d2', { more: 'opacity=".9"' }); });
      s += card(x, y, w, h, 12) + t(px, y + (m ? 11.5 : 13), 'Ad · Red Key Films', m ? 6 : 7.5, MUTE) + pic(px, py, pw, ph, '', 'door', 7);
      if (m) s += tag(px + 6, py + 6, 'Episode 1 of 8', 6) + r(cx - 36, py + 86, 72, 30, '#12040f', 15, 'fill-opacity=".86" stroke="#ff8fb8" stroke-width=".8"') + p('M' + (cx - 25) + ' ' + (py + 95.5) + 'l9 5.5-9 5.5z', '#fff') + t(cx - 9, py + 99.5, 'Play', 9, '#fff', { w: 600 }) + t(cx - 9, py + 108.5, '45 seconds', 6, CREAM);
      else {
        var sx = px + pw - 17, sy = py + 17, b = py + ph;
        s += c_(sx, sy, 11, '#12040f', 'fill-opacity=".8"') + p('M' + (sx - 6) + ' ' + (sy - 2.2) + 'h3l4-3.6v11.6l-4-3.6h-3z', '#fff') + p('M' + (sx + 3) + ' ' + (sy - 3) + 'c2 1.8 2 4.2 0 6', 'none', 'stroke="#fff" stroke-width="1.3" stroke-linecap="round"');
        s += tag(px + 7, b - 25, '0:18 / 0:45', 7) + r(px, b - 3, pw, 3, '#fff', 0, 'fill-opacity=".3"') + r(px, b - 3, pw * 0.4, 3, PINK, 0);
      }
      s += t(px, py + ph + (m ? 13 : 15), 'Room 12', m ? 10 : 13, '#fff', { d: 1, w: 600 }) + t(px, py + ph + (m ? 23 : 27), 'A series in 8 short episodes', m ? 6.2 : 8, MUTE);
      return s;
    },
    fullversion: function (c) {
      var s = watch(c, { name: 'The late checkout, scene 1', time: '6:00' }).s, x = c.m ? 8 : 16, y = c.m ? 156 : 308, w = c.m ? 164 : 420, h = c.m ? 98 : 84, pw = c.m ? 46 : 48, tx = x + pw + (c.m ? 18 : 22);
      s += card(x, y, w, h) + pic(x + 9, y + 9, pw, c.m ? 69 : 66, 'trailer', 'key', 5);
      if (c.m) s += t(tx, y + 15, 'Ad · Red Key Films', 5.5, MUTE) + t(tx, y + 28, 'The late checkout', 10, '#fff', { d: 1, w: 600 }) + t(tx, y + 39, 'You are watching a 6 min', 6.5, CREAM) + t(tx, y + 48, 'clip. The full film is', 6.5, CREAM) + t(tx, y + 57, '32 min.', 6.5, CREAM) + t(tx, y + 69, '€9.99', 7.5, '#fff', { w: 600 }) + btn(tx, y + 75, 88, 15, 'See the full film', 7);
      else s += t(tx, y + 19, 'Ad · Red Key Films', 7, MUTE) + t(tx, y + 37, 'The late checkout', 15, '#fff', { d: 1, w: 600 }) + t(tx, y + 52, 'You are watching a 6 min clip. The full film is 32 min.', 8.5, CREAM) + t(tx, y + 69, '€9.99', 9.5, '#fff', { w: 600 }) + btn(x + w - 112, y + h - 28, 100, 19, 'See the full film', 8.5);
      return s + rest(c, c.m ? 268 : 404, 1);
    },
    /* the site's own download step: its button, its message, then one marked offer */
    /* a gallery page with 12 photos, and under them the set of 80 they are from */
    fullset: function (c) {
      var m = c.m, s = bar(c), cols = m ? 4 : 6, x0 = m ? 8 : 16, W = m ? 164 : 608, gap = m ? 5 : 8, w = (W - (cols - 1) * gap) / cols, h = m ? 46 : 116, y0 = m ? 48 : 62, i;
      var arts = ['window', 'moon', 'glasses', 'mirror', 'door', 'oil', 'headphones', 'plum', 'moon', 'window', 'mirror', 'glasses'];
      s += t(x0, y0 - (m ? 9 : 11), 'City lights', m ? 9 : 12, CREAM, { w: 600 }) + t(x0 + W, y0 - (m ? 9 : 11), '12 photos', m ? 6.5 : 8.5, MUTE, { a: 'end' });
      for (i = 0; i < 12; i++) s += pic(x0 + (i % cols) * (w + gap), y0 + Math.floor(i / cols) * (h + gap), w, h, '', arts[i], 4);
      var y = y0 + (12 / cols) * (h + gap) + (m ? 6 : 6), x = m ? 8 : 90, q = m ? 164 : 460, k = m ? 104 : 76, pw = m ? 46 : 42, tx = x + pw + (m ? 18 : 22);
      s += card(x, y, q, k) + pic(x + 9, y + 9, pw, m ? 69 : 58, '', 'window', 5);
      if (m) s += t(tx, y + 15, 'Ad · Red Key Photos', 5.5, MUTE) + t(tx, y + 28, 'City lights', 10, '#fff', { d: 1, w: 600 }) + t(tx, y + 39, 'You are looking at 12', 6.5, CREAM) + t(tx, y + 48, 'photos of a set of 80.', 6.5, CREAM) + t(tx, y + 61, '€14.90', 7.5, '#fff', { w: 600 }) + t(tx, y + 71, 'price read on 27 Dec', 5.8, MUTE) + btn(tx, y + 80, 88, 15, 'See the full set', 7);
      else s += t(tx, y + 17, 'Ad · Red Key Photos', 7, MUTE) + t(tx, y + 34, 'City lights', 15, '#fff', { d: 1, w: 600 }) + t(tx, y + 48, 'You are looking at 12 photos of a set of 80.', 8.5, CREAM) + t(tx, y + 64, '€14.90', 9.5, '#fff', { w: 600 }) + t(tx + 40, y + 64, 'price read on 27 Dec', 7.5, MUTE) + btn(x + q - 112, y + k - 28, 100, 19, 'See the full set', 8.5);
      return s + (m ? rest(c, y + k + 10, 2) : '');
    },
    download: function (c) {
      var m = c.m, x = m ? 8 : 16, s = bar(c), A = AD.silk, y = m ? 34 : 46, tw = m ? 56 : 104, th = m ? 32 : 58, tx = x + tw + (m ? 8 : 14), pw = m ? 164 : 312, ph = m ? 92 : 176, py = m ? 138 : 168, by = m ? 78 : 118, bw = m ? 92 : 124, bh = m ? 19 : 24;
      s += pic(x, y, tw, th, 'player', 'door', 5) + t(tx, y + (m ? 14 : 26), 'The late checkout', m ? 9.5 : 16, '#fff', { w: 600 }) + t(tx, y + (m ? 25 : 42), '9 min · HD', m ? 6.4 : 9, MUTE);
      s += r(x, by, bw, bh, '#3a1c39', 5) + t(x + bw / 2, by + bh / 2 + (m ? 2.7 : 3.4), 'Download HD', m ? 7.6 : 9.5, CREAM, { a: 'middle', w: 600 }) + (m ? t(x, 114, 'Your download is starting', 8, '#fff', { w: 600 }) + t(x, 125, 'the-late-checkout-hd', 6.4, MUTE) : t(x + bw + 14, by + 10.5, 'Your download is starting', 10.5, '#fff', { w: 600 }) + t(x + bw + 14, by + 22, 'the-late-checkout-hd', 8, MUTE));
      s += card(x, py, pw, ph + (m ? 32 : 46)) + pic(x + 5, py + 5, pw - 10, ph - 5, A.slot, A.art, 7) + tag(x + 10, py + 10, 'Advertisement', m ? 6 : 8) + t(x + 10, py + ph + (m ? 14 : 20), A.head, m ? 11 : 16, '#fff', { d: 1, w: 600 }) + t(x + 10, py + ph + (m ? 24 : 35), A.brand + ' · ' + A.sub, m ? 6.2 : 9, MUTE);
      return s + (m ? rest(c, 276, 2) : side(46, 6));
    },
    /* the evening's scheduled shows, the soonest first; the calendar button has its words on a wide card */
    tonight: function (c) {
      var m = c.m, x = m ? 8 : 16, y = m ? 34 : 46, w = m ? 164 : 420, top = m ? 36 : 48, rh = m ? 41 : 48, q = m ? 31 : 36, px = m ? 7 : 12;
      var L = [['20:30', 'Mara Vale', 'Lights down', 'mirror'], ['21:00', 'Juno by Night', 'Late-night talk', 'moon'], ['22:15', 'The Velvet Hour', 'Slow jazz', 'headphones'], ['23:00', 'Madame Candle', 'Candlelight', 'oil'], ['Sat 00:30', 'Miss Midnight', 'After hours', 'glasses']], h = top + L.length * rh + (m ? 4 : 6);
      var s = bar(c) + card(x, y, w, h) + t(x + px, y + (m ? 13 : 17), 'Ad · Velvet Room', m ? 6 : 8, MUTE) + t(x + px, y + (m ? 28 : 37), 'Live tonight', m ? 12.5 : 17, '#fff', { d: 1, w: 600 }) + t(x + px + (m ? 73 : 98), y + (m ? 28 : 37), '(your time)', m ? 6.8 : 9, MUTE);
      L.forEach(function (l, i) {
        var Y = y + top + i * rh, tx = x + px + q + (m ? 7 : 12), cx = x + w - px - (m ? 25 : 104), cw = m ? 25 : 104, ch = m ? 25 : 27, cy = Y + (rh - ch) / 2, ix = cx + (m ? 6.5 : 11), iy = cy + ch / 2 - 6;
        s += r(x + px, Y, w - 2 * px, 0.8, LINE) + pic(x + px, Y + (rh - q) / 2, q, q, 'tonight' + i, l[3], 5);
        s += m ? t(tx, Y + 13, l[0], 7.8, '#ff8fb8', { w: 600 }) + t(tx, Y + 23.5, l[1], 8.6, '#fff', { w: 600 }) + t(tx, Y + 32.5, l[2], 6.4, MUTE)
          : t(tx, Y + rh / 2 + 4, l[0], 11.5, '#ff8fb8', { w: 600 }) + t(tx + 66, Y + rh / 2 - 1.5, l[1], 11.5, '#fff', { w: 600 }) + t(tx + 66, Y + rh / 2 + 11, l[2], 8.5, MUTE);
        s += r(cx, cy, cw, ch, 'none', 6, 'stroke="#ff8fb8" stroke-opacity=".7"') + p('M' + ix + ' ' + (iy + 2) + 'h12v9.5h-12zM' + ix + ' ' + (iy + 4.8) + 'h12M' + (ix + 3) + ' ' + iy + 'v3M' + (ix + 9) + ' ' + iy + 'v3M' + (ix + 6) + ' ' + (iy + 6.2) + 'v4M' + (ix + 4) + ' ' + (iy + 8.2) + 'h4', 'none', 'stroke="' + CREAM + '" stroke-width="1" stroke-linecap="round"') + (m ? '' : t(ix + 17, cy + 16.6, 'Add to calendar', 8.5, CREAM, { w: 600 }));
      });
      return s + (m ? rest(c, y + h + 14, 1) : side(46, 6) + rest(c, y + h + 16, 2));
    },
    /* the home page: a row of the site's own videos from one studio, the last tile is the studio's. Phone: the row pushed to its end */
    studioshelf: function (c) {
      var m = c.m, by = 'Ad · Presented by Red Key Films', id = P + 'shelf', y = m ? 124 : 180, w = m ? 70 : 91, h = Math.round(w * 0.5625), gap = m ? 8 : 12, x0 = m ? 172 - 6 * w - 5 * gap : 16, ty = y + (m ? 16 : 20), last = x0 + 5 * (w + gap);
      var s = bar(c) + pills(c) + rows(c, { y: m ? 48 : 66, skip: function (v) { return v > (m ? 60 : 80); } });
      s += t(m ? 8 : 16, y + (m ? 8 : 10), by, m ? 7.5 : 10.5, CREAM, { w: 600 }) + '<clipPath id="' + id + '">' + r(m ? 8 : 0, ty - 4, m ? 172 : 640, h + 34, '#000') + '</clipPath><g clip-path="url(#' + id + ')">';
      ['Room twelve', 'The night train', 'Rain on the glass', 'Two tickets', 'The late checkout'].forEach(function (n, i) { var x = x0 + i * (w + gap); s += thumb(x, ty, w, h, i + 1, false) + ft(x, ty + h + (m ? 9 : 12), n, m ? 7 : 8.5, CREAM, w, { w: 600 }); });
      s += halo(last, ty, w, h, 5) + pic(last, ty, w, h, '', 'key', 5) + ft(last, ty + h + (m ? 9 : 12), 'More at Red Key Films', m ? 7 : 8.5, '#ff8fb8', w, { w: 600, more: 'text-decoration="underline"' }) + '</g>';
      return s + rows(c, { y: ty + h + (m ? 24 : 34), tile: null });
    },
    /* one brand in all three places: the band, the card by the player, one thumbnail of the grid */
    brandday: function (c) {
      var m = c.m, A = AD.key, x = m ? 8 : 16, w = m ? 164 : 608, y = m ? 31 : 40, h = m ? 24 : 38, lw = m ? 34 : 64, by = 'Presented by ' + A.brand, s = bar(c);
      s += halo(x, y, w, h, 6) + r(x, y, w, h, CARD, 6) + r(x + 5, y + 5, lw, h - 10, '#ffc27a', 3) + t(x + 5 + lw / 2, y + h / 2 + (m ? 2.6 : 4.2), 'RED KEY', m ? 7 : 12, '#2a0820', { d: 1, a: 'middle', w: 600 });
      s += m ? t(x + lw + 11, y + 14.4, by, 7, CREAM, { w: 600 }) + t(x + w - 6, y + 14.2, 'Ad', 6, MUTE, { a: 'end' })
        : t(x + lw + 17, y + 17, 'Opening night', 13, '#fff', { d: 1, w: 600 }) + t(x + lw + 17, y + 29, by, 8.5, MUTE) + btn(x + w - 126, y + 9.5, 92, 19, A.cta, 8.8) + t(x + w - 10, y + 22, 'Ad', 8, MUTE, { a: 'end' });
      var py = y + h + (m ? 8 : 12), pw = m ? 164 : 298, ph = m ? 84 : 168, ay = m ? py + ph + 8 : py, ax = m ? x : x + pw + 12, ah = m ? 88 : 168;
      s += pic(x, py, pw, ph, 'player', 'door', 5) + r(x, py + ph - 14, pw, 14, '#0a0309', 0, 'fill-opacity=".5"') + r(x + 18, py + ph - 8, pw - 28, 2, '#fff', 1, 'fill-opacity=".3"') + r(x + 18, py + ph - 8, (pw - 28) * 0.3, 2, PINK, 1) + p('M' + (x + 7) + ' ' + (py + ph - 10.5) + 'l6 3.5-6 3.5z', '#fff');
      s += ad(ax, ay, pw, ah, 'key', { head: 'Opening night', sub: by, cta: A.cta }) + (m ? t(ax + 10, ay + 29, by, 5.8, CREAM) : '');
      return s + rows(c, { y: ay + ah + (m ? 10 : 16), tile: function (i, tx, ty, tw, th) { return i === (m ? 1 : 2) && tile(tx, ty, tw, th, 'key', { head: 'Some doors open late', by: by }); } });
    },
    /* desktop: the demo being played, a sliding picture puzzle. Phone: the card before the tap */
    /* four games between two rows of the site's videos; on a phone the row scrolls sideways */
    gamesrow: function (c) {
      var m = c.m, s = bar(c), x = m ? 8 : 16, W = m ? 164 : 608, y = m ? 104 : 158, h = m ? 142 : 164, w = m ? 70 : 141, gap = m ? 5 : 8, ph = m ? 50 : 70, i;
      var list = [['key', 'The seven keys', 'In the browser · Android', 'Free, with purchases', 'Night Latch Games'], ['moon', 'Moon harbour', 'In the browser', 'Free', 'Lantern Play'], ['oil', 'Candle maze', 'Windows', '€9.99', 'Night Latch Games'], ['window', 'Lights out', 'In the browser · Windows', '€4.99, with purchases', 'Quiet Pixel']];
      if (m) list.splice(2, 1); // a Windows game is not shown on a phone
      if (m) { for (i = 0; i < 4; i++) s += thumb(8 + (i % 2) * 86, i < 2 ? 34 : y + h + 12, 78, 44, i); s += rest(c, y + h + 78, 4); }
      else for (i = 0; i < 12; i++) s += thumb(16 + (i % 4) * 155, i < 4 ? 46 : y + h + 14 + (Math.floor(i / 4) - 1) * 106, 143, 80, i);
      s += card(x, y, W, h) + t(x + 10, y + (m ? 15 : 19), 'Games', m ? 10 : 14, '#fff', { d: 1, w: 600 }) + t(x + W - 10, y + (m ? 14 : 18), 'Ad', m ? 6 : 7.5, MUTE, { a: 'end' });
      var id = P + 'gr', row = '';
      list.forEach(function (o, k) {
        var X = x + 10 + k * (w + gap), Y = y + (m ? 22 : 28), T = Y + ph, q = w - 12;
        if (X > x + W) return;
        row += r(X, Y, w, m ? 98 : 122, '#2b122b', 6, 'stroke="#4a2145"') + pic(X + 1, Y + 1, w - 2, ph, '', o[0], 5) + ft(X + 6, T + (m ? 11 : 14), o[1], m ? 7.5 : 10, '#fff', q, { w: 600 }) + ft(X + 6, T + (m ? 20 : 25), o[2], m ? 5.6 : 7.4, MUTE, q) + ft(X + 6, T + (m ? 31 : 36.5), o[3], m ? 6.6 : 8.4, '#ff8fb8', q, { w: 600 }) + ft(X + 6, T + (m ? 41 : 47), o[4], m ? 5.6 : 7, MUTE, q);
      });
      s += '<clipPath id="' + id + '">' + r(x + 1, y + 1, W - 2, h - 2, '#000', 9) + '</clipPath><g clip-path="url(#' + id + ')">' + row + '</g>';
      return s + (m ? t(x + 10, y + 134, 'Prices from the shops, read on 28 Dec', 5.5, MUTE) : t(x + 10, y + 159, 'Prices from the shops, read on 28 Dec', 6.8, MUTE));
    },
    gamedemo: function (c) {
      var m = c.m, x = m ? 8 : 16, y = m ? 34 : 46, w = m ? 164 : 420, h = m ? 177 : 300, fx = x + (m ? 6 : 10), fy = y + (m ? 17 : 22), fw = w - (m ? 12 : 20), fh = m ? 100 : 208, ty = fy + fh;
      var s = bar(c) + card(x, y, w, h) + t(fx, fy - (m ? 5.5 : 7.5), 'Ad · Night Latch Games', m ? 6 : 8, MUTE);
      if (m) s += pic(fx, fy, fw, fh, 'game', 'key', 6) + r(fx + 14, fy + fh - 27, fw - 28, 18, '#12040f', 9, 'fill-opacity=".86" stroke="#ff8fb8" stroke-width=".8"') + p('M' + (fx + 25) + ' ' + (fy + fh - 21.5) + 'l6 3.6-6 3.6z', '#fff') + t(fx + fw / 2 + 6, fy + fh - 15.4, 'Try the game · 60 seconds', 7, '#fff', { a: 'middle', w: 600 });
      else {
        /* where each piece of the picture lies now: two pieces to go */
        var at = [0, 1, 2, 3, 4, 8, 6, 5, null], tw = 84, th = 47.25, gx = fx + (fw - 3 * tw - 6) / 2, gy = fy + 25;
        s += t(x + w - 36, fy - 7.5, '42 s', 8.5, CREAM, { a: 'end', w: 600 }) + p('M' + (x + w - 21) + ' ' + (fy - 14) + 'l7 7m0-7l-7 7', 'none', 'stroke="' + CREAM + '" stroke-width="1.5" stroke-linecap="round"');
        s += r(fx, fy, fw, fh, '#160619', 6) + t(fx + fw / 2, fy + 16, 'Put the picture back to open the door', 9, CREAM, { a: 'middle', w: 600 }) + r(gx - 5, gy - 5, 3 * tw + 16, 3 * th + 16, '#2b122b', 6);
        at.forEach(function (k, i) {
          var X = gx + (i % 3) * (tw + 3), Y = gy + Math.floor(i / 3) * (th + 3);
          if (k === null) s += r(X, Y, tw, th, '#12040f', 3);
          else s += '<svg x="' + X + '" y="' + Y + '" width="' + tw + '" height="' + th + '" viewBox="' + (k % 3) * 160 / 3 + ' ' + Math.floor(k / 3) * 30 + ' ' + 160 / 3 + ' 30">' + ART.key() + '</svg>' + r(X, Y, tw, th, 'none', 3, 'stroke="#ff8fb8" stroke-opacity=".45" stroke-width=".8"');
        });
        s += t(fx + fw / 2, fy + fh - 8, '14 moves', 8, MUTE, { a: 'middle' });
      }
      s += t(fx, ty + (m ? 15 : 20), 'The Locked Suite', m ? 11.5 : 15, '#fff', { d: 1, w: 600 }) + t(fx, ty + (m ? 26 : 34), m ? 'One hotel, twelve rooms, one key.' : 'One hotel, twelve rooms, one key. A puzzle for grown-ups.', m ? 6.8 : 8.5, MUTE);
      s += m ? btn(fx, ty + 34, fw, 17, 'See the full game', 7.5) : btn(fx, ty + 41, 112, 19, 'See the full game', 8.5);
      return s + (m ? rest(c, 225, 1) : side(46, 6) + rest(c, 362, 2));
    },
    /* desktop: the sample plays. Phone: it is over, the button plays it again and the link is there */
    voicesample: function (c) {
      var m = c.m, x = m ? 8 : 16, y = m ? 157 : 310, w = m ? 164 : 420, h = m ? 60 : 72, q = h - (m ? 14 : 16), px = x + (m ? 7 : 8), py = y + (m ? 7 : 8), cx = px + q / 2, cy = py + q / 2, k = m ? 13 : 16, tx = px + q + (m ? 8 : 14), end = x + w - (m ? 8 : 14);
      var s = watch(c, { paused: true, at: 0.62, time: '4:51' }).s + card(x, y, w, h) + pic(px, py, q, q, '', 'moon', 8) + c_(cx, cy, k, '#12040f', 'fill-opacity=".86" stroke="#ff8fb8" stroke-width=".8"');
      s += m ? p('M' + (cx - 3.6) + ' ' + (cy - 5.6) + 'l9.6 5.6-9.6 5.6z', '#fff') : r(cx - 5.5, cy - 6.5, 4, 13, '#fff', 1) + r(cx + 1.5, cy - 6.5, 4, 13, '#fff', 1);
      s += t(tx, y + (m ? 14 : 19), 'Ad · Nightcap Stories', m ? 6 : 8, MUTE) + ft(tx, y + (m ? 26 : 37), 'The last train home', m ? 9.5 : 14, '#fff', end - tx, { d: 1, w: 600 });
      if (m) s += btn(tx, y + 34, end - tx, 17, 'Hear more at Nightcap', 7);
      else s += t(tx, y + 54, '0:12', 9, CREAM, { w: 600 }) + r(tx, y + 60, end - tx, 3, '#fff', 1.5, 'fill-opacity=".22"') + r(tx, y + 60, (end - tx) * 0.4, 3, PINK, 1.5);
      return m ? s + rest(c, 228, 3) : s;
    },
    /* desktop: a deal card with its code open. Phone: the offer's own page, after the scan. The code is a real one: https://plummyads.com */
    onphone: function (c) {
      if (c.m) {
        return r(0, 0, c.W, c.H, g('page')) + r(0, 0, c.W, 30, '#1a0a1a') + r(10, 8, c.W - 20, 15, '#2b122b', 7.5) + t(c.W / 2, 18, 'midnightclub.example', 6.8, CREAM, { a: 'middle' }) + pic(0, 30, c.W, 150, 'slider', 'plum', 0) + r(0, 30, c.W, 150, g('up')) +
          t(c.W / 2, 208, 'Midnight Club', 8, '#ff8fb8', { a: 'middle', w: 600 }) + t(c.W / 2, 232, '7 nights free', 20, '#fff', { d: 1, a: 'middle', w: 600 }) + t(c.W / 2, 248, 'Then €9.99 a month. Cancel any time.', 7, MUTE, { a: 'middle' }) + btn(20, 264, c.W - 40, 26, 'Start my free week', 10) + t(c.W / 2, 310, 'Opened with the code on the computer', 6.6, MUTE, { a: 'middle' });
      }
      var x = 452, y = 44, w = 172, q = 100, qx = x + (w - q) / 2, qy = y + 171, k = 84 / 25;
      var s = watch(c, { side: false }).s + card(x, y, w, 296) + pic(x + 6, y + 6, w - 12, 80, 'slider', 'plum', 7) + tag(x + 11, y + 11, 'Ad · Midnight Club', 6.5) + t(x + 12, y + 105, '7 nights free', 16, '#fff', { d: 1, w: 600 }) + t(x + 12, y + 117, 'Then €9.99 a month', 7.5, MUTE) + btn(x + 12, y + 125, w - 24, 17, 'Take a bite', 8);
      s += r(x + 12, y + 151, 6.5, 11, 'none', 1.5, 'stroke="' + CREAM + '" stroke-width="1.1"') + r(x + 14.2, y + 159, 2.1, 1, CREAM) + '<text x="' + (x + 23) + '" y="' + (y + 160) + '" font-size="8.5" font-weight="600" fill="' + CREAM + '" text-decoration="underline" style="font-family:Inter,Arial,sans-serif">Open on your phone</text>';
      s += r(qx, qy, q, q, '#fff', 6) + '<g transform="translate(' + (qx + 8) + ' ' + (qy + 8) + ') scale(' + k + ')" shape-rendering="crispEdges">' + p(CODE, '#000') + '</g>' + t(x + w / 2, qy + q + 14, 'Scan this with your phone’s camera.', 7.2, CREAM, { a: 'middle' });
      return s + side(350, 1) + rest(c, 314, 2);
    },
    dealcard: function (c) {
      var x = c.m ? 8 : 452, y = c.m ? 158 : 44, w = c.m ? 164 : 172, h = c.m ? 126 : 196, ih = c.m ? 0 : 84, s = watch(c, { side: false }).s + card(x, y, w, h);
      if (c.m) s += pic(x + 10, y + 10, 40, 40, 'slider', 'plum', 7) + tag(x + 58, y + 10, 'Ad · Midnight Club', 5.2) + t(x + 58, y + 37, '7 nights free', 11.5, '#fff', { d: 1, w: 600 }) + t(x + 58, y + 48, 'Then €9.99 a month', 6, MUTE);
      else s += pic(x + 6, y + 6, w - 12, ih, 'slider', 'plum', 7) + tag(x + 11, y + 11, 'Ad · Midnight Club', 6.5) + t(x + 12, y + 109, '7 nights free', 16, '#fff', { d: 1, w: 600 }) + t(x + 12, y + 121, 'Then €9.99 a month', 7.5, MUTE);
      var cy = c.m ? y + 60 : y + 130;
      s += r(x + 12, cy, w - 24, 20, '#2b122b', 6, 'stroke="#ff8fb8" stroke-dasharray="3 2"') + t(x + 22, cy + 13.5, 'RIPE7', 9.5, '#fff', { w: 600, more: 'letter-spacing="1.5"' }) + t(x + w - 20, cy + 13, 'Copy', 7.5, '#ff8fb8', { a: 'end', w: 600 });
      s += btn(x + 12, cy + 25, w - 24, c.m ? 15 : 17, 'Take a bite', c.m ? 7 : 8) + t(x + w / 2, cy + (c.m ? 52 : 56), 'Ends 31 December', 6.5, MUTE, { a: 'middle' });
      return s + (c.m ? rest(c, 298, 2) : side(254, 3) + rest(c, 314, 2));
    },
    /* what the trial costs and what comes after it in one size; card and cancel, the two buttons, the day it ends */
    trialcard: function (c) {
      var m = c.m, x = m ? 8 : 452, y = m ? 156 : 44, w = m ? 164 : 172, k = 8, px = x + k, q = w - 2 * k, py = y + (m ? 15 : 19), pw = m ? 40 : 46, ph = m ? 53 : 66, tx = px + pw + 8, tw = x + w - k - tx, b = py + ph, f = m ? 8 : 9, bh = m ? 14 : 18;
      var s = watch(c, { side: false }).s + card(x, y, w, ph + (m ? 91 : 113), 12) + t(px, y + (m ? 10.5 : 13), 'Ad · Night Pass', m ? 5.8 : 7.5, MUTE) + pic(px, py, pw, ph, '', 'moon', 5);
      s += ft(tx, py + (m ? 9 : 11), 'All films, no ads', m ? 9 : 11, '#fff', tw, { d: 1, w: 600 }) + t(tx, py + (m ? 23 : 28), '7 days for €1.00', f, '#ff8fb8', { w: 600 });
      s += t(tx, py + (m ? 35 : 43), 'Then €29.95 a', f, '#ff8fb8', { w: 600 }) + t(tx, py + (m ? 45 : 54), 'month, until you', f, '#ff8fb8', { w: 600 }) + t(tx, py + (m ? 55 : 65), 'cancel', f, '#ff8fb8', { w: 600 });
      s += t(px, b + (m ? 14 : 16), 'A payment card is needed', m ? 6.2 : 7.8, CREAM) + t(px, b + (m ? 23 : 27), 'How to cancel', m ? 6.2 : 7.8, CREAM, { more: 'text-decoration="underline"' }) + t(x + w - k, b + (m ? 23 : 27), 'price read on 22 Dec', m ? 5.8 : 7, MUTE, { a: 'end' });
      s += btn(px, b + (m ? 29 : 35), q, bh, 'Start the trial', m ? 7 : 8.5) + btn(px, b + (m ? 47 : 58), q, bh, 'Remind me before it renews', m ? 6.8 : 8, true) + t(px, b + (m ? 70 : 87), 'Starting today, it ends on 30 December', m ? 5.8 : 7, MUTE);
      return s + (m ? rest(c, 312, 2) : side(238, 3) + rest(c, 312, 1));
    },
    livestrip: function (c) {
      var s = watch(c).s, y = c.m ? 158 : 308, n = c.m ? 3 : 4, w = c.m ? 76 : 98, h = c.m ? 58 : 60, arts = [['curtain', 'livetile'], ['mirror', 'room2'], ['moon', 'room3'], ['glasses', 'room4']], ins = '';
      s += t(c.m ? 8 : 16, y + 5, 'Live now, like this video', c.m ? 8.5 : 11, CREAM, { d: 1, w: 600 }) + (c.m ? t(172, y + 5, 'Ad', 6, MUTE, { a: 'end' }) : t(436, y + 5, 'Ad · Velvet Room', 7, MUTE, { a: 'end' }));
      for (var i = 0; i < n; i++) { var x = (c.m ? 8 : 16) + i * (w + (c.m ? 8 : 9.3)); if (x + w > 180 && c.m) { ins += pic(x, y + 13, 180 - x + 6, h, arts[i][1], arts[i][0], 5); continue; } ins += halo(x, y + 13, w, h, 5) + pic(x, y + 13, w, h, arts[i][1], arts[i][0], 5) + tag(x + 3, y + 16, '● LIVE', 5, true) + ft(x, y + h + (c.m ? 23 : 24), ['Mara', 'Jules', 'Noor', 'Sasha'][i] + ' · ' + ['1.2k', '840', '610', '400'][i], c.m ? 6.5 : 7.5, CREAM, w, { w: 600 }); }
      return s + ins + (c.m ? rest(c, 262, 3) : '');
    },
    nearby: function (c) {
      return tiles(c, function (i, x, y, w, h) {
        if (i !== (c.m ? 2 : 5)) return;
        var H = h + (c.m ? 15 : 16), px = x + (c.m ? 11 : 17), k = c.m ? 0.75 : 1.15;
        return card(x, y, w, H, 6) + '<g transform="translate(' + px + ' ' + (y + (c.m ? 7 : 10)) + ') scale(' + k + ')">' + p('M0 22c-7-8-9-11-9-15a9 9 0 0 1 18 0c0 4-2 7-9 15z', g('cta')) + c_(0, 7, 3.2, CARD) + '</g>' + btn(x + 8, y + H - (c.m ? 19 : 30), w - 16, c.m ? 13 : 18, 'Join free', c.m ? 6.5 : 8) +
          (c.m ? t(x + 23, y + 13, 'Singles', 8.5, '#fff', { d: 1, w: 600 }) + t(x + 23, y + 22, 'in Berlin', 8.5, '#fff', { d: 1, w: 600 }) + t(x + 23, y + 32, 'Ad · Two Glasses', 5.8, MUTE)
            : t(x + 34, y + 22, 'Singles in Berlin', 12, '#fff', { d: 1, w: 600 }) + t(x + 34, y + 35, 'Ad · Two Glasses, dating', 7.5, MUTE));
      });
    },
    quality: function (c) {
      var q = watch(c, { dim: true, paused: true, at: 0.2 }), B = q.B, s = q.s, w = c.m ? 146 : 230, h = c.m ? 78 : 128, x = B.x + (B.w - w) / 2, y = B.y + (c.m ? 4 : 30), k = c.m ? 0.62 : 1;
      s += card(x, y, w, h) + closeX(x + w - 10, y + 10, c.m ? 4.5 : 6) + t(x + w / 2, y + 24 * k + 1, 'Watch in 1080p, free', c.m ? 9 : 14, '#fff', { d: 1, a: 'middle', w: 600 }) + btn(x + 12, y + 36 * k, w - 24, c.m ? 14 : 22, 'Watch a short ad', c.m ? 6.5 : 9);
      var oy = y + (c.m ? 41 : 66); s += r(x + 12, oy, w - 24, c.m ? 22 : 34, '#2b122b', 6) + pic(x + 15, oy + 3, c.m ? 16 : 28, c.m ? 16 : 28, 'slider', 'plum', 4) + t(x + (c.m ? 36 : 52), oy + (c.m ? 9 : 14), 'Ad · Midnight Club', c.m ? 5 : 7, '#ff8fb8', { w: 600 }) + t(x + (c.m ? 36 : 52), oy + (c.m ? 17 : 26), 'or 7 nights free in 4K', c.m ? 6 : 8.5, CREAM);
      s += t(x + w / 2, y + h - (c.m ? 5 : 10), 'Not now', c.m ? 5.5 : 8, MUTE, { a: 'middle' });
      var y2 = c.m ? 152 : 304, n = ['480p', '720p', '1080p', '4K'], qw = c.m ? 36 : 44; if (c.m) y2 = 154;
      n.forEach(function (l, i) { var xx = (c.m ? 8 : 16) + i * (qw + 6); s += (i === 2 ? halo(xx, y2, qw, 15, 7.5) : '') + r(xx, y2, qw, 15, i === 2 ? PINK : '#2b122b', 7.5) + t(xx + qw / 2, y2 + 10.3, l, 7.5, i === 2 ? '#fff' : MUTE, { a: 'middle', w: 600 }); });
      return s + rest(c, c.m ? 180 : 330, 3);
    },
    notice: function (c) {
      var w = c.m ? 164 : 260, h = c.m ? 48 : 62, x = c.m ? 8 : 370, y = c.m ? 28 : 40, q = h - 16;
      return tiles(c) + card(x, y, w, h, 12) + pic(x + 8, y + 8, q, q, 'dating', 'glasses', 8) + t(x + q + 16, y + (c.m ? 14 : 18), 'Ad · Two Glasses', c.m ? 5.5 : 7, '#ff8fb8', { w: 600 }) + t(x + q + 16, y + (c.m ? 27 : 35), 'Up late too?', c.m ? 10.5 : 15, '#fff', { d: 1, w: 600 }) + t(x + q + 16, y + (c.m ? 38 : 49), 'Dating for night owls', c.m ? 6.5 : 8.5, MUTE) + closeX(x + w - 12, y + 12, c.m ? 5 : 6);
    },
    survey: function (c) {
      var w = c.m ? 164 : 280, h = c.m ? 96 : 112, x = c.m ? 8 : 346, y = c.m ? 266 : 276, s = tiles(c) + card(x, y, w, h, 12) + t(x + 12, y + 17, 'Ad · one question', c.m ? 6 : 7.5, '#ff8fb8', { w: 600 }) + closeX(x + w - 13, y + 13, 5.5) + ft(x + 12, y + (c.m ? 34 : 40), 'Have you heard of', c.m ? 10 : 15, '#fff', w - 24, { d: 1, w: 600 }) + ft(x + 12, y + (c.m ? 46 : 57), 'Midnight Club?', c.m ? 10 : 15, '#fff', w - 24, { d: 1, w: 600 }), bw = (w - 24 - 12) / 3;
      ['Yes', 'No', 'Not sure'].forEach(function (n, i) { s += btn(x + 12 + i * (bw + 6), y + (c.m ? 56 : 69), bw, c.m ? 16 : 20, n, c.m ? 7 : 9, i > 0); });
      return s + t(x + 12, y + h - 9, 'Anonymous, one tap', c.m ? 5.8 : 7, MUTE);
    },
    exit: function (c) {
      var w = c.m ? 164 : 400, h = c.m ? 222 : 226, x = (c.W - w) / 2, y = c.m ? 74 : 88, s = tiles(c) + veil(c) + card(x, y, w, h, 14) + t(x + 14, y + (c.m ? 23 : 27), 'Before you go', c.m ? 12 : 17, '#fff', { d: 1, w: 600 }) + closeX(x + w - 16, y + 17, 6.5);
      if (c.m) { for (var i = 0; i < 4; i++) { var tx = x + 12 + (i % 2) * 74, ty = y + 34 + Math.floor(i / 2) * 68; s += i === 3 ? tile(tx, ty, 66, 40, 'glasses') : thumb(tx, ty, 66, 40, i); } return s + btn(x + 12, y + h - 46, w - 24, 18, 'Keep watching', 8) + t(x + w / 2, y + h - 12, 'Leave', 7, MUTE, { a: 'middle' }); }
      for (var j = 0; j < 4; j++) s += thumb(x + 14 + (j % 2) * 116, y + 42 + Math.floor(j / 2) * 78, 106, 54, j);
      return s + ad(x + 250, y + 42, 136, 140, 'glasses', { plain: 1 }) + btn(x + 14, y + h - 30, 222, 20, 'Keep watching', 9) + t(x + 318, y + h - 16, 'Leave', 8.5, MUTE, { a: 'middle' });
    },
    display: function (c) {
      if (c.m) return watch(c).s + ad(15, 158, 150, 125, 'club') + rest(c, 296, 1);
      return watch(c, { side: false }).s + ad(452, 44, 172, 143, 'glasses', { plain: 1 }) + ad(484, 202, 108, 190, 'velvet') + ad(16, 318, 420, 52, 'club');
    },
    footer: function (c) {
      if (c.m) return watch(c).s + ad(15, 158, 150, 125, 'velvet', { label: 'Ad 1 of 3', plain: 1 }) + [0, 1, 2].map(function (i) { return c_(82 + i * 8, 294, 2.2, i ? '#4a2145' : PINK); }).join('') + rest(c, 304, 1);
      return watch(c).s + ['velvet', 'club', 'silk'].map(function (k, i) { return ad(16 + i * 143, 308, 134, 84, k); }).join('');
    },
    sticky: function (c) { return tiles(c) + (c.m ? r(0, 322, 180, 48, '#12040f') + ad(8, 328, 164, 36, 'club', { close: true }) : r(0, 334, 640, 66, '#12040f') + ad(84, 341, 472, 52, 'club', { close: true })); },
    topsticky: function (c) { return bar(c) + rows(c, { y: c.m ? 72 : 108 }) + (c.m ? r(0, 24, 180, 42, '#12040f') + ad(8, 28, 164, 33, 'glasses', { close: true }) : r(0, 32, 640, 68, '#12040f') + ad(84, 40, 472, 52, 'glasses', { close: true })); },
    rail: function (c) { return c.m ? '' : tiles(c, null, { cols: 3, w: 470 }) + ad(504, 44, 120, 342, 'velvet'); },
    corner: function (c) { return tiles(c) + (c.m ? ad(72, 284, 100, 78, 'moon', { close: true }) : ad(462, 270, 166, 118, 'moon', { close: true, plain: 1 })); },
    interstitial: function (c) { return tiles(c) + veil(c) + (c.m ? ad(10, 36, 160, 300, 'velvet', { close: true }) + t(90, 355, 'Continue to the site ›', 7.5, CREAM, { a: 'middle' }) : ad(150, 40, 340, 312, 'velvet', { close: true }) + t(320, 376, 'Continue to the site ›', 10, CREAM, { a: 'middle' })); },
    underimage: function (c) { return set(c).s + (c.m ? ad(8, 256, 164, 60, 'silk') : ad(150, 290, 340, 56, 'silk')); },
    inimage: function (c) { var q = set(c), F = q.F, h = c.m ? 38 : 48; return q.s + ad(F.x + 8, F.y + F.h - h - 8, F.w - 16, h, 'silk', { close: true }) + (c.m ? t(8, 262, 'Rooftops, windows, rain', 7, MUTE) + r(8, 274, 150, 3.4, '#3d1f3a', 1.7) + r(8, 283, 120, 3.4, '#3d1f3a', 1.7) + r(8, 292, 138, 3.4, '#3d1f3a', 1.7) : t(150, 298, 'Rooftops, windows, rain', 9, MUTE) + r(150, 310, 300, 4, '#3d1f3a', 2) + r(150, 321, 250, 4, '#3d1f3a', 2)); },
    gallerybreak: function (c) { var q = set(c, { art: function (F) { return ad(F.x, F.y, F.w, F.h, 'nightcap', { label: 'Ad · swipe to continue', rx: c.m ? 0 : 6, plain: 1 }); } }); return q.s + (c.m ? r(8, 262, 150, 3.4, '#3d1f3a', 1.7) + r(8, 271, 120, 3.4, '#3d1f3a', 1.7) : t(150, 300, 'Rooftops, windows, rain', 9, MUTE) + r(150, 312, 300, 4, '#3d1f3a', 2) + r(150, 323, 250, 4, '#3d1f3a', 2)); },
    skin: function (c) {
      if (c.m) return '';
      var s = bar(c) + pic(0, 32, 640, 368, 'skin', 'curtain', 0) + r(0, 32, 640, 368, '#1a0614', 0, 'fill-opacity=".35"');
      var up = PIC.skin ? 46 : 0; /* with a picture the words sit above the faces */
      s += '<g transform="translate(0 -' + up + ')">'; [60, 580].forEach(function (x) { s += neon(p('M' + x + ' 96c-5-8-17-5-17 4 0 8 10 13 17 19 7-6 17-11 17-19 0-9-12-12-17-4z', 'none', 'stroke="#ff8fb8" stroke-width="2.2"')) + t(x, 160, 'Velvet', 19, '#fff', { d: 1, a: 'middle', w: 600 }) + t(x, 180, 'Room', 19, '#fff', { d: 1, a: 'middle', w: 600 }) + t(x, 202, 'Opening night', 8.5, CREAM, { a: 'middle' }) + t(x, 215, 'Friday, 21:00', 8.5, CREAM, { a: 'middle' }) + btn(x - 38, 230, 76, 20, 'Come in', 9); }); s += '</g>';
      return s + tag(6, 38, 'Ad', 6.5) + r(120, 32, 400, 368, '#12060f') + rows(c, { x: 132, w: 376, cols: 3, y: 46 }) + halo(2, 34, 116, 364, 0) + halo(522, 34, 116, 364, 0);
    },
    ask: function (c) {
      var x = c.m ? 8 : 452, y = c.m ? 156 : 44, w = c.m ? 164 : 172, h = c.m ? 206 : 344, s = watch(c, { side: false }).s + r(x, y, w, h, CARD, 10, 'stroke="#4a2145"') + t(x + 10, y + 17, '✦ Ask afterdark', c.m ? 9 : 11, '#fff', { d: 1, w: 600 });
      s += bubble(x + w - 104, y + 25, 96, 'More films like this?', 6.6, true) + t(x + 10, y + 56, 'Three slow, late-night picks:', 7, CREAM);
      var tw = (w - 28) / 2, th = c.m ? 38 : 44; s += thumb(x + 10, y + 62, tw, th, 1, false) + thumb(x + 18 + tw, y + 62, tw, th, 2, false);
      var ay = y + 62 + th + 10, ah = h - (62 + th + 10) - 32;
      return s + ad(x + 10, ay, w - 20, Math.min(ah, 130), 'key', { label: 'Sponsored answer', plain: 1 }) + r(x + 10, y + h - 24, w - 20, 16, '#2b122b', 8) + t(x + 19, y + h - 13.4, 'Ask a question…', 7, MUTE) + (c.m ? '' : t(x + 10, ay + 146, 'Ask next', 7, MUTE) + bubble(x + 10, ay + 152, 78, 'Only new films', 6.6, true) + bubble(x + 10, ay + 174, 88, 'Something shorter', 6.6, true) + rest(c, 314, 1));
    },
    aicompanion: function (c) {
      var w = c.m ? 168 : 224, h = c.m ? 216 : 240, x = c.m ? 6 : 404, y = c.m ? 148 : 152, s = tiles(c) + (c.m ? veil(c) : '') + card(x, y, w, h, 14);
      s += r(x, y, w, 34, '#3a1240', 14) + r(x, y + 20, w, 14, '#3a1240') + pic(x + 9, y + 6, 22, 22, 'showreminder', 'moon', 11) + t(x + 38, y + 16, 'Luna, an AI character', c.m ? 8 : 9.5, '#fff', { w: 600 }) + t(x + 38, y + 26, 'Ad · Moonlit AI', 6.5, '#ff8fb8') + closeX(x + w - 13, y + 17, 5.5);
      s += bubble(x + 10, y + 46, c.m ? 118 : 138, 'Still awake? Me too, always.', c.m ? 6.8 : 8) + bubble(x + w - 98, y + 72, 88, 'Tell me a story', c.m ? 7.5 : 8, true) + bubble(x + 10, y + 98, c.m ? 128 : 156, 'A train. Rain. One cabin left…', c.m ? 7 : 8.3);
      return s + r(x + 10, y + h - 78, w - 20, 18, '#2b122b', 9) + t(x + 20, y + h - 66, 'Write a message…', 7.5, MUTE) + t(x + w / 2, y + h - 44, '1 of 3 free messages', 7, MUTE, { a: 'middle' }) + btn(x + 10, y + h - 30, w - 20, 19, 'Keep talking on Moonlit', 8.5);
    },
    stories: function (c) {
      if (c.m) {
        var s = bar(c) + ad(0, 24, 180, 346, 'moon', { rx: 0, label: 'Ad · 0:06', lift: 14, plain: 1 }).replace(tag(4, 28, 'Ad · 0:06', 7), '');
        for (var i = 0; i < 5; i++) s += r(8 + i * 33.6, 30, 30, 2.5, '#fff', 1, i < 2 ? '' : 'fill-opacity=".35"') + (i === 2 ? r(8 + i * 33.6, 30, 16, 2.5, '#9bdb4d', 1) : '');
        return s + pic(8, 39, 20, 20, 'showreminder', 'moon', 10) + t(33, 47.5, 'Moonlit AI', 8, '#fff', { w: 600 }) + t(33, 56, 'Ad · 0:06', 6, CREAM) + closeX(166, 48, 6);
      }
      var ss = bar(c), arts = [['moon', 'showreminder'], ['mirror', 'performer'], ['window', 'creator3'], ['door', 'creator4'], ['glasses', 'creator5'], ['headphones', 'creator6'], ['oil', 'creator7'], ['curtain', 'creator8']];
      ['Moonlit AI', 'Mara', 'Jules', 'Noor', 'Sasha', 'Rio', 'Wren', 'Alex'].forEach(function (n, j) { var cx = 54 + j * 76; ss += (j ? '<circle cx="' + cx + '" cy="74" r="27" fill="none" stroke="#7a2268" stroke-width="2"/>' : halo(cx - 28, 46, 56, 56, 28)) + pic(cx - 23.5, 50.5, 47, 47, arts[j][1], arts[j][0], 23.5) + t(cx, 114, n, 8, j ? CREAM : '#ff8fb8', { a: 'middle', w: j ? 400 : 600 }); });
      return ss + tag(68, 43, 'Ad', 6.5) + rows(c, { y: 128 });
    },
    rewarded: function (c) {
      var q = watch(c, { dim: true, paused: true, at: 0.1 }), B = q.B, w = c.m ? 156 : 270, h = c.m ? 74 : 118, x = B.x + (B.w - w) / 2, y = B.y + (c.m ? 6 : 38), z = c.m ? 7 : 9.5, bw = (w - 32) / 2, bh = c.m ? 16 : 24;
      return q.s + card(x, y, w, h) + tag(x + 8, y + 7, 'Ad offer', c.m ? 5 : 6.5) + t(x + w / 2, y + (c.m ? 31 : 46), 'One short ad, 30 min of HD', c.m ? 9.5 : 16, '#fff', { d: 1, a: 'middle', w: 600 }) + t(x + w / 2, y + (c.m ? 42 : 62), 'Your choice. Nothing is locked.', c.m ? 6 : 8.5, MUTE, { a: 'middle' }) + btn(x + 12, y + h - bh - (c.m ? 8 : 14), bw, bh, 'Watch ad', z) + btn(x + 20 + bw, y + h - bh - (c.m ? 8 : 14), bw, bh, 'No thanks', z, true) + rest(c, c.m ? 158 : 314, 2);
    },
    discreet: function (c) {
      return tiles(c, function (i, x, y, w, h) {
        if (i !== (c.m ? 3 : 2) && i !== (c.m ? 6 : 9)) return;
        var A = AD[i === 3 || i === 2 ? 'silk' : 'velvet'];
        return halo(x, y, w, h, 5) + '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"><g filter="' + g('soft') + '">' + pic(-8, -8, w + 16, h + 16, A.slot, A.art, 0) + '</g></svg>' + r(x, y, w, h, '#1a0614', 5, 'fill-opacity=".35"') + tag(x + 4, y + 4, 'Ad', c.m ? 5 : 6) + t(x + w / 2, y + h / 2 + 4, 'Tap to show', c.m ? 8 : 11, '#fff', { a: 'middle', w: 600 }) + ft(x, y + h + (c.m ? 8.5 : 11), A.brand, c.m ? 6.8 : 8.5, CREAM, w, { w: 600 });
      }) + (c.m ? r(110, 9, 38, 12, PINK, 6) + t(126, 17.3, 'Discreet', 5.8, '#fff', { a: 'middle', w: 600 }) + c_(142, 15, 3.6, '#fff') : r(530, 41, 94, 16, PINK, 8) + t(540, 52, 'Discreet mode', 8, '#fff', { w: 600 }) + c_(615, 49, 5.4, '#fff'));
    },
    /* desktop: one kind left out. Phone: two, and the report buttons under them */
    aboutad: function (c) {
      var m = c.m, w = m ? 164 : 336, h = m ? 204 : 284, x = (c.W - w) / 2, y = m ? 112 : 58, k = m ? 11 : 18, f = m ? 6.6 : 9, end = x + w - k, on = m ? [0, 1] : [0];
      var s = tiles(c, function (i, tx, ty, tw, th) { return i === (m ? 1 : 4) ? tile(tx, ty, tw, th, 'glasses') : undefined; }) + veil(c) + card(x, y, w, h, 14);
      s += t(x + k, y + (m ? 20 : 28), 'About this ad', m ? 11.5 : 17, '#fff', { d: 1, w: 600 }) + closeX(end - 5, y + (m ? 16 : 22), m ? 5.5 : 7);
      y += m ? 34 : 48;
      s += t(x + k, y, 'Advertiser: Two Glasses', f, CREAM, { w: 600 }) + t(x + k, y + f * 1.6, 'Paid by: Night Owl Media', f, CREAM);
      y += f * 3.4;
      s += t(x + k, y, 'Here because of this page, your country and device.', m ? 5.4 : f, MUTE) + t(x + k, y + f * 1.5, 'Not because of what you watched before.', m ? 5.4 : f, MUTE);
      y += m ? 26 : 34;
      s += t(x + k, y, 'Show me fewer', m ? 8 : 11, '#fff', { w: 600 }); y += m ? 6 : 9;
      var px = x + k, ph = m ? 15 : 21, pf = m ? 6.2 : 8.8;
      ['Live cams', 'Dating', 'AI companions', 'Games', 'Shops', 'Films and creators'].forEach(function (n, i) {
        var pw = wid(n, pf) + (m ? 12 : 20);
        if (px + pw > end) { px = x + k; y += ph + (m ? 4 : 6); }
        s += btn(px, y, pw, ph, n, pf, on.indexOf(i) < 0); px += pw + (m ? 4 : 6);
      });
      y += ph + (m ? 11 : 16);
      s += ft(x + k, y, 'Kept only in this browser, for 30 days, never sent', m ? 5.8 : 8, MUTE, end - x - k);
      y += m ? 17 : 26;
      s += t(x + k, y, 'Report this ad', m ? 8 : 11, '#fff', { w: 600 }); y += m ? 6 : 9;
      ['Misleading or a scam', 'Offensive', 'It covers the page', 'It plays sound by itself'].forEach(function (n, i) {
        var bw = (end - x - k - (m ? 4 : 8)) / 2;
        s += btn(x + k + (i % 2) * (bw + (m ? 4 : 8)), y + Math.floor(i / 2) * (ph + (m ? 4 : 6)), bw, ph, n, m ? 5.4 : 8.8, true);
      });
      return s;
    },
    /* the same page in two visits: with a sponsored thumbnail and a band, and with neither; the site's videos close the places */
    withoutads: function (c) {
      var m = c.m, w = m ? 164 : 296, h = m ? 146 : 318, cols = m ? 2 : 3, gap = m ? 8 : 10, k = m ? 6 : 10, tw = (w - 2 * k - (cols - 1) * gap) / cols, th = tw * 0.56, step = th + (m ? 18 : 22), top = m ? 14 : 22, s = r(0, 0, c.W, c.H, g('page'));
      function page(x, y, ads) {
        var q = r(0, 0, w, h, CARD) + r(0, 0, w, top, '#2b122b') + t(k, top * 0.7, 'afterdark', m ? 7.5 : 11, CREAM, { d: 1, w: 600 }), py = top + (m ? 6 : 10), n = 0, bh = m ? 32 : 58;
        for (var i = 0; i < cols * 4; i++) {
          var col = i % cols, tx = k + col * (tw + gap);
          if (i && !col) { py += step; if (ads && i === cols) { py += m ? 5 : 2; q += ad(k, py, w - 2 * k, bh, 'glasses', { plain: 1, rx: 4 }); py += bh + (m ? 8 : 12); } }
          q += ads && i === 1 ? tile(tx, py, tw, th, 'key', { head: 'Some doors open late', by: 'Red Key' }) : thumb(tx, py, tw, th, n++);
        }
        return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '">' + q + '</svg>' + r(x, y, w, h, 'none', 3, 'stroke="' + (ads ? '#ff5c9d' : LINE) + '"');
      }
      [['4 visits in 5', 'with ads', 1], ['1 visit in 5', 'without our ads', 0]].forEach(function (o, i) {
        var x = m ? 8 : 16 + i * 312, y = m ? 26 + i * 182 : 52;
        s += t(x, y - (m ? 8 : 14), o[0], m ? 11 : 17, '#fff', { d: 1, w: 600 }) + t(x + w, y - (m ? 8 : 14), o[1], m ? 7.5 : 11, o[2] ? '#ff8fb8' : CREAM, { a: 'end', w: 600 }) + page(x, y, o[2]);
      });
      return s + (m ? '' : t(320, 389, 'The site compares the two groups in its own statistics', 9, MUTE, { a: 'middle' }));
    },
    dco: function (c) {
      var x = c.m ? 8 : 452, y = c.m ? 158 : 44, w = c.m ? 164 : 172, h = c.m ? 122 : 158, s = watch(c, { side: false }).s + ad(x, y, w, h, 'glasses', { head: 'Berlin, 23:40', sub: 'The bars are full. So are we.', plain: 1 });
      y += h + 14; s += t(x, y, 'Why this one', 7.5, MUTE); var cx = x;
      ['Berlin', 'Late night', 'Couples'].forEach(function (n) { var ww = wid(n, 6.5) + 12; s += r(cx, y + 6, ww, 13, '#2b122b', 6.5, 'stroke="#ff8fb8" stroke-width=".7"') + t(cx + ww / 2, y + 14.8, n, 6.5, CREAM, { a: 'middle' }); cx += ww + 5; });
      y += 34; s += t(x, y, 'The same campaign, other moments', 7.5, MUTE);
      [['plum', 'slider', 'Noon'], ['moon', 'showreminder', 'Sunday'], ['window', 'photo', 'Rain']].forEach(function (a, i) { var ww = (w - 16) / 3, hh = c.m ? 23 : 44; s += pic(x + i * (ww + 8), y + 7, ww, hh, a[1], a[0], 5) + t(x + i * (ww + 8) + ww / 2, y + hh + 17, a[2], 7, CREAM, { a: 'middle' }); });
      return s + (c.m ? '' : side(328, 2) + rest(c, 314, 3));
    },
    shopscene: function (c) {
      var s = watch(c).s, y = c.m ? 160 : 308, n = c.m ? 4 : 4, x = c.m ? 8 : 16;
      s += t(x, y + 5, 'Shop the scene', c.m ? 9 : 11, CREAM, { d: 1, w: 600 }) + t(c.m ? 172 : 436, y + 5, 'Ad · Silk &amp; Candle', c.m ? 6 : 7, MUTE, { a: 'end' });
      if (c.m) { for (var i = 0; i < n; i++) s += good(8 + (i % 2) * 86, y + 14 + Math.floor(i / 2) * 96, 78, 88, i); return s + halo(4, y + 10, 172, 192, 10); }
      for (var j = 0; j < n; j++) s += good(20 + j * 104, y + 15, 98, 68, j);
      return s + halo(16, y + 11, 420, 76, 8);
    },
    /* a photo of a set, a still life on silk: three dots, the candle's product open */
    shopphoto: function (c) {
      var m = c.m, F0, pts, s = set(c, { art: function (F) {
        F0 = F;
        var k = m ? 1.5 : 2.1, id = P + 'sp', base = F.y + F.h * (m ? 0.86 : 0.88), at = function (fx, d) { return '<g transform="translate(' + (F.x + F.w * fx) + ' ' + (base - 22 * k) + ') scale(' + k + ')">' + '<ellipse cx="0" cy="22" rx="17" ry="3" fill="#1a0518" opacity=".55"/>' + d + '</g>'; };
        pts = m ? [[0.2, 0.7], [0.5, 0.79], [0.81, 0.79]] : [[0.17, 0.72], [0.43, 0.8], [0.82, 0.8]];
        return '<clipPath id="' + id + '">' + r(F.x, F.y, F.w, F.h, '#000', m ? 0 : 5) + '</clipPath><g clip-path="url(#' + id + ')"><g transform="translate(' + F.x + ' ' + F.y + ')">' + silk(F.w, F.h) + r(0, 0, F.w, F.h, '#12040f', 0, 'fill-opacity=".28"') + '</g>' +
          at(pts[0][0], r(-9, -10, 18, 32, g('plum'), 5) + r(-4, -20, 8, 11, '#12040f', 2) + r(-5, 0, 10, 11, '#ffe9f1', 1.5, 'fill-opacity=".85"')) +
          at(pts[1][0], c_(0, -8, 24, g('warm')) + r(-10, 0, 20, 22, '#ffe0ea', 3) + r(-10, 0, 20, 5, '#ffc9da', 3) + p('M0-18c4 6 4 9 0 13-4-4-4-7 0-13z', '#ffd28a')) +
          at(pts[2][0], r(-15, -3, 30, 25, g('plum'), 2) + r(-17, -8, 34, 8, '#a02d8c', 2) + r(-2.5, -8, 5, 30, '#ffc27a') + p('M0-8c-4-9-13-8-11-2 1 3 7 3 11 2 4 1 10 1 11-2 2-6-7-7-11 2z', 'none', 'stroke="#ffc27a" stroke-width="2"')) + '</g>';
      } }).s.replace('City lights', 'A slow evening');
      pts.forEach(function (q, i) { var X = F0.x + F0.w * q[0], Y = F0.y + F0.h * q[1], z = m ? 5.5 : 7.5; s += c_(X, Y, z + 1.4, '#fff') + c_(X, Y, z, '#be123c') + (i === 1 ? '' : c_(X, Y, z * 0.42, '#fff')); });
      var lx = F0.x + 6, ly = F0.y + 6, lw = m ? 86 : 122, lh = m ? 13 : 18;
      s += r(lx, ly, lw, lh, '#111827', lh / 2, 'fill-opacity=".88"') + t(lx + (m ? 6 : 8), ly + lh * 0.67, 'Ad', m ? 5.5 : 7.5, MUTE) + t(lx + (m ? 16 : 22), ly + lh * 0.67, 'Shop the photo', m ? 6.5 : 9, '#fff', { w: 600 }) + p('M' + (lx + lw - (m ? 10 : 14)) + ' ' + (ly + lh * 0.35) + 'l' + lh * 0.3 + ' ' + lh * 0.3 + 'm0-' + lh * 0.3 + 'l-' + lh * 0.3 + ' ' + lh * 0.3, 'none', 'stroke="#fff" stroke-width="1.1"');
      var w = m ? 132 : 172, h = m ? 60 : 74, x = F0.x + F0.w * 0.5 - w / 2 + (m ? 0 : 6), y = F0.y + (m ? 38 : 32), q = m ? 34 : 44, tx = x + q + (m ? 12 : 16);
      s += r(x, y, w, h, '#fff', m ? 7 : 9) + t(x + 7, y + (m ? 9 : 11), 'Ad · Silk &amp; Candle', m ? 5.2 : 6.8, '#4b5563') + p('M' + (x + w - (m ? 11 : 14)) + ' ' + (y + (m ? 5 : 6)) + 'l5 5m0-5l-5 5', 'none', 'stroke="#111827" stroke-width="1.1"') +
        goodPic(x + 7, y + (m ? 13 : 16), q, q, 1) + t(tx, y + (m ? 21 : 26), 'Slow candle', m ? 8 : 10.5, '#111827', { w: 600 }) + t(tx, y + (m ? 31 : 39), '€24', m ? 8 : 10.5, '#111827', { w: 700 }) + t(tx, y + (m ? 41 : 52), 'See it at the shop', m ? 6.4 : 8, '#111827', { w: 600, more: 'text-decoration="underline"' }) + t(x + 7, y + h - (m ? 5 : 5.5), 'Price from the shop, read on 22 Dec', m ? 5 : 6.2, '#4b5563');
      return s;
    },
    /* both questions answered: the answer line, three products with price and shop, the day the prices were read, "Start again" */
    /* a shop's product video beside the player: playing on the desktop, waiting for its tap on the phone */
    productclip: function (c) {
      var m = c.m, w = m ? 128 : 172, x = m ? 26 : 452, y = m ? 156 : 44, k = 8, q = w - 2 * k, px = x + k, py = y + (m ? 15 : 19), b = py + q, cx = px + q / 2, h = q + (m ? 63 : 78);
      var s = watch(c, { side: false }).s + card(x, y, w, h, 12) + t(px, y + (m ? 10.5 : 13), 'Ad · Silk &amp; Candle', m ? 5.8 : 7.5, MUTE) + pic(px, py, q, q, '', 'oil', 7);
      if (m) s += r(cx - 34, py + 42, 68, 28, '#12040f', 14, 'fill-opacity=".86" stroke="#ff8fb8" stroke-width=".8"') + p('M' + (cx - 24) + ' ' + (py + 51) + 'l8.5 5-8.5 5z', '#fff') + t(cx - 9, py + 54.5, 'Play', 8.5, '#fff', { w: 600 }) + t(cx - 9, py + 63, '20 seconds', 5.8, CREAM);
      else {
        var sx = px + q - 17, sy = py + 17;
        s += c_(sx, sy, 11, '#12040f', 'fill-opacity=".8"') + p('M' + (sx - 7.6) + ' ' + (sy - 2.2) + 'h3l4-3.6v11.6l-4-3.6h-3z', '#fff') + p('M' + (sx + 1.6) + ' ' + (sy - 2.6) + 'l5 5m0-5l-5 5', 'none', 'stroke="#fff" stroke-width="1.3" stroke-linecap="round"');
        s += tag(px + 7, b - 20, '0:12', 7) + r(px, b - 3, q, 3, '#fff', 0, 'fill-opacity=".3"') + r(px, b - 3, q * 0.4, 3, PINK, 0);
      }
      s += t(px, b + (m ? 12 : 16), 'Warming oil and candle', m ? 8.5 : 11.5, '#fff', { d: 1, w: 600 }) + t(px, b + (m ? 23 : 30), '€29', m ? 8 : 10.5, '#ff8fb8', { w: 600 }) + t(px + (m ? 17 : 23), b + (m ? 23 : 30), 'price read on 22 Dec', m ? 5.8 : 7.5, MUTE) + btn(px, b + (m ? 28 : 37), q, m ? 14 : 18, 'See it at Silk &amp; Candle', m ? 6.5 : 8.5);
      return s + (m ? rest(c, 342, 2) : side(296, 2) + rest(c, 312, 1));
    },
    giftfinder: function (c) {
      var gy = c.m ? 66 : 92, gh = c.m ? 212 : 206, a = article(c, { title: 'Gifts for a slow evening', by: 'Guides, 22 December', gap: [gy - 4, gh + 8] }), x = a.x, w = a.w, s = a.s + card(x, gy, w, gh), i, X, Y, tw = (w - 36) / 3;
      s += t(x + 10, gy + 13, 'Advertisement', c.m ? 5.5 : 7, MUTE) + t(x + 10, gy + (c.m ? 27 : 31), 'Find a gift', c.m ? 12 : 16, '#fff', { d: 1, w: 600 }) + t(x + 10, gy + (c.m ? 39 : 46), 'For us · Up to €50', c.m ? 7.5 : 9.5, '#ff8fb8', { w: 600 });
      for (i = 0; i < 3; i++) {
        if (c.m) { Y = gy + 46 + i * 44; s += r(x + 8, Y, w - 16, 39, '#2b122b', 6, 'stroke="#4a2145"') + goodPic(x + 11, Y + 3, 36, 33, i) + t(x + 55, Y + 13, GOODS[i][0], 8, '#fff', { w: 600 }) + t(x + 55, Y + 23, GOODS[i][1], 8, '#ff8fb8', { w: 600 }) + t(x + 55, Y + 32, 'Silk &amp; Candle', 6, MUTE); }
        else { X = x + 10 + i * (tw + 8); Y = gy + 54; s += r(X, Y, tw, 122, '#2b122b', 6, 'stroke="#4a2145"') + goodPic(X + 4, Y + 4, tw - 8, 78, i) + t(X + 8, Y + 95, GOODS[i][0], 9, '#fff', { w: 600 }) + t(X + 8, Y + 106, GOODS[i][1], 9, '#ff8fb8', { w: 600 }) + t(X + 8, Y + 116, 'Silk &amp; Candle', 7, MUTE); }
      }
      return s + (c.m ? t(x + 10, gy + 187, 'Prices from the shop, read on 22 Dec', 5.5, MUTE) + btn(x + 10, gy + 193, 58, 14, 'Start again', 6.5, 1) : t(x + 10, gy + 194, 'Prices from the shop, read on 22 Dec', 7, MUTE) + btn(x + w - 82, gy + 182, 72, 17, 'Start again', 8, 1));
    },
    /* the answer to "What matters to you?": three services that state it, each with its own facts */
    servicefinder: function (c) {
      var m = c.m, gy = m ? 66 : 92, gh = m ? 236 : 204, a = article(c, { title: 'Meeting people online', by: 'Guides, 30 December', gap: [gy - 4, gh + 8] }), x = a.x, w = a.w, s = a.s + card(x, gy, w, gh), tw = (w - 36) / 3;
      var list = [['glasses', ['Free to send messages', 'Members checked by ID', 'No app needed']], ['moon', ['Free to send messages', 'No app needed', 'Cancel online any time']], ['velvet', ['Free to send messages', 'No card to sign up', 'Neutral name on the bill']]];
      function fact(X, Y, words, size) { return p('M' + X + ' ' + (Y - size * 0.35) + 'l' + size * 0.25 + ' ' + size * 0.28 + 'l' + size * 0.45 + '-' + size * 0.6, 'none', 'stroke="#ff8fb8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"') + t(X + size * 1.15, Y, words, size, CREAM); }
      s += t(x + 10, gy + 13, 'Advertisement', m ? 5.5 : 7, MUTE) + t(x + 10, gy + (m ? 27 : 31), 'Find a site that fits', m ? 12 : 16, '#fff', { d: 1, w: 600 }) + t(x + 10, gy + (m ? 39 : 46), 'Free to send messages', m ? 7.5 : 9.5, '#ff8fb8', { w: 600 });
      list.forEach(function (o, i) {
        var A = AD[o[0]], X = m ? x + 8 : x + 10 + i * (tw + 8), Y = m ? gy + 46 + i * 53 : gy + 54, q = m ? 24 : 28, W = m ? w - 16 : tw, H = m ? 49 : 122, fx = m ? X + q + 11 : X + 8;
        s += r(X, Y, W, H, '#2b122b', 6, 'stroke="#4a2145"') + pic(X + (m ? 5 : 8), Y + (m ? 5 : 8), q, q, A.slot, A.art, 5) + (m ? t(fx, Y + 12, A.brand, 8, '#fff', { w: 600 }) : ft(X + q + 14, Y + 25, A.brand, 10, '#fff', W - q - 20, { w: 600 }));
        o[1].forEach(function (words, k) { s += fact(fx, m ? Y + 22 + k * 9 : Y + 52 + k * 13, words, m ? 6.2 : 7.6); });
        s += m ? t(X + W - 6, Y + 12, 'See the site', 5.6, '#ff8fb8', { a: 'end', w: 600 }) : btn(X + 8, Y + H - 26, W - 16, 17, 'See the site', 8);
      });
      return s + (m ? t(x + 10, gy + 213, 'Facts from the partners, as of 27 Dec', 5.5, MUTE) + btn(x + 10, gy + 218, 58, 13, 'Start again', 6.5, 1) : t(x + 10, gy + 193, 'Facts from the partners, as of 27 Dec', 7, MUTE) + btn(x + w - 82, gy + 181, 72, 17, 'Start again', 8, 1));
    },
    carousel: function (c) {
      var gy = c.m ? 112 : 142, gh = c.m ? 134 : 146, a = article(c, { title: 'A slow evening, step by step', by: 'Guides, 22 December', gap: [gy, gh] }), x = a.x, w = a.w, s = a.s + card(x, gy, w, gh), i;
      s += t(x + 10, gy + 16, 'Silk &amp; Candle', c.m ? 9 : 11, '#fff', { d: 1, w: 600 }) + t(x + w - 10, gy + 15, 'Ad', c.m ? 6 : 7, MUTE, { a: 'end' });
      if (c.m) for (i = 0; i < 2; i++) s += good(x + 8 + i * 74, gy + 24, 68, 100, i); else for (i = 0; i < 4; i++) s += good(x + 10 + i * 91, gy + 26, 86, 108, i);
      return s + arrow(x + w - 1, gy + gh / 2 + 8, 1);
    },
    compare: function (c) {
      var gy = c.m ? 66 : 96, a = article(c, { title: 'Film clubs, side by side', by: 'Reviews, 22 December', gap: [gy - 6, c.m ? 214 : 192], side: true }), x = a.x, w = a.w, s = a.s, rows_ = [['club', '€9.99', '7 nights'], ['key', '€12.99', '3 nights'], ['nightcap', '€6.99', '1 story']], rh = c.m ? 58 : 48;
      s += card(x, gy, w, c.m ? 200 : 178) + t(x + 10, gy + 15, 'Partner offers', c.m ? 8 : 10, '#fff', { d: 1, w: 600 }) + t(x + w - 10, gy + 14, 'Ad', c.m ? 6 : 7, MUTE, { a: 'end' });
      if (!c.m) s += t(x + 206, gy + 28, 'A month', 7, MUTE, { a: 'middle' }) + t(x + 262, gy + 28, 'Free trial', 7, MUTE, { a: 'middle' });
      rows_.forEach(function (o, i) {
        var A = AD[o[0]], y = gy + (c.m ? 22 : 32) + i * rh, q = c.m ? 26 : 36;
        s += r(x + 8, y, w - 16, rh - 5, i ? '#2b122b' : '#3d163b', 7) + pic(x + 12, y + 4, q, q, A.slot, A.art, 5) + ft(x + q + 18, y + (c.m ? 13 : 18), A.brand, c.m ? 7.5 : 9.5, '#fff', c.m ? 100 : 110, { w: 600 });
        s += c.m ? t(x + q + 18, y + 24, o[1] + ' a month', 6.2, MUTE) + t(x + 14, y + 45, o[2] + ' free', 6.5, '#ff8fb8', { w: 600 }) + btn(x + w - 72, y + 35, 58, 13, 'See offer', 6.2) : t(x + q + 18, y + 31, ['A film every night', 'New films on Fridays', 'Stories to listen to'][i], 7, MUTE) + t(x + 206, y + 25, o[1], 9.5, '#fff', { a: 'middle', w: 600 }) + t(x + 262, y + 25, o[2], 8.5, '#ff8fb8', { a: 'middle', w: 600 }) + btn(x + w - 76, y + 13, 62, 18, 'See offer', 8);
      });
      return s;
    },
    toysync: function (c) {
      var s = watch(c).s, x = c.m ? 8 : 16, y = c.m ? 156 : 308, w = c.m ? 164 : 420, h = c.m ? 66 : 40;
      function wave(x0, y0, n) { var d = 'M' + x0 + ' ' + y0; for (var i = 0; i < n; i++) d += 'q3-' + (6 + (i % 3) * 3) + ' 6 0t6 0'; return neon(p(d, 'none', 'stroke="#ff8fb8" stroke-width="1.8" stroke-linecap="round"')); }
      s += card(x, y, w, h) + (c.m ? wave(x + 12, y + 20, 2) + t(x + 46, y + 16, 'Feel this video', 10, '#fff', { d: 1, w: 600 }) + t(x + 46, y + 27, 'Works with Hum', 6.5, MUTE) + t(x + w - 9, y + 11, 'Ad', 5.5, MUTE, { a: 'end' }) + btn(x + 10, y + 42, w - 20, 16, 'Meet Hum', 7.5) : wave(x + 14, y + 22, 3) + t(x + 62, y + 19, 'Feel this video', 13, '#fff', { d: 1, w: 600 }) + t(x + 62, y + 31, 'In sync with Hum, the quiet one', 8, MUTE) + t(x + w - 108, y + 24, 'Ad', 7, MUTE, { a: 'end' }) + btn(x + w - 94, y + 10, 82, 20, 'Meet Hum', 9));
      return s + rest(c, c.m ? 238 : 360, 1);
    },
    pass: function (c) {
      var s = watch(c).s, x = c.m ? 8 : 16, y = c.m ? 156 : 308, w = c.m ? 164 : 420, h = c.m ? 92 : 66;
      s += card(x, y, w, h) + neon(p('M' + (x + 20) + ' ' + (y + 14) + 'a8 8 0 1 0 6 12a7 7 0 0 1-6-12z', '#ffd6e8')) + t(x + 36, y + (c.m ? 19 : 28), 'Lights off, ads off', c.m ? 10.5 : 14, '#fff', { d: 1, w: 600 }) + t(x + 36, y + (c.m ? 30 : 42), 'The site’s own pass', c.m ? 6.5 : 8.5, MUTE);
      [['1 day', '€1'], ['1 week', '€3'], ['1 month', '€8']].forEach(function (o, i) { var bw = c.m ? 45 : 66, bx = c.m ? x + 10 + i * 49.5 : x + 196 + i * 73, by = c.m ? y + 42 : y + 13, bh = 40; s += r(bx, by, bw, bh, i === 1 ? g('cta') : '#2b122b', 8, i === 1 ? '' : 'stroke="#4a2145"') + t(bx + bw / 2, by + 16, o[0], c.m ? 7 : 8.5, i === 1 ? '#2a0820' : MUTE, { a: 'middle', w: 600 }) + t(bx + bw / 2, by + 31, o[1], c.m ? 11 : 13, i === 1 ? '#2a0820' : '#fff', { d: 1, a: 'middle', w: 600 }); });
      return s + (c.m ? rest(c, 262, 1) : '');
    }
  };
  function arrowV(x, y, d) { return c_(x, y, 11, '#2b122b') + p('M' + (x - 5) + ' ' + (y - 2.5 * d) + 'l5 ' + 5 * d + 'l5 ' + -5 * d, 'none', 'stroke="#ffe9f1" stroke-width="1.6" stroke-linecap="round"'); }
  Object.keys(MORE).forEach(function (k) { N[k] = MORE[k]; });

  var wire = window.PLUMMY_SCENE;
  window.PLUMMY_SCENE = function (name, dev) {
    if (!Object.prototype.hasOwnProperty.call(N, name)) return wire(name, dev);
    var c = dev === 'm' ? { m: true, W: 180, H: 370 } : { m: false, W: 640, H: 400 }, body;
    P = 'nt' + (uid++) + '-'; // ids are unique per picture: the same scene is on the page several times
    body = N[name](c);
    if (!body) return ''; // no version for this device
    return '<svg class="wf wf--' + (c.m ? 'm' : 'd') + '" viewBox="0 0 ' + c.W + ' ' + c.H + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + defs() + body + '</svg>';
  };
  window.PLUMMY_NIGHT = Object.keys(N);
})();

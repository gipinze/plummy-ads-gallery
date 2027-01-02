/* Plummy Ads gallery: filters, cards and the detail view. Data in data.js, pictures from scenes.js. */
(function () {
  'use strict';
  var D = window.PLUMMY, SCENE = window.PLUMMY_SCENE;
  var catName = {}, stName = {};
  D.categories.forEach(function (c) { catName[c.id] = c.title; });
  D.statuses.forEach(function (s) { stName[s.id] = s.title; });
  var main = D.formats.filter(function (f) { return f.status !== 'idea'; });
  var ideas = D.formats.filter(function (f) { return f.status === 'idea'; });
  var state = { cat: 'all', st: 'all', q: '' };
  var view = { list: [], i: -1, opener: null };
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function statusChip(f) { return el('span', { class: 'chip st-' + f.status, text: stName[f.status] }); }

  /* ---- hero + counts ---- */
  $('hero-desk').innerHTML = SCENE('livetile', 'd');
  $('hero-phone').innerHTML = SCENE('reel', 'm');
  var count = function (s) { return D.formats.filter(function (f) { return f.status === s; }).length; };
  [[D.formats.length, 'formats in the gallery'], [count('built') + count('designed'), 'made for adult sites (built or designed)'], [count('adapt'), 'existing formats, adapted'], [count('idea'), 'new idea' + (count('idea') === 1 ? '' : 's') + ' from the analysis']].forEach(function (x) {
    $('counts').appendChild(el('li', {}, [el('div', { class: 'strip__num', text: String(x[0]) }), el('div', { class: 'strip__label', text: x[1] })]));
  });

  /* ---- cards ---- */
  function card(f, list) {
    var vis = el('div', { class: 'card__visual', html: SCENE(f.scene, 'd') + SCENE(f.scene, 'm') });
    if (!vis.querySelector('.wf--d')) vis.classList.add('card__visual--phone-only');
    var btn = el('button', { class: 'card', type: 'button', 'aria-label': f.name + ': ' + stName[f.status] + '. Open details' }, [
      vis,
      el('div', { class: 'card__chips' }, [statusChip(f), el('span', { class: 'chip chip--line', text: catName[f.cat] })]),
      el('h3', { class: 'card__title', text: f.name }),
      el('p', { class: 'card__market', text: f.market }),
      el('p', { class: 'card__pitch', text: f.pitch }),
      el('div', { class: 'card__foot' }, [el('span', { text: f.price }), el('span', { text: 'Details →' })])
    ]);
    btn.addEventListener('click', function () { open(list, list.indexOf(f), btn); });
    return el('li', {}, [btn]);
  }
  function matches(f) {
    if (state.cat !== 'all' && f.cat !== state.cat) return false;
    if (state.st !== 'all' && f.status !== state.st) return false;
    if (!state.q) return true;
    var hay = [f.name, f.market, f.pitch, f.price, catName[f.cat]].concat(f.points, f.buyers.map(function (b) { return D.buyers[b]; })).join(' ').toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function render() {
    var list = main.filter(matches), g = $('grid');
    g.textContent = '';
    if (!list.length) g.appendChild(el('li', { class: 'empty', style: 'grid-column:1/-1', text: 'No format matches. Try another place or clear the search.' }));
    list.forEach(function (f) { g.appendChild(card(f, list)); });
    $('results').textContent = list.length + ' of ' + main.length + ' formats' + (state.q ? ' for “' + state.q + '”' : '');
    renderPills();
  }
  function pill(label, pressed, n, onclick, dot) {
    return el('button', { class: 'pill', type: 'button', 'aria-pressed': String(pressed), onclick: onclick }, [
      dot ? el('span', { class: 'pill__dot dot-' + dot, 'aria-hidden': 'true' }) : null, label, n != null ? el('span', { class: 'pill__count', text: String(n) }) : null]);
  }
  /* built once, then only their pressed state changes: a rebuilt button would lose the keyboard focus */
  var pills = [];
  function addPill(box, key, id, label, n, dot) {
    var b = pill(label, state[key] === id, n, function () { state[key] = id; render(); }, dot);
    pills.push({ b: b, key: key, id: id });
    box.appendChild(b);
    return b;
  }
  function buildPills() {
    var count = function (key, id) { return main.filter(function (f) { return f[key] === id; }).length; };
    addPill($('f-cat'), 'cat', 'all', 'All', main.length);
    D.categories.forEach(function (c) { addPill($('f-cat'), 'cat', c.id, c.title, count('cat', c.id)); });
    addPill($('f-status'), 'st', 'all', 'All', null);
    D.statuses.filter(function (s) { return s.id !== 'idea'; }).forEach(function (s) {
      var n = count('status', s.id);
      if (n) addPill($('f-status'), 'st', s.id, s.title, n, s.id).title = s.hint;
    });
  }
  function renderPills() {
    pills.forEach(function (p) { p.b.setAttribute('aria-pressed', String(state[p.key] === p.id)); });
  }
  buildPills();
  $('q').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); render(); });
  render();
  ideas.forEach(function (f) { $('ideas-grid').appendChild(card(f, ideas)); });

  /* ---- what we leave out ---- */
  var NO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>';
  [['Pop-unders', 'A new window behind the page. Plummy: "No pop-under farms."'],
   ['Fake chats and IM sliders', 'Messages that pretend to come from a real person.'],
   ['Fake alerts and system messages', '"Your phone has a virus", "1 new message" and the like.'],
   ['Back-button hijacks and redirects', 'The visitor goes back and lands on an ad instead.'],
   ['Disguised download buttons', 'Ads that look like the site\'s own buttons.'],
   ['Push-permission prompts', 'Asking for browser notifications to send ads later.']].forEach(function (x) {
    $('never-list').appendChild(el('li', { html: NO }, [el('div', {}, [el('strong', { text: x[0] }), el('span', { text: x[1] })])]));
  });

  /* ---- detail dialog ---- */
  var dlg = $('detail');
  function fill() {
    var f = view.list[view.i];
    var shots = $('d-shots'); shots.textContent = '';
    var d = SCENE(f.scene, 'd'), m = SCENE(f.scene, 'm');
    if (d) shots.appendChild(el('figure', { class: 'detail__shot detail__shot--d', style: 'margin:0' }, [el('div', { html: d }), el('figcaption', { text: 'Desktop' })]));
    shots.appendChild(m ? el('figure', { class: 'detail__shot detail__shot--m', style: 'margin:0' + (d ? '' : ';max-width:220px;margin-inline:auto') }, [el('div', { html: m }), el('figcaption', { text: 'Phone' })])
      : el('p', { class: 'detail__shot detail__shot--m', style: 'color:var(--ink-muted);font-size:14px', text: f.noPhone || 'Desktop only: phones have no room for it.' }));
    var chips = $('d-chips'); chips.textContent = '';
    chips.appendChild(statusChip(f)); chips.appendChild(el('span', { class: 'chip chip--line', text: catName[f.cat] }));
    $('d-title').textContent = f.name;
    $('d-market').textContent = 'Market name: ' + f.market;
    $('d-pitch').textContent = f.pitch;
    var pts = $('d-points'); pts.textContent = '';
    f.points.forEach(function (p) { pts.appendChild(el('li', { text: p })); });
    var facts = $('d-facts'); facts.textContent = '';
    [['Who buys', f.buyers.map(function (b) { return D.buyers[b]; }).join(', ')], ['Pricing', f.price], ['Status', D.statuses.filter(function (s) { return s.id === f.status; })[0].hint]].forEach(function (x) {
      facts.appendChild(el('div', { class: 'fact' }, [el('dt', { text: x[0] }), el('dd', { text: x[1] })]));
    });
    $('d-pos').textContent = (view.i + 1) + ' / ' + view.list.length;
    history.replaceState(null, '', '#u=' + f.id);
  }
  function open(list, i, opener) {
    view.list = list; view.i = i; view.opener = opener || null;
    fill();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  function step(n) { view.i = (view.i + n + view.list.length) % view.list.length; fill(); }
  $('d-prev').addEventListener('click', function () { step(-1); });
  $('d-next').addEventListener('click', function () { step(1); });
  $('d-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
  dlg.addEventListener('close', function () { history.replaceState(null, '', location.pathname + location.search); if (view.opener) view.opener.focus(); });
  var m = /#u=([\w-]+)/.exec(location.hash);
  if (m) {
    var f = D.formats.filter(function (x) { return x.id === m[1]; })[0];
    if (f) { var l = f.status === 'idea' ? ideas : main; open(l, l.indexOf(f)); }
  }

  /* ---- theme ---- */
  var root = document.documentElement, tb = $('theme');
  function label() { tb.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
  tb.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('plummy-theme', root.dataset.theme); } catch (e) {}
    label();
  });
  label();
})();

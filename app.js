{
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const icon = (name, cls = '') => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', '#i-' + name); s.append(u); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); return s;
};
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), desk = matchMedia('(min-width: 900px)');

CARDS.forEach(c => c.id = c.acronym.toLowerCase().replace(/[^a-z0-9-]/g, ''));
const byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
let order = [...CARDS], cur = byId[Store.last] || CARDS[0], view = '', listY = 0, lastY = 0, pushed = false;

// Objectives: only the innermost items are stored as done; parents follow from their children.
const SECTIONS = OBJECTIVES.flatMap(d => d.sections.map(s => Object.assign(s, { domain: d })));
const items = {};
const leaves = n => n.items ? n.items.flatMap(leaves) : [n.id];
const index = (list, sec, path) => list.forEach(n => { n.sec = sec; n.path = path; items[n.id] = n; if (n.items) index(n.items, sec, [...path, n.text]); });
SECTIONS.forEach(s => { index(s.items, s, []); s.leaves = s.items.flatMap(leaves); });
OBJECTIVES.forEach(d => d.leaves = d.sections.flatMap(s => s.leaves));
const count = ids => ids.filter(Store.done).length;
const secHash = s => 'obj-' + s.id.replace('.', '-');
const TOTAL = OBJECTIVES.flatMap(d => d.leaves);
let sec = null, hit = '';

/* ---------- Side navigation ---------- */
function drawer(open) {
  if (desk.matches) open = false;
  const was = $('side').classList.contains('open');
  $('side').classList.toggle('open', open); $('shade').hidden = !open; $('wrap').inert = open;
  $('menuBtn').setAttribute('aria-expanded', open);
  if (open) $('side').querySelector('a[aria-current]')?.focus(); else if (was) $('menuBtn').focus({ preventScroll: true });
}
$('menuBtn').onclick = () => drawer(true);
$('shade').onclick = () => drawer(false);
$('side').onclick = e => { if (e.target.closest('a')) drawer(false); };
desk.onchange = () => drawer(false);
function paintNav() {
  const n = Store.flags().filter(id => reviewItem(id)).length, d = count(TOTAL);
  $('revCount').textContent = n || '';
  $('objPct').textContent = Math.floor(d / TOTAL.length * 100) + '%';
  $('navCards').href = '#' + cur.id;
  for (const [id, on] of [['navCards', ['card', 'quiz', 'browse'].includes(view)], ['navObj', view === 'objectives' || view === 'section'], ['navRev', view === 'review']])
    on ? $(id).setAttribute('aria-current', 'page') : $(id).removeAttribute('aria-current');
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(text, undo) {
  const [msg, btn] = $('toast').children;
  msg.textContent = text; $('toast').hidden = false;
  btn.onclick = () => { undo(); $('toast').hidden = true; };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 7000);
}

/* ---------- Cards ---------- */
function flip(on, animate = true) {
  const k = $('card');
  if (!animate) k.style.transition = 'none';
  k.classList.toggle('back', on);
  $('front').inert = on; $('back').inert = !on;
  if (!animate) { k.offsetWidth; k.style.transition = ''; }
}
function drawCard() {
  $('big').textContent = $('ab').textContent = cur.acronym;
  $('big').style.setProperty('--n', cur.acronym.length);
  $('name').textContent = cur.name;
  $('desc').textContent = cur.description;
  $('note').textContent = cur.note || ''; $('note').hidden = !cur.note;
  const b = Store.best(cur.id);
  $('best').textContent = b == null ? '' : `Best score: ${b} of ${cur.questions.length}`;
  $('best').hidden = b == null;
  $('pos').textContent = `${order.indexOf(cur) + 1} of ${order.length}`;
  $('flag').setAttribute('aria-pressed', Store.flagged('card:' + cur.id));
}
function setCard(c) { cur = c; Store.last = c.id; flip(false, false); drawCard(); }
function step(d) {
  const n = order.length;
  setCard(order[(order.indexOf(cur) + d + n) % n]);
  history.replaceState(null, '', '#' + cur.id); $('navCards').href = '#' + cur.id;
  scrollTo(0, 0);
  if (!calm.matches) $('swipe').animate([{ transform: `translateX(${d * 40}px)`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' });
}
$('front').onclick = () => { if (!dragged) { flip(true); $('name').focus({ preventScroll: true }); } };
$('back').onclick = e => { if (!dragged && !e.target.closest('button') && !String(getSelection())) { flip(false); $('front').focus({ preventScroll: true }); } };
$('flag').onclick = () => { if (!dragged) { Store.flag('card:' + cur.id, !Store.flagged('card:' + cur.id)); drawCard(); paintNav(); } };
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
$('mix').onclick = () => {
  const on = $('mix').getAttribute('aria-pressed') !== 'true';
  $('mix').setAttribute('aria-pressed', on);
  order = on ? [cur, ...shuffle(CARDS.filter(c => c !== cur))] : [...CARDS];
  drawCard();
};
$('start').onclick = () => { if (!dragged) { pushed = true; location.hash = 'quiz-' + cur.id; } };

let from = null, dragged = false;
const sw = $('swipe');
sw.addEventListener('pointerdown', e => { dragged = false; from = e.isPrimary && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : null; });
sw.addEventListener('pointermove', e => {
  if (!from) return;
  const dx = e.clientX - from.x;
  if (Math.abs(dx) > 10) dragged = true;
  if (dragged) sw.style.transform = `translateX(${dx * .5}px)`;
});
const drop = e => {
  if (!from) return;
  const dx = e.clientX - from.x; from = null; sw.style.transform = '';
  if (e.type === 'pointerup' && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
};
sw.addEventListener('pointerup', drop); sw.addEventListener('pointercancel', drop);
addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('side').classList.contains('open')) return drawer(false);
  if (view !== 'card' || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
});

/* ---------- Test ---------- */
function startQuiz() {
  const qs = shuffle(cur.questions), card = cur; let i = 0, score = 0;
  const ask = () => {
    const q = qs[i], h = el('h2', { textContent: q.q, tabIndex: -1 }), opts = el('div', { className: 'opts' });
    const why = el('div', { className: 'why' }); why.setAttribute('role', 'status');
    const next = el('button', { className: 'go', textContent: i + 1 < qs.length ? 'Next question' : 'See result', hidden: true, onclick: () => { i++; i < qs.length ? ask() : done(); } });
    shuffle([q.answer, ...q.wrong]).forEach(t => {
      const b = el('button', {}, el('span', { textContent: t }));
      b.onclick = () => {
        const right = t === q.answer; if (right) score++;
        for (const o of opts.children) {
          o.disabled = true;
          if (o.firstChild.textContent === q.answer) { o.className = 'ok'; o.append(el('b', { textContent: 'Correct' })); }
          else if (o === b) { o.className = 'no'; o.append(el('b', { textContent: 'Your answer' })); }
        }
        why.append(el('strong', { textContent: right ? 'Correct.' : 'Not quite.' }), q.why);
        next.hidden = false; next.focus({ preventScroll: true });
        next.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
      };
      opts.append(b);
    });
    show(el('p', { className: 'step', textContent: `${card.acronym}: question ${i + 1} of ${qs.length}` }), h, opts, why, next);
    h.focus({ preventScroll: true });
  };
  const done = () => {
    Store.setBest(card.id, score);
    const h = el('h2', { tabIndex: -1, textContent: score === qs.length ? `You know ${card.acronym}.` : `Review ${card.acronym} and try again.` });
    show(el('p', { className: 'step', textContent: card.name }), el('p', { className: 'score', textContent: `${score}/${qs.length}` }), h,
      el('div', { className: 'end' },
        el('button', { className: 'go', textContent: 'Next card', onclick: () => { cur = order[(order.indexOf(card) + 1) % order.length]; location.replace('#' + cur.id); } }),
        el('button', { className: 'line', textContent: 'Retake test', onclick: startQuiz }),
        el('button', { className: 'line', textContent: 'Back to card', onclick: leave })));
    h.focus({ preventScroll: true });
  };
  const show = (...k) => { $('quiz').replaceChildren(...k); scrollTo(0, 0); };
  ask();
}
const leave = () => { if (pushed) history.back(); else location.replace('#' + cur.id); };

/* ---------- Browse ---------- */
function drawList() {
  const t = $('q').value.trim().toLowerCase(), flat = t.replace(/[^a-z0-9]/g, '');
  const rank = c => { const a = c.acronym.toLowerCase().replace(/[^a-z0-9]/g, ''); return !t ? 0 : a === flat ? 0 : flat && a.startsWith(flat) ? 1 : flat && a.includes(flat) ? 2 : c.name.toLowerCase().includes(t) ? 3 : 9; };
  const hits = CARDS.map(c => [rank(c), c]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const passed = CARDS.filter(c => Store.best(c.id) === c.questions.length).length;
  $('count').textContent = t ? (hits.length ? `${hits.length} found` : `Nothing matches "${$('q').value.trim()}". Try fewer letters.`) : `${CARDS.length} acronyms, ${passed} with a perfect test score`;
  $('list').replaceChildren(...hits.map(c => {
    const b = Store.best(c.id);
    return el('li', {}, el('button', { onclick: () => { location.hash = c.id; } },
      el('b', { textContent: c.acronym }), el('span', { textContent: c.name }), el('em', { textContent: b == null ? '' : `${b}/${c.questions.length}` })));
  }));
}
$('q').oninput = drawList;
$('top').onclick = () => { if (view === 'card') { pushed = true; location.hash = 'browse'; } else leave(); };

/* ---------- Objectives ---------- */
OBJECTIVES.forEach(d => {
  d.bar = el('i'); d.num = el('span');
  const list = el('ul', { className: 'secs' }, ...d.sections.map(s => {
    s.num = el('em');
    s.link = el('a', { href: '#' + secHash(s) }, el('b', { textContent: s.id }), el('span', { textContent: s.name }), s.num);
    return el('li', {}, s.link);
  }));
  d.box = el('details', {},
    el('summary', {}, el('h2', { textContent: `${d.id}.0 ${d.name}` }), icon('next'), el('div', { className: 'part' }, el('div', { className: 'meter' }, d.bar), d.num)), list);
  d.box.addEventListener('toggle', () => {
    if (view !== 'objectives') return;
    if (d.box.open) { OBJECTIVES.forEach(o => { if (o !== d) o.box.open = false; }); history.replaceState(null, '', '#obj-' + d.id); }
    else if (!OBJECTIVES.some(o => o.box.open)) history.replaceState(null, '', '#objectives');
  });
  $('domains').append(d.box);
});
function paintObjectives() {
  const n = count(TOTAL);
  $('objSum').textContent = `${n} of ${TOTAL.length} items complete`; $('objBar').style.width = n / TOTAL.length * 100 + '%';
  OBJECTIVES.forEach(d => {
    const k = count(d.leaves); d.num.textContent = `${k} of ${d.leaves.length}`; d.bar.style.width = k / d.leaves.length * 100 + '%';
    d.sections.forEach(s => { const m = count(s.leaves); s.num.textContent = m === s.leaves.length ? 'Done' : `${m}/${s.leaves.length}`; s.link.classList.toggle('all', m === s.leaves.length); });
  });
}
function branch(list) {
  return el('ul', {}, ...list.map(n => {
    n.box = el('input', { type: 'checkbox', id: 'c-' + n.id });
    n.box.onchange = () => { Store.setDone(leaves(n), n.box.checked); paintSection(); paintNav(); };
    n.flagIcon = icon('flag', 'flagged'); n.flagIcon.setAttribute('aria-hidden', 'false'); n.flagIcon.setAttribute('role', 'img'); n.flagIcon.setAttribute('aria-label', 'Flagged for review');
    n.noteBtn = el('button', { className: 'icon noteBtn', title: 'Show note', onclick: () => openNote(n) }, icon('note')); n.noteBtn.setAttribute('aria-label', 'Show note for ' + n.text);
    n.row = el('div', { className: 'row' }, el('label', {}, n.box, el('span', { textContent: n.text })), n.flagIcon, n.noteBtn);
    n.row.dataset.id = n.id;
    return el('li', {}, n.row, ...(n.items ? [branch(n.items)] : []));
  }));
}
function paintSection() {
  const walk = n => {
    const all = leaves(n), k = count(all), full = k === all.length;
    n.box.checked = full; n.box.indeterminate = k > 0 && !full;
    n.row.classList.toggle('done', full);
    n.flagIcon.style.display = Store.flagged('obj:' + n.id) ? '' : 'none';
    n.noteBtn.hidden = !Store.note(n.id);
    n.items?.forEach(walk);
  };
  sec.items.forEach(walk);
  const k = count(sec.leaves);
  $('secSum').textContent = `${k} of ${sec.leaves.length} complete`; $('secBar').style.width = k / sec.leaves.length * 100 + '%';
}
function drawSection() {
  $('secBack').href = '#obj-' + sec.domain.id; $('secBack').lastChild.textContent = sec.domain.name;
  $('secName').textContent = `${sec.id} ${sec.name}`;
  $('tree').replaceChildren(branch(sec.items));
  const i = SECTIONS.indexOf(sec);
  $('secPrev').disabled = !i; $('secNext').disabled = i === SECTIONS.length - 1;
  $('secPrev').style.visibility = i ? '' : 'hidden'; $('secNext').style.visibility = i < SECTIONS.length - 1 ? '' : 'hidden';
  paintSection();
}
$('secPrev').onclick = () => location.hash = secHash(SECTIONS[SECTIONS.indexOf(sec) - 1]);
$('secNext').onclick = () => location.hash = secHash(SECTIONS[SECTIONS.indexOf(sec) + 1]);

/* Hold or right-click opens the item menu */
const tree = $('tree'), menu = $('menu');
let press = 0, at = null, held = false, openedAt = 0, target = null;
function openMenu(id, x, y) {
  if (menu.open) return;
  target = items[id]; openedAt = Date.now();
  $('mFlag').lastElementChild.textContent = Store.flagged('obj:' + id) ? 'Remove review flag' : 'Flag for review';
  $('mNote').lastElementChild.textContent = Store.note(id) ? 'Show note' : 'Add note';
  menu.showModal();
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px';
  menu.style.top = Math.max(8, y + r.height + 8 > innerHeight ? y - r.height : y) + 'px';
}
const rowOf = e => e.target.closest('.noteBtn') ? null : e.target.closest('.row');
const stop = () => { clearTimeout(press); at = null; };
tree.addEventListener('pointerdown', e => {
  held = false; stop();
  const row = rowOf(e); if (!row || e.pointerType === 'mouse' || !e.isPrimary) return;
  at = { x: e.clientX, y: e.clientY };
  press = setTimeout(() => { held = true; navigator.vibrate?.(15); openMenu(row.dataset.id, at.x, at.y); }, 500);
});
tree.addEventListener('pointermove', e => { if (at && Math.hypot(e.clientX - at.x, e.clientY - at.y) > 10) stop(); });
addEventListener('pointerup', () => clearTimeout(press)); addEventListener('pointercancel', stop);
tree.addEventListener('contextmenu', e => {
  const row = rowOf(e); if (!row) return;
  e.preventDefault(); clearTimeout(press); if (at) held = true;
  const r = row.getBoundingClientRect(), key = !e.clientX && !e.clientY;
  openMenu(row.dataset.id, key ? r.left + 40 : e.clientX, key ? r.bottom : e.clientY);
});
// Lifting the finger after a hold must not tick the box, or press what appeared under it.
tree.addEventListener('click', e => { if (held) { e.preventDefault(); e.stopPropagation(); held = false; } }, true);
menu.addEventListener('click', e => { if (held && Date.now() - openedAt < 700) { e.stopPropagation(); held = false; return; } if (e.target === menu) menu.close(); }, true);
addEventListener('pointerup', () => setTimeout(() => held = false, 60));
$('mFlag').onclick = () => { const id = 'obj:' + target.id; Store.flag(id, !Store.flagged(id)); menu.close(); paintSection(); paintNav(); };
$('mNote').onclick = () => { menu.close(); openNote(target); };

/* ---------- Notes ---------- */
let noteFor = null;
function openNote(n, edit = !Store.note(n.id)) {
  noteFor = n; const t = Store.note(n.id);
  $('noteTitle').textContent = n.text; $('noteView').textContent = t; $('noteText').value = t;
  $('noteShow').hidden = edit; $('noteForm').hidden = !edit;
  if (!$('noteBox').open) $('noteBox').showModal();
  edit ? $('noteText').focus() : $('noteClose').focus();
}
$('noteForm').onsubmit = e => { e.preventDefault(); const t = $('noteText').value.trim(); if (t !== Store.note(noteFor.id)) Store.setNote(noteFor.id, t); $('noteBox').close(); repaint(); };
$('noteEdit').onclick = () => openNote(noteFor, true);
$('noteCancel').onclick = $('noteClose').onclick = () => $('noteBox').close();
$('noteDel').onclick = () => { const n = noteFor, t = Store.note(n.id); Store.setNote(n.id, ''); $('noteBox').close(); repaint(); toast('Note deleted.', () => { Store.setNote(n.id, t); repaint(); }); };

/* ---------- Review ---------- */
let filter = 'all';
function reviewItem(key) {
  const [kind, id] = [key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)];
  if (kind === 'card' && byId[id]) return { key, kind, id, title: byId[id].acronym, sub: byId[id].name, note: '' };
  if (kind === 'obj' && items[id]) { const n = items[id]; return { key, kind, id, title: n.text, sub: [`${n.sec.id} ${n.sec.name.replace(/\.$/, '')}`, ...n.path].join(' › '), note: Store.note(id) }; }
}
function drawReview() {
  const all = Store.flags().map(reviewItem).filter(Boolean), of = f => f === 'all' ? all : all.filter(r => r.kind === f);
  $('pills').replaceChildren(...[['all', 'All'], ['card', 'Acronyms'], ['obj', 'Objectives']].map(([f, t]) => {
    const b = el('button', { className: 'bar', textContent: `${t} ${of(f).length}`, onclick: () => { filter = f; drawReview(); $('pills').querySelector('[aria-pressed=true]').focus(); } });
    b.setAttribute('aria-pressed', f === filter); return b;
  }));
  const list = of(filter);
  $('revList').replaceChildren(...(list.length ? list.map(r => el('li', {},
    el('a', { href: '#' + (r.kind === 'card' ? r.id : secHash(items[r.id].sec)), textContent: r.title, onclick: () => { hit = r.kind === 'obj' ? r.id : ''; } }),
    el('p', { textContent: r.sub }),
    ...(r.note ? [el('p', { className: 'n', textContent: r.note })] : []),
    el('button', { className: 'line', textContent: 'Mark as completed', onclick: () => complete(r) }))) :
    [el('li', { className: 'empty' }, el('h2', { textContent: 'Nothing to review' }),
      el('p', { textContent: filter === 'obj' ? 'In Objectives, hold an item (or right-click it) and choose Flag for review.' : filter === 'card' ? 'Tap the flag in the corner of a flashcard to add it here.' : 'Tap the flag on a flashcard, or hold an objective (right-click on a computer) and choose Flag for review.' }))]));
}
function complete(r) {
  const undone = r.kind === 'obj' ? leaves(items[r.id]).filter(i => !Store.done(i)) : [];
  Store.flag(r.key, false); if (undone.length) Store.setDone(undone, true);
  drawReview(); paintNav(); ($('revList').querySelector('button') || $('pills').querySelector('button')).focus({ preventScroll: true });
  toast(r.kind === 'obj' ? 'Completed and ticked off in Objectives.' : 'Completed.', () => { Store.flag(r.key, true); if (undone.length) Store.setDone(undone, false); repaint(); });
}

/* ---------- Sync ---------- */
function paintSync() {
  $('syncState').textContent = Store.linked ? Store.status : 'Off. Tap to set up';
  $('syncOff').hidden = Store.linked; $('syncOn').hidden = !Store.linked;
  $('syncMsg').textContent = Store.status;
}
$('syncBtn').onclick = () => { drawer(false); $('syncErr').textContent = ''; paintSync(); $('syncBox').showModal(); };
$('syncForm').onsubmit = async e => {
  e.preventDefault(); $('syncGo').disabled = true; $('syncGo').textContent = 'Connecting'; $('syncErr').textContent = '';
  try { await Store.connect($('token').value.trim()); $('token').value = ''; } catch (x) { $('syncErr').textContent = x.message.replace(' Reconnect.', ' Check it and try again.').replace('Will try again.', 'Try again in a moment.'); }
  $('syncGo').disabled = false; $('syncGo').textContent = 'Connect'; paintSync();
};
$('syncNow').onclick = () => Store.sync();
$('syncStop').onclick = () => Store.disconnect();
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
for (const id of ['noteBox', 'syncBox']) $(id).addEventListener('pointerdown', e => { if (e.target === $(id) && id === 'syncBox') { const r = $(id).getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $(id).close(); } });
Store.on.status = paintSync;
Store.on.data = () => repaint();

/* ---------- Views: #raid, #quiz-raid, #browse, #objectives, #obj-2, #obj-2-2, #review ---------- */
function repaint() {
  paintNav();
  if (view === 'card') drawCard(); else if (view === 'browse') drawList(); else if (view === 'objectives') paintObjectives(); else if (view === 'section') paintSection(); else if (view === 'review') drawReview();
}
const VIEWS = { card: 'cardView', quiz: 'quizView', browse: 'browseView', objectives: 'objView', section: 'secView', review: 'revView' };
function route() {
  const h = location.hash.slice(1).toLowerCase(), was = view;
  if (was === 'browse') listY = lastY;
  const o = h.match(/^obj-(\d)(?:-(\d+))?$/), s = o?.[2] && SECTIONS.find(x => x.id === `${o[1]}.${o[2]}`);
  view = h === 'browse' ? 'browse' : h === 'review' ? 'review' : s ? 'section' : o || h === 'objectives' ? 'objectives' : h.startsWith('quiz-') && byId[h.slice(5)] ? 'quiz' : 'card';
  for (const v in VIEWS) $(VIEWS[v]).hidden = v !== view;
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  const title = view === 'review' ? 'Review' : view === 'objectives' || view === 'section' ? 'Objectives' : 'Flashcards';
  $('title').textContent = title; document.title = title === 'Flashcards' ? 'A+ acronym flashcards' : `${title} - A+ Core 1`;
  $('wrap').classList.toggle('wide', title !== 'Flashcards');
  $('top').hidden = title !== 'Flashcards'; $('top').textContent = view === 'card' ? 'Browse all' : 'Back to card';
  if (view !== 'quiz' && view !== 'browse') pushed = false;
  if (view === 'browse') { drawList(); scrollTo(0, listY); }
  else if (view === 'quiz') { setCard(byId[h.slice(5)]); startQuiz(); }
  else if (view === 'objectives') { paintObjectives(); OBJECTIVES.forEach(d => d.box.open = d.id === o?.[1]); scrollTo(0, 0); if (o) OBJECTIVES.find(d => d.id === o[1])?.box.scrollIntoView({ block: 'nearest' }); }
  else if (view === 'section') {
    sec = s; drawSection(); scrollTo(0, 0);
    if (hit && items[hit].sec === s) { items[hit].row.classList.add('hit'); items[hit].row.scrollIntoView({ block: 'center' }); items[hit].box.focus({ preventScroll: true }); }
    hit = '';
  }
  else if (view === 'review') { drawReview(); scrollTo(0, 0); }
  else { const c = byId[h] || cur, same = c === cur && was === 'quiz'; setCard(c); if (same) flip(true, false); scrollTo(0, 0); }
  paintNav();
}
addEventListener('scroll', () => { if (view === 'browse') lastY = scrollY; }, { passive: true });
history.scrollRestoration = 'manual';
addEventListener('hashchange', route);
paintSync(); route(); Store.sync();
}

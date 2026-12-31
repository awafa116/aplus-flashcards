// The signed-in person's progress, held in memory while the app is open. The only saved copy is
// in Firebase: account.js loads it and writes every change to it. Nothing is kept in the browser.
// done, review and note map an item id to [value, time]; the time orders the review list.
const Store = (() => {
  const MAPS = ['done', 'review', 'note'];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const blank = () => ({ best: {}, done: {}, review: {}, note: {}, last: '' });
  const tidy = d => {
    d = obj(d); const out = blank();
    for (const [k, v] of Object.entries(obj(d.best))) if (Number.isFinite(v)) out.best[k] = v;
    for (const m of MAPS) for (const [k, v] of Object.entries(obj(d[m]))) if (Array.isArray(v) && Number.isFinite(v[1])) out[m][k] = v;
    if (typeof d.last === 'string') out.last = d.last;
    return out;
  };
  // Puts changes on top of a copy. Best scores only go up.
  function apply(base, edit) {
    const out = { last: edit.last || base.last, best: { ...base.best } };
    for (const k in edit.best) out.best[k] = Math.max(edit.best[k], base.best[k] ?? 0);
    for (const m of MAPS) out[m] = { ...base[m], ...edit[m] };
    return out;
  }
  const empty = p => !p.last && ['best', ...MAPS].every(m => !Object.keys(p[m]).length);

  const on = { data() {}, ready() {}, gate() {}, failed() {}, write: null };
  let state = 'loading';                       // loading, guest, ready or failed
  let saved = blank(), sending = blank(), queue = blank(), data = blank(), running = null, turn = 0, lastTimer = 0;
  const blend = () => { data = apply(apply(saved, sending), queue); };
  const get = (map, id) => data[map][id]?.[0] || 0;

  // One write at a time; changes made meanwhile go together in the next.
  function flush() {
    if (!running && empty(queue)) return Promise.resolve(true);
    return running ??= (async () => {
      const mine = turn;
      try {
        while (!empty(queue)) {
          sending = queue; queue = blank();
          const now = await on.write(sending);
          if (mine !== turn) return false;
          saved = now; sending = blank(); blend();
        }
        return true;
      } catch (e) {
        if (mine !== turn) return false;
        const quiet = empty({ ...apply(sending, queue), last: '' });
        console.warn('Not saved:', e.code || e.message);
        sending = blank(); queue = blank(); blend();      // show what is really saved
        if (!quiet) { on.data(); on.failed(); }
        return false;
      } finally { if (mine === turn) running = null; }
    })();
  }
  function save(edit) { queue = apply(queue, edit); blend(); return flush(); }
  // Without an account nothing changes: on.gate sends the person to the sign-up page.
  function change(what, fill) {
    const edit = blank(); fill(edit);
    if (state === 'ready') return save(edit);
    on.gate(state, what, edit); return Promise.resolve(false);
  }
  const put = (edit, map, id, v) => { edit[map][id] = [v, Math.max(Date.now(), (data[map][id]?.[1] ?? 0) + 1)]; };

  return {
    get state() { return state; }, get busy() { return !!running; }, get turn() { return turn; },
    get last() { return data.last; },
    set last(id) { if (state !== 'ready' || id === data.last) return; clearTimeout(lastTimer); lastTimer = setTimeout(() => { if (state === 'ready') save({ ...blank(), last: id }); }, 1500); },
    best: id => data.best[id],
    setBest: (id, n, what) => change(what, e => { e.best[id] = n; }),
    done: id => !!get('done', id),
    setDone: (ids, yes) => change('checklist', e => ids.forEach(i => { if (!!get('done', i) !== yes) put(e, 'done', i, yes ? 1 : 0); })),
    flagged: id => !!get('review', id),
    flag: (id, yes) => change('flag', e => put(e, 'review', id, yes ? 1 : 0)),
    flags: () => Object.entries(data.review).filter(e => e[1][0]).sort((a, b) => b[1][1] - a[1][1]).map(e => e[0]),
    note: id => String(get('note', id) || ''),
    setNote: (id, t) => change('note', e => put(e, 'note', id, t)),
    // True if changes can be saved; otherwise explains or asks the person to sign up.
    allowed(what) { if (state === 'ready') return true; on.gate(state, what, null); return false; },
    save, settle: () => running || Promise.resolve(true),

    /* For account.js */
    tidy, apply,
    load(copy) {                               // a copy fresh from Firebase
      const first = state !== 'ready', was = JSON.stringify(data);
      saved = tidy(copy); state = 'ready'; blend();
      if (first) on.ready();
      if (first || JSON.stringify(data) !== was) on.data();
    },
    reset(next) { turn++; clearTimeout(lastTimer); running = null; saved = blank(); sending = blank(); queue = blank(); blend(); state = next; on.data(); },
    on
  };
})();

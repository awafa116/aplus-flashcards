// Saved progress. It always lives in this browser, so the app works offline and without an
// account; account.js copies it to and from the signed-in person's account.
// done, review and note map an item id to [value, time]; the time orders the review list
// and lets tabs and devices combine their changes (the newest change to an item wins).
// owner is the account this browser's copy belongs to, or '' when it belongs to nobody yet.
const Store = (() => {
  const KEY = 'aplus-core1', MAPS = ['done', 'review', 'note'];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const read = () => { try { const t = localStorage.getItem(KEY); return t && obj(JSON.parse(t)); } catch { return null; } };
  const ownerOf = s => typeof s?.owner === 'string' ? s.owner : '';

  function merge(a, b) {
    a = obj(a); b = obj(b);
    const out = { best: { ...obj(a.best) } };
    for (const [k, v] of Object.entries(obj(b.best))) if (Number.isFinite(v)) out.best[k] = Math.max(v, out.best[k] ?? 0);
    for (const m of MAPS) {
      out[m] = { ...obj(a[m]) };
      for (const [k, v] of Object.entries(obj(b[m]))) if (Array.isArray(v) && Number.isFinite(v[1]) && !(out[m][k]?.[1] >= v[1])) out[m][k] = v;
    }
    return out;
  }
  const same = (a, b) => ['best', ...MAPS].every(m => {
    const x = obj(a[m]), y = obj(b[m]), ks = Object.keys(x);
    return ks.length === Object.keys(y).length && ks.every(k => JSON.stringify(x[k]) === JSON.stringify(y[k]));
  });
  const first = read(), heard = { data() {}, change() {}, blocked() {} };
  let data = merge({}, first), last = typeof first?.last === 'string' ? first.last : '', owner = ownerOf(first), asked = false;

  // Another tab may have saved since we loaded, or switched to another account.
  function pull() {
    const s = read(); if (!s) return;
    data = merge(ownerOf(s) === owner ? data : {}, s); owner = ownerOf(s);
  }
  function write() { try { localStorage.setItem(KEY, JSON.stringify({ last, owner, ...data })); } catch { heard.blocked(); } }
  function change(edit) {
    pull(); edit(); write(); heard.change();
    // Ask the browser not to clear this data when the device runs low on space.
    if (!asked) { asked = true; navigator.storage?.persist?.().catch(() => {}); }
  }
  const put = (map, id, v) => { data[map][id] = [v, Math.max(Date.now(), (data[map][id]?.[1] ?? 0) + 1)]; };
  const get = (map, id) => data[map][id]?.[0] || 0;
  addEventListener('storage', e => { if (e.key === KEY && e.newValue) { pull(); heard.data(); } });

  return {
    get last() { return last; }, set last(v) { pull(); last = v; write(); },
    best: id => data.best[id],
    setBest(id, n) { change(() => { data.best[id] = Math.max(n, data.best[id] ?? 0); }); },
    done: id => !!get('done', id),
    setDone(ids, on) { change(() => ids.forEach(i => { if (!!get('done', i) !== on) put('done', i, on ? 1 : 0); })); },
    flagged: id => !!get('review', id),
    flag(id, on) { change(() => put('review', id, on ? 1 : 0)); },
    flags: () => Object.entries(data.review).filter(e => e[1][0]).sort((a, b) => b[1][1] - a[1][1]).map(e => e[0]),
    note: id => String(get('note', id) || ''),
    setNote(id, t) { change(() => put('note', id, t)); },

    /* For account.js */
    get owner() { return owner; },
    // Signing in: progress made without an account joins this one; another account's never does.
    claim(uid) { pull(); if (owner === uid) return; if (owner) data = merge({}, {}); owner = uid; write(); heard.data(); },
    release() { pull(); owner = ''; write(); },
    clear() { data = merge({}, {}); owner = ''; write(); heard.data(); },
    // Combines a saved copy with ours. Returns the text to save back, or '' if the copy is up to date.
    combine(text) {
      let far = {}; try { far = obj(JSON.parse(text)); } catch {}
      pull();
      const both = merge(data, far);
      if (!same(both, data)) { data = both; write(); heard.data(); }
      return same(both, far) ? '' : JSON.stringify(both);
    },
    on: heard
  };
})();

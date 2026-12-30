// Saved progress, kept in this browser only.
// done, review and note map an item id to [value, time]; the time orders the review list
// and lets two open tabs combine their changes (the newest change to an item wins).
const Store = (() => {
  const KEY = 'aplus-core1', MAPS = ['done', 'review', 'note'];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const read = () => { try { return obj(JSON.parse(localStorage.getItem(KEY))); } catch { return {}; } };

  function merge(a, b) {
    const out = { best: { ...obj(a.best) } };
    for (const [k, v] of Object.entries(obj(b.best))) if (Number.isFinite(v)) out.best[k] = Math.max(v, out.best[k] ?? 0);
    for (const m of MAPS) {
      out[m] = { ...obj(a[m]) };
      for (const [k, v] of Object.entries(obj(b[m]))) if (Array.isArray(v) && Number.isFinite(v[1]) && !(out[m][k]?.[1] >= v[1])) out[m][k] = v;
    }
    return out;
  }
  const first = read(), heard = { data() {}, blocked() {} };
  let data = merge({}, first), last = typeof first.last === 'string' ? first.last : '', asked = false;

  function save() {
    data = merge(data, read());   // another tab may have saved since we loaded
    try { localStorage.setItem(KEY, JSON.stringify({ last, ...data })); } catch { heard.blocked(); }
  }
  function changed() {
    save();
    // Ask the browser not to clear this data when the device runs low on space.
    if (!asked) { asked = true; navigator.storage?.persist?.().catch(() => {}); }
  }
  const put = (map, id, v) => { data[map][id] = [v, Math.max(Date.now(), (data[map][id]?.[1] ?? 0) + 1)]; };
  const get = (map, id) => data[map][id]?.[0] || 0;
  addEventListener('storage', e => { if (e.key === KEY && e.newValue) { data = merge(data, read()); heard.data(); } });

  return {
    get last() { return last; }, set last(v) { last = v; save(); },
    best: id => data.best[id],
    setBest(id, n) { data.best[id] = Math.max(n, data.best[id] ?? 0); changed(); },
    done: id => !!get('done', id),
    setDone(ids, on) { ids.forEach(i => { if (!!get('done', i) !== on) put('done', i, on ? 1 : 0); }); changed(); },
    flagged: id => !!get('review', id),
    flag(id, on) { put('review', id, on ? 1 : 0); changed(); },
    flags: () => Object.entries(data.review).filter(e => e[1][0]).sort((a, b) => b[1][1] - a[1][1]).map(e => e[0]),
    note: id => String(get('note', id) || ''),
    setNote(id, t) { put('note', id, t); changed(); },
    on: heard
  };
})();

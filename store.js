// Saved progress. Every change is written to this browser at once and, when a GitHub token
// is connected, merged with a secret gist so that all of the person's devices agree.
//
// done, review and note map an item id to [value, time]. The newest time wins for each item,
// so two devices that were offline can both make changes without losing any.
const Store = (() => {
  const KEY = 'aplus-core1', SYNC = 'aplus-sync', FILE = 'aplus-study-progress.json', API = 'https://api.github.com/gists';
  const MAPS = ['done', 'review', 'note'];
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};

  function merge(a, b) {
    const out = { best: { ...obj(a.best) } };
    for (const [k, v] of Object.entries(obj(b.best))) if (Number.isFinite(v)) out.best[k] = Math.max(v, out.best[k] ?? 0);
    for (const m of MAPS) {
      out[m] = { ...obj(a[m]) };
      for (const [k, v] of Object.entries(obj(b[m]))) {
        if (!Array.isArray(v) || !Number.isFinite(v[1])) continue;
        const o = out[m][k];
        if (!o || v[1] > o[1] || (v[1] === o[1] && String(v[0]) > String(o[0]))) out[m][k] = v;
      }
    }
    return out;
  }
  const canon = s => JSON.stringify(['best', ...MAPS].map(m => Object.entries(s[m]).sort((x, y) => x[0] < y[0] ? -1 : 1)));

  const first = read(KEY);
  let data = merge({}, first), last = typeof first.last === 'string' ? first.last : '';
  let link = read(SYNC), status = link.token ? 'Waiting to sync' : 'Off', running = null, again = false, timer = 0;
  const heard = { data() {}, status() {} };
  const say = s => { status = s; heard.status(); };

  // Another tab may have saved since we loaded, so merge with what is stored before writing.
  const persist = () => { data = merge(data, read(KEY)); write(KEY, { last, ...data }); };
  const changed = () => { persist(); if (link.token) { clearTimeout(timer); timer = setTimeout(sync, 1500); } };
  const put = (map, id, v) => { data[map][id] = [v, Math.max(Date.now(), (data[map][id]?.[1] ?? 0) + 1)]; };
  const get = (map, id) => data[map][id]?.[0] || 0;

  class Fail extends Error {}
  async function call(url, method = 'GET', body, token = link.token) {
    let r;
    try {
      r = await fetch(url, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, body: body && JSON.stringify(body) });
    } catch { throw new Fail("Can't reach GitHub. Will try again."); }
    if (r.status === 401) throw new Fail('Token expired or wrong. Reconnect.');
    if (r.status === 404 && method === 'GET') return null;
    if (r.status === 429 || r.headers.get('x-ratelimit-remaining') === '0') throw new Fail('GitHub is busy. Will try again.');
    if (r.status === 403 || r.status === 404) throw new Fail('This token needs the gist permission.');
    if (!r.ok) throw new Fail('GitHub had a problem. Will try again.');
    return r.json();
  }
  async function find(token) {
    let hit = null;
    for (let p = 1; p <= 10; p++) {
      const list = await call(`${API}?per_page=100&page=${p}`, 'GET', null, token) || [];
      for (const g of list) if (g.files?.[FILE] && (!hit || g.created_at < hit.created_at)) hit = g;
      if (list.length < 100) break;
    }
    return hit?.id;
  }
  const pack = () => ({ files: { [FILE]: { content: JSON.stringify({ v: 1, ...data }) } } });

  async function once() {
    const token = link.token;
    let id = link.id, gist = id && await call(`${API}/${id}`);
    if (!gist) { id = await find(token); gist = id && await call(`${API}/${id}`); }
    if (token !== link.token) return;
    if (!gist) {
      gist = await call(API, 'POST', { description: 'A+ Core 1 study progress', public: false, ...pack() });
      id = gist.id;
    } else {
      const f = gist.files?.[FILE];
      let text = f?.content || '{}';
      if (f?.truncated) { const r = await fetch(f.raw_url, { cache: 'no-store' }); if (!r.ok) throw new Fail('GitHub had a problem. Will try again.'); text = await r.text(); }
      let theirs;
      try { theirs = merge({}, JSON.parse(text)); } catch { throw new Fail('The saved gist is damaged. Check it on GitHub.'); }
      if (token !== link.token) return;
      const before = canon(data);
      data = merge(data, theirs); persist();
      if (canon(data) !== before) heard.data();
      if (canon(data) !== canon(theirs)) await call(`${API}/${id}`, 'PATCH', pack());
    }
    if (token !== link.token) return;
    link = { token, id }; write(SYNC, link);
  }
  function sync() {
    clearTimeout(timer);
    if (!link.token) return Promise.resolve();
    if (running) { again = true; return running; }
    say('Syncing');
    return running = (async () => {
      try {
        do { again = false; await once(); } while (again && link.token);
        if (link.token) say('Synced at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
      } catch (e) { if (link.token) say(e instanceof Fail ? e.message : 'Sync failed. Will try again.'); }
      finally { running = null; }
    })();
  }
  addEventListener('online', sync);
  document.addEventListener('visibilitychange', sync);
  addEventListener('storage', e => {
    if (e.key === KEY) { data = merge(data, read(KEY)); heard.data(); }
    if (e.key === SYNC) { link = read(SYNC); say(link.token ? 'Waiting to sync' : 'Off'); }
  });

  return {
    get last() { return last; }, set last(v) { last = v; persist(); },
    best: id => data.best[id],
    setBest(id, n) { data.best[id] = Math.max(n, data.best[id] ?? 0); changed(); },
    done: id => !!get('done', id),
    setDone(ids, on) { ids.forEach(i => { if (!!get('done', i) !== on) put('done', i, on ? 1 : 0); }); changed(); },
    flagged: id => !!get('review', id),
    flag(id, on) { put('review', id, on ? 1 : 0); changed(); },
    flags: () => Object.entries(data.review).filter(e => e[1][0]).sort((a, b) => b[1][1] - a[1][1]).map(e => e[0]),
    note: id => String(get('note', id) || ''),
    setNote(id, t) { put('note', id, t); changed(); },
    on: heard, sync,
    get status() { return status; }, get linked() { return !!link.token; },
    async connect(token) { await find(token); link = { token }; write(SYNC, link); await sync(); },
    disconnect() { clearTimeout(timer); link = {}; try { localStorage.removeItem(SYNC); } catch {} say('Off'); }
  };
})();

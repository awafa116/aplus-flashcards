// Sign-in, and the progress saved in each account.
// Each account has one Firestore document, users/<uid>, that only its owner can read or write
// (see the rules in README.md). The config below is public by design; it is not a password.
(() => {
const CONFIG = {
  apiKey: 'AIzaSyBwYgBCJBWOtJIekTrZgWoSw1s8esEmYn4',
  authDomain: 'comptia-a-plus-e4c40.firebaseapp.com',
  projectId: 'comptia-a-plus-e4c40',
  appId: '1:677956188208:web:24e9e03e4576807c6955f5'
};
const $ = id => document.getElementById(id);
const say = (id, text, good = false) => { $(id).textContent = text; $(id).hidden = !text; $(id).classList.toggle('good', good); };
if (!window.FB) { $('accLoad').textContent = "Sign-in couldn't load. Check your connection and reopen the app."; Store.reset('failed'); return; }

const limit = (job, ms = 15000) => { let t; return Promise.race([job, new Promise((_, no) => t = setTimeout(() => no(new Error('timeout')), ms))]).finally(() => clearTimeout(t)); };
const app = FB.initializeApp(CONFIG);
// Only the sign-in session is kept in the browser, so people stay signed in until they sign out
// or clear their browser data. Progress itself is never stored here. localStorage comes first
// because IndexedDB, Firebase's default, loses the session in some browsers; it stays in the
// list as a second choice and to carry over sessions from earlier versions. If a browser
// refuses both, signing in still works, but only until the page is closed.
let forgetful = false;
const kept = new Map();
const sturdy = Base => class extends Base {
  async #safely(job, spare) {
    try { return await limit(job(), 4000); } catch (e) { console.warn('Sign-in storage failed:', e.message); return spare; }
  }
  async _isAvailable() { return this.#safely(async () => super._isAvailable(), false); }
  async _set(k, v) {
    const ok = await this.#safely(async () => { await super._set(k, v); return true; }, false);
    if (k.includes(':authUser:')) forgetful = !ok;
    if (ok) kept.delete(k); else kept.set(k, v);
  }
  async _get(k) { return kept.has(k) ? kept.get(k) : this.#safely(async () => super._get(k), null); }
  async _remove(k) { kept.delete(k); await this.#safely(async () => super._remove(k)); }
};
const auth = FB.initializeAuth(app, { persistence: [sturdy(FB.browserLocalPersistence), sturdy(FB.indexedDBLocalPersistence)] });
const db = FB.getFirestore(app);
let user = null, creating = false, checkedAt = 0, loading = null;

/* ---------- Loading and saving ---------- */
const online = () => { if (!navigator.onLine) throw new Error('offline'); };
const ref = () => FB.doc(db, 'users', user.uid);
const read = far => Store.tidy(far.exists() ? JSON.parse(far.data().progress) : null);
// Reads the account's copy, changes it and writes it back as one step, so devices can't overwrite each other.
const update = make => { online(); const at = ref(); return limit(FB.runTransaction(db, async t => {
  const next = make(read(await t.get(at)));
  t.set(at, { progress: JSON.stringify(next), updated: FB.serverTimestamp() });
  return next;
})); };
Store.on.write = async edit => { const next = await update(far => Store.apply(far, edit)); checkedAt = Date.now(); return next; };

// Earlier versions kept progress in the browser. Move it into the account once, then erase it.
const OLD = 'aplus-core1';
const forget = () => { try { localStorage.removeItem(OLD); } catch {} };
const old = () => { try { return JSON.parse(localStorage.getItem(OLD)); } catch { return null; } };
{ const was = old(), t = was && Store.tidy(was); if (was && !['best', 'done', 'review', 'note'].some(m => Object.keys(t[m]).length)) forget(); }
function join(far, was) {
  was = Store.tidy(was);
  for (const m of ['done', 'review', 'note']) for (const k in was[m]) if (far[m][k]?.[1] >= was[m][k][1]) delete was[m][k];
  if (far.last) was.last = '';
  return Store.apply(far, was);
}
async function fetchCopy() {
  const was = old();
  if (was && (!was.owner || was.owner === user.uid)) { const next = await update(far => join(far, was)); forget(); return next; }
  if (was) forget();
  online(); return read(await limit(FB.getDoc(ref())));
}
function load() {
  if (!user || Store.busy) return Promise.resolve();
  return loading ??= (async () => {
    const turn = Store.turn, at = Date.now(); let copy;
    try { copy = await fetchCopy(); }
    catch (e) { console.warn('Not loaded:', e.code || e.message); if (turn === Store.turn && Store.state !== 'ready') Store.reset('failed'); return; }
    finally { loading = null; paint(); }
    // Skip a copy that a save has already overtaken.
    if (turn === Store.turn && !Store.busy && checkedAt <= at) { checkedAt = Date.now(); Store.load(copy); paint(); }
  })();
}
const fresh = () => { if (user && document.visibilityState === 'visible' && Date.now() - checkedAt > 3000) load(); };
document.addEventListener('visibilitychange', fresh); addEventListener('focus', fresh); addEventListener('online', fresh);
setInterval(() => { if (Date.now() - checkedAt > 50000) fresh(); }, 60000);
addEventListener('beforeunload', e => { if (Store.busy) e.preventDefault(); });

/* ---------- Screen ---------- */
const STATUS = { loading: 'Loading your progress…', ready: 'Your progress is saved to this account as you go.', failed: "Your progress couldn't load. Check your connection and try again." };
function paint() {
  $('accLoad').hidden = true; $('accOut').hidden = !!user; $('accIn').hidden = !user;
  $('accName').textContent = user ? 'Account' : 'Sign in';
  $('accState').textContent = user && Store.state === 'failed' ? 'Not loaded' : '';
  $('accEmail').textContent = user?.email || ''; $('accStatus').textContent = (STATUS[Store.state] || '') + (forgetful ? " This browser isn't letting the app remember your sign-in, so you'll need to sign in again next time." : '');
  $('accRetry').hidden = Store.state !== 'failed'; $('accOld').hidden = !!user || !old();
}
addEventListener('signup', () => { if (!user) { mode(true); $('accHead').focus({ preventScroll: true }); } });
function mode(create) {
  creating = create; say('accMsg', '');
  $('accHead').textContent = $('accGo').textContent = create ? 'Create account' : 'Sign in';
  $('accSwap').textContent = create ? 'I already have an account' : 'Create an account';
  $('accForgot').hidden = create; $('accHint').hidden = !create;
  $('accPass').autocomplete = create ? 'new-password' : 'current-password';
}
const ERR = {
  'auth/invalid-credential': 'That email and password don\'t match an account. Check them, or create an account.',
  'auth/email-already-in-use': 'That email already has an account. Sign in instead.',
  'auth/weak-password': 'Choose a password with at least 6 characters.',
  'auth/password-does-not-meet-requirements': 'Choose a longer password that mixes letters, numbers and symbols.',
  'auth/invalid-email': 'That email address doesn\'t look right.',
  'auth/missing-email': 'Enter your email address first.',
  'auth/missing-password': 'Enter your password.',
  'auth/user-disabled': 'This account has been turned off.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes, or reset your password.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.'
};
ERR['auth/wrong-password'] = ERR['auth/user-not-found'] = ERR['auth/invalid-login-credentials'] = ERR['auth/invalid-credential'];
const why = e => ERR[e.code] || (console.warn(e), `Something went wrong (${e.code || e.message || e}). Please try again.`);
async function hold(box, job) { box.querySelectorAll('button').forEach(b => b.disabled = true); try { return await job(); } finally { box.querySelectorAll('button').forEach(b => b.disabled = false); } }

$('accSwap').onclick = () => { mode(!creating); $('accMail').focus(); };
$('accShow').onchange = () => { $('accPass').type = $('accShow').checked ? 'text' : 'password'; };
$('accForm').onsubmit = e => {
  e.preventDefault(); say('accMsg', '');
  hold($('accOut'), async () => {
    try {
      await (creating ? FB.createUserWithEmailAndPassword : FB.signInWithEmailAndPassword)(auth, $('accMail').value.trim(), $('accPass').value);
      $('accForm').reset(); $('accPass').type = 'password'; mode(false);
    } catch (e) { say('accMsg', why(e)); }
  });
};
$('accForgot').onclick = () => hold($('accOut'), async () => {
  try { await FB.sendPasswordResetEmail(auth, $('accMail').value.trim()); say('accMsg', 'If that email has an account, a reset link is on its way. Check your spam folder too.', true); }
  catch (e) { say('accMsg', why(e)); if (e.code === 'auth/missing-email') $('accMail').focus(); }
});
$('accRetry').onclick = () => hold($('accActs'), load);
$('accOutBtn').onclick = () => hold($('accActs'), async () => {
  await Store.settle();                        // let a save in progress finish
  try { await FB.signOut(auth); } catch (e) { $('accStatus').textContent = why(e); }
});

$('askNo').onclick = () => $('accAsk').close();
$('accDel').onclick = () => { $('askPass').value = ''; say('askMsg', ''); $('accAsk').showModal(); };
$('askForm').onsubmit = e => {
  e.preventDefault(); say('askMsg', '');
  hold($('askForm'), async () => {
    const u = user;
    try {
      online();
      await FB.reauthenticateWithCredential(u, FB.EmailAuthProvider.credential(u.email, $('askPass').value));
      await Store.settle(); Store.reset('loading');
      await limit(FB.deleteDoc(ref()));
      await FB.deleteUser(u);
      $('accAsk').close(); say('accMsg', 'Your account was deleted.', true);
    } catch (e) { say('askMsg', e.message === 'offline' ? ERR['auth/network-request-failed'] : why(e)); if (Store.state === 'loading') load(); }
  });
};

mode(false);
FB.onAuthStateChanged(auth, u => { user = u; checkedAt = 0; if (u) navigator.storage?.persist?.().catch(() => {}); loading = null; Store.reset(u ? 'loading' : 'guest'); if (u) load(); paint(); });
})();

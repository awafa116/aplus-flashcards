// Sign-in, and copying progress to the account so every device has it.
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
if (!window.FB) { $('accLoad').textContent = "Sign-in couldn't load. Check your connection and reopen the app. Your progress is still saved on this device."; return; }

const app = FB.initializeApp(CONFIG);
const auth = FB.initializeAuth(app, { persistence: [FB.indexedDBLocalPersistence, FB.browserLocalPersistence] });
const db = FB.getFirestore(app);
let user = null, creating = false, leaving = false, syncedAt = 0, state = 'busy';

/* ---------- Copying progress ---------- */
const limit = (job, ms = 20000) => { let t; return Promise.race([job, new Promise((_, no) => t = setTimeout(() => no(new Error('timeout')), ms))]).finally(() => clearTimeout(t)); };
let running = null, again = false, timer = 0;
async function once() {
  const uid = user?.uid;
  if (!uid || Store.owner !== uid) return false;
  if (!navigator.onLine) { state = 'offline'; paint(); return false; }
  if (state !== 'saved') { state = 'busy'; paint(); }
  try {
    const ref = FB.doc(db, 'users', uid);
    await limit(FB.runTransaction(db, async t => {
      const far = await t.get(ref);
      if (user?.uid !== uid || Store.owner !== uid) return;
      const text = Store.combine(far.exists() ? far.data().progress : '');
      if (text) t.set(ref, { progress: text, updated: FB.serverTimestamp() });
    }));
    state = 'saved'; syncedAt = Date.now();
  } catch (e) { console.warn('Sync failed:', e.code || e.message); state = navigator.onLine ? 'failed' : 'offline'; }
  paint(); return state === 'saved';
}
// One copy at a time; a change made meanwhile starts another.
function sync() {
  clearTimeout(timer);
  if (running) { again = true; return running; }
  return running = (async () => { let good; do { again = false; good = await once(); } while (again && good); running = null; return good; })();
}
const soon = ms => { clearTimeout(timer); if (user && !leaving) timer = setTimeout(sync, ms); };
Store.on.change = () => { if (running) again = true; else soon(1500); };
const fresh = () => { if (user && !leaving && document.visibilityState === 'visible' && Date.now() - syncedAt > 10000) sync(); };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { if (timer && user && !leaving) sync(); } else fresh(); });
addEventListener('focus', fresh); addEventListener('online', () => { if (user) sync(); }); addEventListener('offline', () => { if (user) { state = 'offline'; paint(); } });
setInterval(fresh, 60000);

/* ---------- Screen ---------- */
const STATUS = { busy: 'Saving…', saved: 'Everything is saved to your account.', offline: "You're offline. Changes are kept on this device and will be saved to your account when you reconnect.", failed: "Couldn't reach your account. Changes are kept on this device, and the app will keep trying." };
function paint() {
  $('accLoad').hidden = true; $('accOut').hidden = !!user; $('accIn').hidden = !user;
  $('accName').textContent = user ? 'Account' : 'Sign in';
  $('accState').textContent = !user ? '' : state === 'offline' ? 'Offline' : state === 'failed' ? 'Not saved' : '';
  $('accEmail').textContent = user?.email || ''; $('accStatus').textContent = STATUS[state] + (state === 'saved' ? ` Last checked at ${new Date(syncedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.` : '');
}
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
const why = e => ERR[e.code] || (console.warn(e), 'Something went wrong. Please try again.');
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
$('accSync').onclick = () => hold($('accActs'), sync);

async function signOut() { leaving = true; clearTimeout(timer); try { await FB.signOut(auth); Store.clear(); } finally { leaving = false; } $('accAsk').close(); }
$('accOutBtn').onclick = () => hold($('accActs'), async () => {
  if (Store.owner !== user.uid || await sync()) return signOut();
  ask(false);
});
// One dialog for the two actions that can lose something.
function ask(del) {
  $('askHead').textContent = del ? 'Delete your account?' : "Your latest changes aren't saved";
  $('askText').textContent = del ? 'This permanently deletes your account and the progress saved in it. Progress on this device stays here. Enter your password to confirm.' : "Your account can't be reached right now. Signing out removes progress from this device, so any changes since the last save would be lost.";
  $('askPass').hidden = $('askPass').disabled = !del; $('askPass').value = ''; say('askMsg', '');
  $('askGo').textContent = del ? 'Delete account' : 'Sign out anyway'; $('askNo').textContent = del ? 'Cancel' : 'Stay signed in';
  $('askForm').onsubmit = e => { e.preventDefault(); hold($('askForm'), del ? remove : signOut).catch(e => say('askMsg', why(e))); };
  $('accAsk').showModal();
}
$('askNo').onclick = () => $('accAsk').close();
$('accDel').onclick = () => ask(true);
async function remove() {
  const u = user;
  await FB.reauthenticateWithCredential(u, FB.EmailAuthProvider.credential(u.email, $('askPass').value));
  leaving = true; clearTimeout(timer);
  try {
    await running;
    await limit(FB.deleteDoc(FB.doc(db, 'users', u.uid)));
    Store.release();
    await FB.deleteUser(u);
    $('accAsk').close(); say('accMsg', 'Your account was deleted.', true);
  } finally { leaving = false; if (user) Store.claim(user.uid); }
}

mode(false);
FB.onAuthStateChanged(auth, u => { user = u; syncedAt = 0; state = 'busy'; if (u) { Store.claim(u.uid); sync(); } paint(); });
})();

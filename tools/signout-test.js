// Unit run of the Hub's sign-out routine and its "signed out elsewhere"
// notice, lifted from app.js. Usage: node tools/signout-test.js [dir]
const fs = require('fs'); const path = require('path');
const dir = process.argv[2] || path.join(__dirname, '..');
const src = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const a = src.indexOf('  // ── Signed out elsewhere'), b = src.indexOf('  // ── Passkeys');
if (a < 0 || b < a) throw new Error('block not found');
const block = src.slice(a, b);
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } else console.log('ok   ' + m); };
const tick = () => new Promise(r => setTimeout(r, 15));

function world(o) {
  const st = { shown: null, said: null, liveStopped: 0, cb: null, hash: 'x', signOutArgs: null };
  const S = { me: o.me || null, fam: o.fam || null };
  const store = { 'hub-snap': '1', 'sb-abc-auth-token': 'T', 'hub-note-outbox|csa|1': 'kept', 'hub-pk': '1' };
  const ls = new Proxy(store, { get: (t, k) => k === 'removeItem' ? (x => { delete t[x]; }) : k === 'getItem' ? (x => t[x]) : t[k] });
  const els = { stepEmail: { hidden: true }, stepCode: { hidden: false }, code: { value: '123456' }, msgCode: { hidden: false }, msgEmail: { hidden: false }, sendBtn: { disabled: true }, verifyBtn: { disabled: true } };
  const env = { S, localStorage: ls, liveStop: () => { st.liveStopped++; }, $: id => els[id],
    location: { set hash(v) { st.hash = v; }, get hash() { return st.hash; } },
    show: id => { if (o.showThrows) throw new Error('boom'); st.shown = id; }, say: (id, text, kind) => { st.said = [id, text, kind]; els[id].hidden = false; }, t: k => k, setTimeout, Object,
    sb: { auth: { onAuthStateChange: f => { st.cb = f; },
      signOut: async args => { st.signOutArgs = args; if (o.offline) return { error: new Error('no network') };
        delete store['sb-abc-auth-token']; st.cb('SIGNED_OUT'); if (o.eventFirst) await tick(); return { error: null }; } } } };
  const api = new Function(...Object.keys(env), block + '\nreturn { leave: leave, leaving: function () { return LEAVING; } };')(...Object.values(env));
  return { st, S, api, store, els };
}

(async () => {
  let x = world({ me: { person_id: 1 } });
  ok(typeof x.st.cb === 'function', '1 the Hub listens for the session ending');
  x.st.cb('TOKEN_REFRESHED'); x.st.cb('SIGNED_IN'); x.st.cb('INITIAL_SESSION'); await tick();
  ok(x.st.shown === null && x.S.me, '2 a refreshed or new session changes nothing');
  x.st.cb('SIGNED_OUT'); await tick();
  ok(x.st.shown === 's-signin' && x.S.me === null && x.st.hash === '' && !('hub-snap' in x.store) && x.st.liveStopped === 1 && x.st.said && x.st.said[1] === 'signedOutElse', '3 session ended under a signed-in person: sign-in screen and a line saying so');
  ok(x.els.stepEmail.hidden === false && x.els.stepCode.hidden === true && x.els.code.value === '' && x.els.msgCode.hidden === true && x.els.msgEmail.hidden === false, '4 the line is visible: the email step is back, the old code and its message are gone');
  ok(x.store['hub-note-outbox|csa|1'] === 'kept', '5 notes waiting on the phone are left alone');
  x.st.said = null; x.st.shown = null; x.st.cb('SIGNED_OUT'); await tick();
  ok(x.st.shown === null && x.st.said === null, '6 a second notice does nothing more');

  x = world({ fam: { wards: [1] } }); x.st.cb('SIGNED_OUT'); await tick();
  ok(x.st.shown === 's-signin' && x.S.fam === null, '7 the same for a guardian on the family screen');

  x = world({}); x.st.cb('SIGNED_OUT'); await tick();
  ok(x.st.shown === null && x.st.said === null, '8 nobody signed in: nothing shown');

  for (const eventFirst of [false, true]) {
    x = world({ me: { person_id: 1 }, fam: { wards: [1] }, eventFirst }); await x.api.leave(); await tick(); await tick();
    ok(x.st.signOutArgs && x.st.signOutArgs.scope === 'local' && x.st.shown === 's-signin' && x.st.said === null && x.S.me === null && x.S.fam === null && x.api.leaving() === false && x.els.stepEmail.hidden === false,
      '9' + (eventFirst ? 'b' : 'a') + ' Sign out pressed by a referee who is also a guardian: this device only, clean sign-in screen, no "you were signed out" line (' + (eventFirst ? 'notice arrives first' : 'sign-out finishes first') + ')');
  }

  x = world({ me: { person_id: 1 }, offline: true }); await x.api.leave(); await tick();
  ok(!('sb-abc-auth-token' in x.store) && x.st.shown === 's-signin' && x.S.me === null && x.store['hub-pk'] === '1', '10 Sign out with no signal: the stored session is removed anyway, so the next person is not signed in as this one');

  x = world({ me: { person_id: 1 }, showThrows: true }); let threw = false; try { await x.api.leave(); } catch (e) { threw = true; }
  ok(threw && x.api.leaving() === false, '11 if the screen change fails, the Hub does not stay deaf to later sign-outs');

  const outs = src.match(/sb\.auth\.signOut\([^)]*\)/g) || [];
  ok(outs.length === 1 && /scope: 'local'/.test(outs[0]) && (src.match(/await leave\(\)/g) || []).length === 2, '12 one sign-out routine, this device only, used by both Sign out buttons');
  const L = {}; const lang = fs.readFileSync(path.join(dir, 'lang.js'), 'utf8'); new Function('window', lang)(L);
  ok(L.LANG.en.signedOutElse && L.LANG.es.signedOutElse && (lang.match(/signedOutElse:/g) || []).length === 2 && !/\u2014/.test(L.LANG.en.signedOutElse + L.LANG.es.signedOutElse), '13 the line exists once in English and once in Spanish');
  console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
})();

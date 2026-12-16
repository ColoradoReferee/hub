// Unit run of the Hub passkey block, lifted from app.js, against a fake
// server and a fake phone. Usage: node tools/passkey-test.js [dir]
const fs = require('fs'); const path = require('path'); const { JSDOM } = require('jsdom');
const dir = process.argv[2] || path.join(__dirname, '..');
const src = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const a = src.indexOf('  // ── Passkeys'), b = src.indexOf('  // ── Live updates');
if (a < 0 || b < a) throw new Error('block not found');
const block = src.slice(a, b);
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } else console.log('ok   ' + m); };

function world(o) {
  const dom = new JSDOM('<button id="pkSignin" hidden></button><div id="msgEmail" hidden></div><div id="pkCard"></div>', { url: 'https://coloradoreferee.github.io/hub/' });
  const w = dom.window; const calls = []; const st = { passkeys: (o.passkeys || []).slice(), session: null, started: 0, created: null, got: null };
  w.PublicKeyCredential = o.noWebauthn ? undefined : function () {};
  const bytes = n => { const u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = (i * 37 + 251) % 256; return u.buffer; };
  const cred = kind => ({ id: 'cred-1', authenticatorAttachment: 'platform', getClientExtensionResults: () => ({}),
    response: kind === 'reg' ? { clientDataJSON: bytes(5), attestationObject: bytes(7), getTransports: () => ['internal'] } : { clientDataJSON: bytes(5), authenticatorData: bytes(6), signature: bytes(8), userHandle: bytes(3) } });
  Object.defineProperty(w.navigator, 'credentials', { value: {
    create: async x => { st.created = x; if (o.createThrows) { const e = new Error('x'); e.name = o.createThrows; throw e; } return cred('reg'); },
    get: async x => { st.got = x; if (o.getThrows) { const e = new Error('x'); e.name = o.getThrows; throw e; } return cred('auth'); } } });
  w.fetch = async (u, init) => {
    const p = String(u).split('/auth/v1/passkeys')[1]; const body = init.body ? JSON.parse(init.body) : null;
    calls.push({ m: init.method, p, body, auth: init.headers.Authorization });
    const R = (status, j) => ({ ok: status < 300, status, json: async () => j });
    if (o.disabled) return R(404, { code: 'passkey_disabled', message: 'Passkeys are disabled for this project' });
    if (o.wordy && p === '/authentication/options') return R(500, { message: 'A long English sentence from the server' });
    if (init.method === 'GET') return R(200, st.passkeys);
    if (p === '/registration/options') return R(200, { challenge_id: 'ch-r', options: { challenge: '-_8A', rp: { id: 'coloradoreferee.github.io', name: 'Hub' }, user: { id: 'AQID', name: 'a@b.c', displayName: 'A' }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }], excludeCredentials: [{ type: 'public-key', id: 'BAUG' }] } });
    if (p === '/registration/verify') { st.passkeys.push({ id: 'pk-1', created_at: '2026-12-16T20:00:00Z' }); return R(200, { id: 'pk-1' }); }
    if (p === '/authentication/options') return R(200, { challenge_id: 'ch-a', options: { challenge: '-_8A', rpId: 'coloradoreferee.github.io' } });
    if (p === '/authentication/verify') return o.verifyFails ? R(400, { error_code: 'webauthn_verification_failed' }) : R(200, { access_token: 'AT', refresh_token: 'RT', user: { id: 'u' } });
    if (init.method === 'DELETE') { st.passkeys = st.passkeys.filter(x => '/' + x.id !== p); return R(204, null); }
    return R(500, {});
  };
  const S = { me: o.me === undefined ? { person_id: 4, real_admin: true, previewing: false } : o.me, lang: 'en' };
  const env = { window: w, document: w.document, navigator: w.navigator, localStorage: w.localStorage, fetch: w.fetch, atob: w.atob.bind(w), btoa: w.btoa.bind(w),
    C: { supabaseUrl: 'https://x.supabase.co', publishableKey: 'PUB' }, S, $: id => w.document.getElementById(id), t: k => k, esc: s => String(s),
    token: async () => 'JWT', say: (id, text, kind) => { const el = w.document.getElementById(id); el.hidden = false; el.textContent = text; el.className = 'msg ' + (kind || ''); },
    sb: { auth: { setSession: async s => { st.session = s; return { error: null }; } } }, start: async () => { st.started++; } };
  if (o.flag) w.localStorage.setItem('hub-pk', '1');
  const fn = new Function(...Object.keys(env), block + '\nreturn { pkCard: pkCard, pkOffer: pkOffer, pkBuf: pkBuf, pkStr: pkStr };');
  const api = fn(...Object.values(env));
  return { w, calls, st, api, $: env.$, S, flag: () => w.localStorage.getItem('hub-pk') };
}
const tick = () => new Promise(r => setTimeout(r, 20));

(async () => {
  let x = world({});
  ok(x.api.pkStr(x.api.pkBuf('-_8A')) === '-_8A' && new Uint8Array(x.api.pkBuf('-_8A'))[0] === 0xfb, '1 base64url survives the round trip, url-safe letters included');

  x = world({ disabled: true }); await x.api.pkCard();
  ok(x.$('pkCard').innerHTML === '' && x.calls.length === 1 && x.calls[0].m === 'GET', '2 switched off in Supabase: one question asked, card stays empty');

  x = world({ me: { person_id: 1, real_admin: false } }); await x.api.pkCard();
  ok(x.$('pkCard').innerHTML === '' && x.calls.length === 0, '3 not an admin during the trial: nothing shown, nothing asked');

  x = world({ me: { person_id: 4, real_admin: true, previewing: true } }); await x.api.pkCard();
  ok(x.$('pkCard').innerHTML === '' && x.calls.length === 0, '4 viewing as someone else: nothing shown, nothing asked');

  x = world({ noWebauthn: true }); await x.api.pkCard(); x.api.pkOffer();
  ok(x.$('pkCard').innerHTML === '' && x.$('pkSignin').hidden && x.calls.length === 0, '5 a browser without passkeys: nothing shown');

  x = world({}); await x.api.pkCard();
  ok(/pkTitle/.test(x.$('pkCard').innerHTML) && !!x.$('pkAdd') && x.flag() === null, '6 switched on, none yet: the card offers to add one');
  x.$('pkAdd').click(); await tick();
  const c = x.st.created && x.st.created.publicKey;
  ok(c && c.challenge instanceof ArrayBuffer && c.user.id instanceof ArrayBuffer && c.excludeCredentials[0].id instanceof ArrayBuffer && c.rp.id === 'coloradoreferee.github.io', '7 the phone is handed bytes, not text');
  const v = x.calls.find(k => k.p === '/registration/verify');
  ok(v && v.auth === 'Bearer JWT' && v.body.challenge_id === 'ch-r' && typeof v.body.credential.response.attestationObject === 'string' && !/[+/=]/.test(v.body.credential.response.attestationObject) && v.body.credential.rawId === 'cred-1', '8 the server is sent the answer as url-safe text, signed in as the person');
  ok(x.flag() === '1' && /pkOnTitle/.test(x.$('pkCard').innerHTML) && /pkDone/.test(x.$('pkCard').innerHTML), '9 added: card says so and this phone is marked');
  let del = x.$('pkCard').querySelector('[data-pkdel]'); del.click(); await tick();
  ok(!x.calls.some(k => k.m === 'DELETE') && /pkRemoveSure/.test(x.$('pkCard').innerHTML), '10 remove asks for a second press first');
  x.$('pkCard').querySelector('[data-pkdel]').click(); await tick();
  ok(x.calls.some(k => k.m === 'DELETE' && k.p === '/pk-1') && x.flag() === null && /pkRemoved/.test(x.$('pkCard').innerHTML) && /pkTitle/.test(x.$('pkCard').innerHTML), '11 second press removes it and unmarks the phone');

  x = world({ createThrows: 'NotAllowedError' }); await x.api.pkCard(); x.$('pkAdd').click(); await tick();
  ok(/pkNotNow/.test(x.$('pkCard').innerHTML) && x.flag() === null && !x.calls.some(k => k.p === '/registration/verify') && !x.$('pkAdd').disabled, '12 cancelled on the phone: polite line, nothing saved, button back');

  x = world({ createThrows: 'InvalidStateError' }); await x.api.pkCard(); x.$('pkAdd').click(); await tick();
  ok(/pkHave/.test(x.$('pkCard').innerHTML) && x.flag() === '1', '13 phone already holds the passkey: says so, marks the phone');

  x = world({ passkeys: [{ id: 'pk-9', created_at: '2026-12-01T00:00:00Z' }] }); await x.api.pkCard();
  ok(x.flag() === null && /pkOnTitle/.test(x.$('pkCard').innerHTML), '14 a passkey made on another phone: listed here, but this phone is not offered the button');
  x = world({ flag: true }); await x.api.pkCard();
  ok(x.flag() === null, '14b the person has no passkey left: this phone stops offering the button');

  x = world({}); x.api.pkOffer(); ok(x.$('pkSignin').hidden && x.$('pkSignin').style.display === 'none', '15 sign-in screen, phone without a passkey: button truly hidden (display none, not only the attribute)');
  x = world({ flag: true, me: null }); x.api.pkOffer(); ok(!x.$('pkSignin').hidden && x.$('pkSignin').style.display === '', '16 sign-in screen, phone with a passkey: button shows');
  x.$('pkSignin').click(); await tick();
  const g = x.st.got && x.st.got.publicKey, av = x.calls.find(k => k.p === '/authentication/verify');
  ok(g && g.challenge instanceof ArrayBuffer && av && av.auth === 'Bearer PUB' && av.body.challenge_id === 'ch-a' && typeof av.body.credential.response.signature === 'string' && typeof av.body.credential.response.userHandle === 'string', '17 sign-in asks the phone, then the server');
  ok(x.st.session && x.st.session.access_token === 'AT' && x.st.session.refresh_token === 'RT' && x.st.started === 1, '18 the session is set and the Hub starts');

  x = world({ flag: true, me: null, verifyFails: true }); x.$('pkSignin').click(); await tick();
  ok(!x.st.session && x.st.started === 0 && /pkSigninFail \[webauthn_verification_failed\]/.test(x.$('msgEmail').textContent) && !x.$('pkSignin').disabled, '19 server refuses: says why, no session, button back');

  x = world({ flag: true, me: null, getThrows: 'NotAllowedError' }); x.$('pkSignin').click(); await tick();
  ok(/pkSigninNone/.test(x.$('msgEmail').textContent) && !x.calls.some(k => k.p === '/authentication/verify') && !x.$('pkSignin').disabled, '20 cancelled at sign-in: says so, code still open');

  x = world({ flag: true, me: null, disabled: true }); x.$('pkSignin').click(); await tick();
  ok(/pkSigninFail \[passkey_disabled\]/.test(x.$('msgEmail').textContent) && !x.st.got, '21 switched off after a phone was marked: fails cleanly, phone never asked');

  x = world({ flag: true, me: null, wordy: true }); x.$('pkSignin').click(); await tick();
  ok(/pkSigninFail \[500\]/.test(x.$('msgEmail').textContent) && !/sentence/.test(x.$('msgEmail').textContent), '22 the server answers with a sentence: only the status number is shown');

  x = world({ passkeys: [{ id: 'pk-9', created_at: '2026-12-01T00:00:00Z' }] }); await x.api.pkCard();
  ok(/pkOnTitle/.test(x.$('pkCard').innerHTML), '23 card is up for one person');
  x.api.pkOffer();
  ok(x.$('pkCard').innerHTML === '', '24 back at the sign-in screen: the last person\'s card is gone');

  // The stylesheet must not be able to show a hidden button: the inline style is what hides it.
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  ok(/id="pkSignin"[^>]*display:none[^>]*hidden/.test(html), '25 the page itself ships the button hidden by style');
  const L = {}; new Function('window', fs.readFileSync(path.join(dir, 'lang.js'), 'utf8'))(L);
  const keys = [...new Set(block.match(/t\('pk[A-Za-z]+'|'pk[A-Z][A-Za-z]+'/g).map(k => k.replace(/^t\(/, '').replace(/'/g, '')))].concat(['pkSignin']).filter(k => k !== 'pkCard');
  const miss = keys.filter(k => !L.LANG.en[k] || !L.LANG.es[k]);
  ok(keys.length >= 19 && !miss.length, '26 every passkey word exists in English and Spanish (' + keys.length + ' keys' + (miss.length ? ', missing ' + miss.join(',') : '') + ')');

  console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
})();

// tools/incident-test.js · 2026-12-23 · the incident report, in a real browser
// Usage: node tools/incident-test.js [dir]
// 1. File report can be seen and pressed on a small phone (it was cut to
//    a few pixels until 2026.12.23-c: its bar shared a class name with a
//    progress bar in app.css).
// 2. A send that fails says so, and the second try carries the same mark
//    and whatever was changed in between, so the database keeps one
//    report (277). A server that never answers gives the button back.
const { chromium } = require('playwright'); const path = require('path');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..'));
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const stub = () => {
  const game = { game_id: 101, date: '2027-01-05', game_num: 'A1', kickoff: '2027-01-05T17:00:00Z', field: 'F1', age_group: 'U14', competition: 'League', home: 'Reds', away: 'Blues', cr: 'Rae Ref', venue: 'Park' };
  const q = { then: (a, b) => Promise.resolve({ data: [game], error: null }).then(a, b) }; ['select', 'eq', 'limit'].forEach(k => { q[k] = () => q; });
  window.__sent = []; window.__mode = 'fail';
  window.HUB = { org: 'csa', supabaseUrl: 'https://x.test', publishableKey: 'k' };
  window.supabase = { createClient: () => ({ from: () => q, auth: { getSession: async () => ({ data: { session: { user: {} } } }) },
    rpc: (f, a) => { if (f !== 'incident_file') return Promise.resolve({ data: { first_name: 'Rae', last_name: 'Ref' } });
      window.__sent.push(JSON.parse(JSON.stringify(a.p)));
      if (window.__mode === 'hang') return new Promise(() => {});
      return Promise.resolve(window.__mode === 'fail' ? { data: null, error: { message: 'TypeError: Failed to fetch' } } : { data: { ok: true, id: 7, sitout: 1, team: 'Blues' } }); } }) };
};
(async () => {
  const b = await chromium.launch();
  for (const es of [false, true]) {
    const c = await b.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: 'block' }), p = await c.newPage(), errs = [], tag = es ? ' (Spanish)' : '';
    p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await p.clock.install();
    if (es) await p.addInitScript(() => localStorage.setItem('hub-lang', 'es'));
    await p.addInitScript(stub);
    await p.route('**/*', r => { const u = r.request().url(); if (/supabase\.js|config\.js/.test(u)) return r.fulfill({ contentType: 'text/javascript', body: '' }); return u.startsWith('file:') ? r.fallback() : r.fulfill({ body: '{}' }); });
    await p.goto('file://' + dir + '/incident.html?gameId=101&date=2027-01-05'); await p.clock.runFor(800);
    const seen = await p.evaluate(() => { const e = document.getElementById('fileBtn'), r = e.getBoundingClientRect(), at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.height >= 44 && r.top >= 0 && r.bottom <= innerHeight && at === e; });
    ok(seen, 'File report is on the screen and can be pressed' + tag);
    await p.click('#typeSeg button[data-type="sendoff"]'); await p.fill('#pName', 'Pat Player'); await p.selectOption('#pTeam', { index: 1 });
    const say = t => p.evaluate(x => { const n = document.getElementById('narr'); n.value = x; n.dispatchEvent(new Event('input', { bubbles: true })); }, t);
    await say('First words.'); await p.evaluate(() => submitIncident()); await p.clock.runFor(100);
    const m1 = await p.textContent('#err'); ok((es ? /señal/i : /No signal/).test(m1) && !/fetch/.test(m1) && !(await p.isDisabled('#fileBtn')), 'a failed send says there is no signal and gives the button back' + tag);
    await p.evaluate(() => { window.__mode = 'hang'; submitIncident(); }); await p.clock.runFor(26000);
    ok(!(await p.isDisabled('#fileBtn')), 'a server that never answers gives the button back' + tag);
    await say('Second words.'); await p.evaluate(() => { window.__mode = 'ok'; submitIncident(); }); await p.clock.runFor(100);
    const s = await p.evaluate(() => window.__sent);
    ok(s.length === 3 && !!s[0].client_key && s[0].client_key.length >= 10 && s.every(x => x.client_key === s[0].client_key), 'every try carries the same mark' + tag);
    ok(s.map(x => x.client_try).join() === '1,2,3', 'the tries are numbered, so the newest wins' + tag);
    ok(s[2] && s[2].narrative === 'Second words.' && s[2].team_side === 'away' && s[2].game_id === '101', 'the last try carries what was changed' + tag);
    ok(await p.evaluate(() => document.getElementById('done').classList.contains('on')), 'the referee is told it arrived' + tag);
    ok(!errs.length, 'no page errors' + tag + (errs.length ? ': ' + errs.join(' | ') : '')); await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();

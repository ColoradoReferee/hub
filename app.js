// app.js · Colorado Referees Hub · 2026-12-31
// Copyright (c) 2026 JAReferee LLC and Colorado Soccer Association. All rights reserved. See LICENSE.
// (31 Dec a: Keep my details private, a switch on Your day and on the
// person card: phone, email, birth year and address are hidden (284).
// 30 Dec b: a parent leaves a name and phone for emergencies on Your
// family; emails and sign-in changes on the person card need Private
// details or program settings (283).
// 30 Dec a: private details are tighter. A referee's phone and email show
// only to a title that opens Private details; a birth date shows as the
// year and age; a minor's own number has no Text anywhere, and a Call
// only in Emergency contacts when no parent phone is on file; emergency contacts are for referees under 18 with a game
// or class today; People search never reads a birth date (282).
// 29 Dec a: Approve on an evaluation keeps the score and level typed on the
// screen. Before, they were lost unless Save was pressed first.
// 28 Dec a: a session that is canceled stays in Setup, marked Canceled,
// where it can be reopened; its bulletin comes down with it. Before, it
// left Setup too and could not be found again. Setup has What changed for
// ADMIN: who changed what, and when (279).
// 23 Dec c: words in gold and red read on every background, day and dark.
// The dates on the finance screens fit a small phone. Sign out is a real
// button size. Search boxes and file boxes have a name for a screen reader.
// incident.html: the File report button can be seen again, and a report
// sent twice is one report (277).
// 23 Dec b: on a training game for the coaches meeting (competition Coach
// Class) any coach who may write evaluations can open the Evaluator; real
// games still need the assignment. Two hints said My notes, the screen is
// My notebook.
// 23 Dec a: Your day is shorter. What needs an answer comes first: staff
// alerts lead the screen, then the game, an evaluation to do, a license to
// renew. The rest is folded to one line each: upcoming games, the latest
// feedback (opening it is what marks it read), the evaluation request, the CO90 group, and the year. On a
// day with no game the season stays open. What is this screen is a small
// question mark in the top bar.
// 22 Dec c: the Instructor side says when to press PASSED in the Learning
// Center; the Assignr account follows about 3 days later.
// 22 Dec b: people who run a class have an Instructor side on Your day, one
// switch away from the referee side (class.js, 275). The class teacher
// signs in to the class and nothing else.
// 22 Dec a: Program Snapshot asks five questions and answers each with one
// number; the charts are folded below. The registration count is the newest
// weekly one, not the September report. The Director of Referees and the
// Director of Referee Development have a home of their own: what needs them,
// their questions with the numbers, their tools. Referee Development shows
// its four main tabs, the others behind More.
// 21 Dec b: Notes has a side for each thing a person does: as a referee,
// as a futsal referee, as a coach. The Notes tab opens the side used last.
// A Help call shows on top of whatever screen is open for the people it
// goes to (272), with On my way and Handled.
// 21 Dec a: no signal. The Hub keeps the saved day on screen, says when it
// was saved and connects again by itself, instead of dropping it and
// showing the sign-in screen. The saved copy also holds the games of the
// next seven days and the coach's games for the day. A refresh that fails
// no longer empties the screen or the saved copy. The database library is
// served from this site (vendor/), not from an outside one.
// 19 Dec b: Assignor reference, weekly calendar: the weekend weather
// cutoff is 2 hours before the first game of the day for that program,
// no fixed clock time, as Referee Operations asked.
// 19 Dec a: Assignor reference, canceled games: weekend weather or field
// closure is 2 hours' notice, not 3, and the 6:30 am line is gone, as
// Referee Operations asked. The Library's referee section says the same.
// 18 Dec j: the notebook's search also looks in game notes and personal
// notes, and a game note keeps the name of the official it was written
// about (271), so a later crew change does not move it.
// 18 Dec i: the coach's notebook (270). My notes becomes My notebook:
// every referee this coach has given feedback to, a search across all of
// it, one referee's page with the feedback, the game notes kept and a
// private line of notes; game notes are no longer deleted after 3 days;
// the coach's game screen links each official to their notebook page.
// 18 Dec h: incident reports in the Hub's own database (269). The
// incident page finds the game in the database and files there; the
// Command Center has an Incidents tab for follow up; a send-off puts
// the person on a sit out that shows, in red, on the referee's screen
// for that team's next game.
// 18 Dec g: refunds (266). A referee who paid for a session and is no
// longer on it can ask for a refund; a holder of Setup approves or
// declines, or sends a payment for refund from the payments report;
// Finance sees what is approved and refunds it in Stripe. Setup opens
// with one Finance fold (refunds, payments, staff hours) and Your day
// has a Finance entry for staff.
// 18 Dec f: from the walkthrough. The Hub notices a newer release when
// it comes back to the front (a home-screen Hub never reloaded itself);
// an invitation-only session posts no bulletin and its bulletin shows
// only to the people on its list; a session can be edited; a session's
// bulletin shows in the reader's language; Command Center lists the
// scores sent for the day; a coach sees what other coaches released
// about a crew without reloading; the busiest month and "to" follow the
// language.
// 18 Dec e: feedback to the coach. In Review, anyone who holds Review
// can write a comment to the coach under a note (265); the coach sees
// it on that note under My notes, with a card on Coaching while it is
// new. The referee never sees it.
// 18 Dec d: a referee coach publishes their own saved notes from the
// game screen (262, the coach_release unlock) and the AI draft is for
// that unlock too; mentors keep the Review path.
// 18 Dec c: when a draft cannot be written, the reason the draft
// writer gave is shown under the message.
// 18 Dec b: game notes. A coach jots moments during a game (minute,
// official, a line) in a private notebook, kept on the phone and in the
// coach's own store for 3 days (261). Each official's box lists its
// moments, a tick sends one with the feedback, and "Draft from my notes"
// asks note-draft for a first paragraph. The Minute field left the boxes.
// 18 Dec a: the guardian approval on a referee's contact card read
// "Invalid Date"; it now shows the day the approval was recorded;
// 17 Dec i: the week by week registration chart drew counts on a percent
// scale with every date written out; it now fits its numbers, places points
// by date and writes only a few dates. Switching the year in Your year shows
// the loader and keeps each year once read;
// 17 Dec h: the two Download spreadsheet buttons showed before there was
// anything to download (a button ignores the hidden attribute here);
// 17 Dec g: the pill glide was too faint and too quick to see: the moving
// highlight is now gold, solid while it slides, and takes 420 ms;
// 17 Dec f: the payments and hours reports show totals and short
// breakdowns; every row sits in a fold; the two dates share one line;
// 17 Dec e: a home of its own for the Finance title: payments and staff
// hours (259), and none of the referee's day or tabs;
// 17 Dec d: the payments report also opens for the 'payments' key alone,
// the Finance title (258): Setup then shows only payments, no fee boxes;
// 17 Dec c: a payments report in Setup, Fees: paid and refunded payments
// between two dates, totals, and a spreadsheet to download;
// 17 Dec b: the minute of the game on a note now shows everywhere the
// note does: the referee card, the printed evidence pack and the Released
// column; the whole crew box takes a minute too. The card and the pack
// show it once 256 has run and are unchanged until then;
// 17 Dec a: polish, three pieces: the loader is a ball that fills in the
// program's gold; a button that is working shows its own progress bar; in
// a row of pills the highlight travels to the new choice. All
// three stand still when the phone asks for less motion;
// 16 Dec i: the "check your email" line no longer says the code is
// good for 10 minutes: how long a code lasts is a Supabase setting (now
// longer, for codes sent the day before a class), so the Hub states no time,
// on the sign-in screen or on the staff card that makes a code; making a
// second code for the same person asks first for a day, not an hour;
// 16 Dec h: Sign out ends the session on this device only (it used to
// end every device's); a session that ends under the Hub now says so and
// goes to sign-in, where before the screen stayed up and searches came
// back empty;
// 16 Dec g: passkeys, built and switched off: a card on Your day adds
// one and the sign-in screen offers it on a phone that holds one; nothing
// shows until passkeys are turned on in Supabase, and then to admins only
// while it is tried (PK_FOR); the emailed code always stays;
// 16 Dec f: the live board also hears bulletins, protection alerts,
// scores and, once 250 has run, real changes to today's games (a field
// move, a crew switch, a cancellation); the game listener is on its own
// channel so the rest keeps working before 250;
// 16 Dec e: choosing Spanish is now saved to the person's own record,
// so texts and emails follow it; needs 249, harmless before it runs;
// 16 Dec d: Assigning carries an Assignor reference fold: canceled
// games and pay status, short crews, the post-weekend review and the
// week, from the 2027 Assignor Reference Packet, titles only; wording on
// contact with minors says 9 am to 7 pm everywhere; the Library gains
// the 2027 turn-back rules and the higher-game rule;
// 16 Dec c: the notification can no longer be held up by the phone's
// storage: after a second and a half it shows in English; the count of
// emails held for a minor says 9 am, the program's own rule;
// 16 Dec b: the notification is in English unless the person has set the
// Hub to Spanish on that phone, the same rule as everything else; the
// public field map opens in English too unless Spanish was chosen;
// 16 Dec a: a referee can ask their phone to tell them when new feedback
// is waiting: a card on Notes turns it on, off, and sends a test. The
// notification says only that feedback is waiting, in English and
// Spanish. Who is told when is decided in the database (246): adults at
// once, anyone under 18 only between 9:00 and 19:00;
// 15 Dec g: Coaching, one screen per game: a box for the whole crew and one
// for each official, one Save for all of them; one photo of handwritten
// notes is sorted into the boxes by role; the topic chips are the
// Evaluator's categories (245, hidden until it has run); drafts stay on
// the phone while the coach writes, and a note written with no signal
// waits on the phone and sends itself when the signal is back;
// f: Season in review for the whole program, screen #program, for the
// holders of five titles only (244 decides, in the database): games,
// officials, new officials, months, competitions, coaching notes and who
// wrote them, formal evaluations, fitness passes, the busiest officials;
// the entry on Your day is hidden until 244 has run and for everyone else;
// e: Command Center, Premium tab: applications waiting for a decision
// come first, under their own heading, and the tab wears the same count
// as the Command Center entry on Your day; d: Year in review, a screen of an official's own year: games by
// position and by month, days and weeks with a game, the busiest day,
// the field worked most, competitions, the crewmate worked with most,
// coaching notes and what they were about, the fitness pass and a top 100
// place in the state; opened from the year fold on
// Your day; needs 243, the button is hidden until it has run;
// c: a coach can put the minute of the game on a note; the referee and
// the reviewer see it beside the note, so the moment can be found on film;
// needs 242, hidden until it has run; b: two errors from the Hub's own error log closed: the coach-session
// search on Referee Development no longer loses its box to a second
// search field held in the same variable; a person card that has lost its
// place is put back; a: a sign-in whose record
// could not be read is tried again and, if it still fails, says so with
// the reason and a Try again button, instead of saying no referee record
// carries the email)
// 2026-12-08 (f: a bulletin looks like a
// bulletin: its own card under the day's header, labelled, with a Sign up
// button when it announces a class; e: People search cards carry
// the grade and the last four of the US Soccer id, and the registration
// import folds a person's second US Soccer id into their one record, 203;
// d: Names to link says where
// each name's feedback was given, on which field and by whom, 201;
// c: a refused sessions read
// falls back to the older columns instead of emptying Sign up, 199; a licence
// replaced by a higher one in the same track is not asked for, and licence
// dates carry the year; b: past sessions show in Setup
// again, a saved session opens straight away, a list can come from a
// spreadsheet or CSV file, every licence on Your day says registered, renew
// or expired, and the Academy seal from 195; a: paste a list into a session
// and self check-in with a room code, 194; 2026-12-07 a to f: the title
// access matrix, 187 to 192); 2026-12-06 (c: the visit log, 185: the
// Hub counts screen opens per person per day and the State view shows the
// report to its two named viewers only; b: Hub use on the State
// view, 184: sign-ins by group, new sign-ins by week, referee coaches not
// in yet, and a CSV of who signed in and when; a: the Evaluation Writer is
// earned, 181: a coach writes their own report until a reviewer turns the
// Writer on from their person card; reviewers get Compare with the Writer on
// any coach's report, its own draft and writing feedback, never over the
// coach's text; 2026-12-04 a: every certification on the
// person card, current or expired with dates and the import date, from 177;
// complete evaluations with no report fold open on the Development center
// and join its badge (178); the payroll sheet totals hours by payer (the
// event each report was filed under, else its venue) and downloads a CSV;
// premium pay by role, the
// Premium tab lists Referee Mentors T1, Mentor + T2 and Referee Coaches T3
// from 176 beside the queue, and the Assignr export merges both, higher tier
// wins; 2026-12-02 a: DSC decoded, the diagonal
// system of control: the National track counts only full-crew games, its
// own synced and logged numbers from 166; 2026-12-01 c: the National numbers stand
// confirmed against the current Eligibility and Requirements document, so
// the tracker hint stops hedging; b: the National track on the
// upgrade tracker (40 centers, 25 ARs, figures to confirm) and the games
// leaderboard list gated to staff, the referee's own rank line kept;
// a: premium pay 2027: the
// current-year license gate on the application, fix-and-resubmit on a
// returned one, the registered flag in the review queue, and the approved
// list exported in Assignr's shape; f: a failed draft says why
// (the Edge Function's own message, never a bare non-2xx) and a fresh
// draft names the model that wrote it; e: Start an evaluation
// button on Coaching, payment pills on My evaluations rows, the RefEval
// score pre-fills from the evaluator's final score; d: My evaluations on Your
// day for coaches, red count when reports wait, and the Coaching fold
// opens itself; c: the evaluation screen
// reads like the US Soccer form (match block, scores, the coach's words,
// metrics, capacity), the Writer's Draft button is primary and no longer
// waits for the session to close, and the drafted report splits into
// RefEval boxes with one-tap copy; b: evaluation request chips
// gated by grade and history, needs 151; a: View as resets the season
// board and the badge counts, so an admin viewing as a referee sees that
// referee's season, not their own; found live) · 2026-11-24 (b: Do not send asks why and the Not sent folder shows it (needs 137), gold nudge, unread fold speaks when empty; a: note nudge, coach writing tip (needs 136 + note-clean v2), never-seen counts in scheduling, released-but-unread fold; 2026-11-23 f: client errors report themselves, errors fold on the State view, needs 135; e: link extra sign-in emails on the person card, needs 134; d: sign-in bounce copy names the fix; c: board refetch floor, 15s, emergencies exempt; b: PWA shell: manifest, service worker, icons; a: dual-write retired for switches, bulletins and emergencies; needs 129, 130, 131)
// Reads from the database as the signed-in person. Coaching notes write
// to the database directly; the 10 day submission countdown sits on
// every evaluation not yet submitted.
(function () {
  'use strict';
  // The version. Goes up with every change to any file in this folder.
  var VERSION = '2026.12.31-a';
  var C = window.HUB, L = window.LANG;
  var sb = window.supabase.createClient(C.supabaseUrl, C.publishableKey);
  // Unexpected client errors report themselves (135); five per page
  // load at most, silent, nothing personal beyond the signed-in id.
  var ERRN = 0;
  function logErr(m, s) {
    try {
      if (ERRN >= 5 || !m) return; ERRN++;
      sb.rpc('log_err', { p_version: VERSION, p_screen: (location.hash || '').slice(0, 40), p_msg: String(m).slice(0, 300), p_stack: String(s || '').slice(0, 800), p_online: navigator.onLine !== false, p_org: C.org || '', p_ua: navigator.userAgent.slice(0, 200) }).then(function () {}, function () {});
    } catch (e) {}
  }
  window.addEventListener('error', function (e) { logErr(e.message, e.error && e.error.stack); });
  window.addEventListener('unhandledrejection', function (e) { var r = e.reason || {}; logErr(r.message || String(e.reason || ''), r.stack); });
  var $ = function (id) { return document.getElementById(id); };
  var S = { lang: 'en', me: null, games: [], checkins: {}, notes: [], bulletins: [], events: [], game: null, reason: null,
            coach: { games: [], venue: null, game: null, ref: null, area: null, notes: [] } };

  // ── Words ────────────────────────────────────────────────────────
  function t(key) {
    var o = L[S.lang], parts = key.split('.');
    for (var i = 0; i < parts.length; i++) { if (o == null) return key; o = o[parts[i]]; }
    return o == null ? key : o;
  }
  function applyWords() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-title]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-title'))); });
  }
  // The service worker cannot read the Hub's settings, so the chosen
  // language is also left where it can: a small store it reads when a
  // notification arrives. English unless Spanish was chosen here.
  function langForWorker(l) {
    try {
      var rq = indexedDB.open('hub-prefs', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); };
      rq.onsuccess = function () { var db = rq.result; try { var tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(l === 'es' ? 'es' : 'en', 'lang'); tx.oncomplete = tx.onabort = tx.onerror = function () { try { db.close(); } catch (e) {} }; } catch (e) { try { db.close(); } catch (e2) {} } };
    } catch (e) {}
  }
  // The language a person chose goes on their own record, so the texts
  // and emails the program sends follow it. Only that person's own tap is
  // saved: the switch remembers who tapped it ('hub-lang-by'), so a second
  // person signing in on the same phone neither inherits the first one's
  // Spanish nor undoes it. A tap on the sign-in screen counts for whoever
  // signs in next on that same page; a tap made during View as counts for
  // nobody.
  var LANG_TAP = false;
  function langSave() {
    try {
      if (!S.me || !S.me.person_id || S.me.previewing) return;
      var me = String(S.me.person_id);
      if (LANG_TAP) { LANG_TAP = false; localStorage.setItem('hub-lang-by', me); }
      if (localStorage.getItem('hub-lang-by') !== me) return;
      var chosen = localStorage.getItem('hub-lang'); if (!chosen) return;
      var cur = chosen === 'es' ? 'es' : 'en', key = 'hub-lang-saved:' + me;
      if (localStorage.getItem(key) === cur) return;
      sb.rpc('set_my_language', { p_lang: cur }).then(function (r) {
        if (!r || r.error || r.data !== true) return;
        try {
          localStorage.setItem(key, cur);
          // Tapped again while this was on its way: save the newer choice.
          if ((localStorage.getItem('hub-lang') === 'es' ? 'es' : 'en') !== cur) langSave();
        } catch (e) {}
      }, function () {});
    } catch (e) {}
  }
  function setLang(l) {
    S.lang = l;
    try {
      localStorage.setItem('hub-lang', l);
      if (S.me && S.me.previewing) localStorage.removeItem('hub-lang-by');
      else if (S.me && S.me.person_id) localStorage.setItem('hub-lang-by', String(S.me.person_id));
      else { localStorage.removeItem('hub-lang-by'); LANG_TAP = true; }
    } catch (e) {}
    langForWorker(l); langSave(); applyWords(); renderAll(); pkPaint();
  }

  // ── Theme ────────────────────────────────────────────────────────
  function setTheme(th) {
    if (th) document.documentElement.setAttribute('data-theme', th); else document.documentElement.removeAttribute('data-theme');
    try { th ? localStorage.setItem('hub-theme', th) : localStorage.removeItem('hub-theme'); } catch (e) {}
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(dark ? 'light' : 'dark');
  }

  // ── Small helpers ────────────────────────────────────────────────
  // Look, don't touch: while viewing as someone else, no write reaches the backend.
  var _fetch = window.fetch.bind(window);
  window.fetch = function (url, opts) {
    if (S.me && S.me.previewing && String(url).indexOf(C.backend) === 0 && opts && opts.method === 'POST') {
      return Promise.resolve({ json: function () { return Promise.resolve({ status: 'error', message: t('previewNoWrite') }); } });
    }
    return _fetch(url, opts);
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ── Screen tips: every screen explains itself to a first-time visitor,
  // behind one small question mark in the top bar.
  // What is this screen: one bold line of purpose, then the glance
  // list. Each entry is [english, spanish]; lead + points render as the
  // tip card. This layer trains and markets at once: what the screen is
  // for, what lives on it, what you can do from it.
  var HUB_GUIDE = {
    's-day': [
      { lead: 'Home base. Open it on game morning and your whole day is already here.', points: [
        'Countdown, field, matchup and your crew for the next game, with one-tap check-in when you arrive.',
        'Running late? One tap tells the Site Coordinator; the card shows when they have seen it.',
        'Your season as the Colorado flag: games, your rank statewide, your busiest months, badges earned.',
        'Colorado, today: how many officials and games are on fields across the state right now.',
        'Released coaching feedback, program bulletins, fitness sign-ups and registration reminders.',
        'Staff tools sit in the grid below; the tab bar at the bottom jumps anywhere.'] },
      { lead: 'Tu base. Ábrela la mañana del partido y todo tu día ya está aquí.', points: [
        'Cuenta regresiva, cancha, enfrentamiento y tu equipo arbitral, con registro de un toque al llegar.',
        '¿Vas tarde? Un toque avisa al coordinador de sede; la tarjeta muestra cuándo lo vio.',
        'Tu temporada como la bandera de Colorado: partidos, tu lugar estatal, tus meses, insignias.',
        'Colorado, hoy: cuántos oficiales y partidos hay en canchas de todo el estado ahora mismo.',
        'Comentarios de coaching entregados, avisos del programa, pruebas físicas y registro.',
        'Las herramientas del personal están en la cuadrícula de abajo; la barra inferior salta a todo.'] }],
    's-game': [
      { lead: 'Everything about one game, before and after the whistle.', points: [
        'Matchup, crew and who has arrived, at a glance.',
        'Check in, open the venue map to your field, read this competition’s rules.',
        'After the final whistle: enter the score, request a formal evaluation, file an incident report.'] },
      { lead: 'Todo sobre un partido, antes y después del silbatazo.', points: [
        'Enfrentamiento, equipo arbitral y quién ya llegó, de un vistazo.',
        'Regístrate, abre el mapa de la sede hasta tu cancha, lee las reglas de esta competencia.',
        'Tras el silbatazo final: captura el marcador, pide una evaluación formal, reporta un incidente.'] }],
    's-program': [
      { lead: 'The whole program\'s year, for program leadership only.', points: [
        'Games, officials and new officials, month by month.',
        'Coaching: notes released, who wrote them, and how many officials got feedback.',
        'Formal evaluations and fitness passes. Anything waiting for action is at the top.'] },
      { lead: 'El año de todo el programa, solo para la dirección del programa.', points: [
        'Partidos, árbitros y árbitros nuevos, mes a mes.',
        'Coaching: notas publicadas, quién las escribió y cuántos árbitros recibieron comentarios.',
        'Evaluaciones formales y pruebas físicas aprobadas. Lo que espera una acción va arriba.'] }],
    's-year': [
      { lead: 'Your year on the field, from the games on your record.', points: [
        'Games by position and by month, the days and weeks you worked, and the place you worked most.',
        'The coaching notes released to you this year and what they were about.',
        'Only you see this page. Pick another year at the top.'] },
      { lead: 'Tu año en la cancha, según los partidos en tu registro.', points: [
        'Partidos por posición y por mes, los días y semanas que trabajaste y el lugar donde más estuviste.',
        'Las notas de coaching que recibiste este año y de qué trataron.',
        'Solo tú ves esta página. Elige otro año arriba.'] }],
    's-notes': [
      { lead: 'Your coaching file: every released note ever written for you.', points: [
        'Newest first, with who wrote it and from which game.',
        'A note only lands here after Review approves it; what you read is what the program stands behind.'] },
      { lead: 'Tu expediente de coaching: cada nota entregada que se ha escrito para ti.', points: [
        'La más reciente primero, con quién la escribió y de qué partido.',
        'Una nota llega aquí solo después de que Revisión la aprueba; lo que lees, el programa lo respalda.'] }],
    's-coach': [
      { lead: 'The referee coach’s working day.', points: [
        'Pick a venue and block; games assigned to you are already marked.',
        'Tap a crew member and speak or type a short note; the program tidies it into clean feedback.',
        'See which referees have never been seen by a coach, and mark the days you can coach.'] },
      { lead: 'El día de trabajo del coach de árbitros.', points: [
        'Elige sede y bloque; los partidos asignados a ti ya están marcados.',
        'Toca a un oficial y dicta o escribe una nota corta; el programa la pule en un comentario limpio.',
        'Mira qué árbitros nunca han sido vistos por un coach y marca los días que puedes acudir.'] }],
    's-coachgame': [
      { lead: 'One game from the coach’s chair.', points: [
        'The crew, with each official’s coaching history beside the name.',
        'Write for one official at a time; talk to text works on the field.',
        'A formal evaluation assigned to you opens the Evaluator from here.'] },
      { lead: 'Un partido desde la silla del coach.', points: [
        'El equipo arbitral, con el historial de coaching de cada oficial junto al nombre.',
        'Escribe para un oficial a la vez; el dictado por voz funciona en la cancha.',
        'Una evaluación formal asignada a ti abre el Evaluador desde aquí.'] }],
    's-mynotes': [
      { lead: 'Your own notes and where each one stands.', points: [
        'Raw beside cleaned, so you see exactly what changed.',
        'Pending, cleaned, released, read: the whole journey of every note you wrote.'] },
      { lead: 'Tus propias notas y el estado de cada una.', points: [
        'El original junto al pulido, para ver exactamente qué cambió.',
        'Pendiente, pulida, entregada, leída: el viaje completo de cada nota que escribiste.'] }],
    's-review': [
      { lead: 'Quality control before feedback reaches a referee.', points: [
        'The cleaned note sits beside the coach’s original.',
        'Approve, edit, or release as written; nothing reaches a referee unreviewed.',
        'The coverage board shows who is writing and which referees are being seen.'] },
      { lead: 'Control de calidad antes de que un comentario llegue al árbitro.', points: [
        'La nota pulida junto al original del coach.',
        'Aprueba, edita o entrega tal cual; nada llega a un árbitro sin revisión.',
        'El tablero de cobertura muestra quién escribe y a qué árbitros se está viendo.'] }],
    's-state': [
      { lead: 'The whole program on one screen, live from the database.', points: [
        'What needs attention first, then five questions, each answered with one number.',
        'Look closer opens the charts: year by year, who they are, and where they live.',
        '2027 registration pace: brand new, returning, and who has gone quiet since last season.',
        'The state map: where every official lives, laid against where the games are.',
        'The Academy pipeline: each school class, how many certified, how many still hold a badge today.',
        'Every count uses one definition and one source; what changed today is already in these numbers.',
        'This is the screen the program’s leadership reads; what it says is what is true.'] },
      { lead: 'Todo el programa en una pantalla, en vivo desde la base de datos.', points: [
        'Primero lo que requiere atención; luego cinco preguntas, cada una con un número.',
        'Ver más de cerca abre las gráficas: año por año, quiénes son y dónde viven.',
        'Ritmo de registro 2027: nuevos, los que regresan y quiénes se han quedado callados.',
        'El mapa estatal: dónde vive cada oficial, contra dónde están los partidos.',
        'La cantera de la Academia: cada clase escolar, cuántos certificaron y cuántos siguen con credencial hoy.',
        'Cada cifra usa una definición y una fuente; lo que cambió hoy ya está en estos números.',
        'Esta es la pantalla que lee la dirección del programa; lo que dice es lo que es.'] }],
    's-family': [
      { lead: 'The family screen: a parent or guardian’s own view.', points: [
        'Approve or revoke game day texting for each of your referees, one tap each way.',
        'Read every text the program has ever sent them: when, what, and who sent it.',
        'Texts only go out between 7am and 10pm, and never without your approval.'] },
      { lead: 'La pantalla familiar: la vista propia de un padre o tutor.', points: [
        'Autoriza o revoca los mensajes del día de partido para cada uno de tus árbitros, un toque.',
        'Lee cada mensaje que el programa les ha enviado: cuándo, qué y quién lo mandó.',
        'Los mensajes solo salen entre 7am y 10pm, y nunca sin tu autorización.'] }],
    's-center': [
      { lead: 'The development desk: where referee growth is run.', points: [
        'Formal evaluation requests: assign a coach, follow the report through to done.',
        'Upgrade candidates with live progress against the official requirements.',
        'Continuing education: record credits one at a time or a whole clinic at once.',
        'Fitness tests and classes: post a session, run the day, record the results.'] },
      { lead: 'La mesa de desarrollo: donde se dirige el crecimiento arbitral.', points: [
        'Solicitudes de evaluación formal: asigna un coach y sigue el informe hasta terminarlo.',
        'Candidatos a ascenso con progreso en vivo contra los requisitos oficiales.',
        'Educación continua: registra créditos uno por uno o una clínica entera de una vez.',
        'Pruebas físicas y clases: publica una sesión, dirige el día, registra los resultados.'] }],
    's-ops': [
      { lead: 'The live board for running a game day.', points: [
        'Needs attention shows only the fields to walk to, each with a map stamp of exactly where.',
        'Yellow card: not checked in or running late. Red card: a Help call or protection alert.',
        'Check a referee in, switch a crew, move a field, post a bulletin, all from here.',
        'Staff messages, premium applications and protection live in the tabs above.'] },
      { lead: 'El tablero en vivo para dirigir un día de partidos.', points: [
        'Requiere atención muestra solo las canchas a las que hay que caminar, cada una con su mapa.',
        'Tarjeta amarilla: sin registrar o va tarde. Tarjeta roja: una llamada de ayuda o alerta.',
        'Registra a un árbitro, cambia un equipo, mueve una cancha, publica un aviso, todo desde aquí.',
        'Mensajes del personal, solicitudes premium y protección viven en las pestañas de arriba.'] }],
    's-people': [
      { lead: 'The whole pool, one search away.', points: [
        'Licenses, clearances, titles and history on every card.',
        'Grant or remove local titles; generate a sign-in code or text a one-tap link.',
        'Names to link ties game-sheet spellings to real people, so history follows the person.'] },
      { lead: 'Todo el padrón, a una búsqueda.', points: [
        'Licencias, habilitaciones, títulos e historial en cada ficha.',
        'Otorga o quita títulos locales; genera un código de acceso o envía un enlace de un toque.',
        'Nombres por vincular une las grafias de las planillas con personas reales.'] }],
    's-assign': [
      { lead: 'Assigning without the phone tree.', points: [
        'Offer slots, watch accepts and declines land, see exactly what still needs a person.',
        'Referees mark the hours they can work; offers respect those hours.',
        'A change or cancel texts everyone affected once, automatically, and is logged.'] },
      { lead: 'Asignar sin la cadena de llamadas.', points: [
        'Ofrece espacios, mira llegar aceptaciones y rechazos, ve exactamente qué falta por cubrir.',
        'Los árbitros marcan las horas que pueden trabajar; las ofertas las respetan.',
        'Un cambio o cancelación avisa a todos los afectados una vez, automáticamente, y queda registrado.'] }],
    's-setup': [
      { lead: 'Program configuration, no engineer needed.', points: [
        'Events and leagues, each with its rules page and the tools it turns on.',
        'Venues with drawn field maps; edit a layout right here and the map updates everywhere.',
        'Sessions: post fitness tests and classes, and download the official state fitness workbook.',
        'The Assignr sync, watched: every group, every week, when it last ran, what failed.'] },
      { lead: 'Configuración del programa, sin necesitar un ingeniero.', points: [
        'Eventos y ligas, cada uno con su página de reglas y las herramientas que activa.',
        'Sedes con mapas dibujados; edita un trazado aquí y el mapa se actualiza en todas partes.',
        'Sesiones: publica pruebas físicas y clases, y descarga el libro estatal oficial de pruebas.',
        'La sincronización con Assignr, vigilada: cada grupo, cada semana, cuándo corrió, qué falló.'] }],
    's-eod': [
      { lead: 'End of day: hours on site, for pay.', points: [
        'Time in, time out; the hours compute themselves and go straight to payroll’s report.',
        'Administrators can file for any staff member with Filing for.'] },
      { lead: 'Fin del día: horas en la sede, para el pago.', points: [
        'Hora de entrada y salida; las horas se calculan solas y van directo al informe de nómina.',
        'Los administradores pueden capturar por cualquier miembro del personal con Capturando por.'] }],
    's-eval': [
      { lead: 'A formal evaluation, the official way.', points: [
        'The match log, ratings by area, critical incidents and clear errors, exactly as the national framework defines them.',
        'The written report follows the four-step debrief and ends with at most two next steps.'] },
      { lead: 'Una evaluación formal, a la manera oficial.', points: [
        'La bitácora, calificaciones por área, incidentes críticos y errores claros, tal como los define el marco nacional.',
        'El informe escrito sigue la charla de cuatro pasos y cierra con máximo dos próximos pasos.'] }],
    's-upgrade': [
      { lead: 'Your path to the next badge, counted live.', points: [
        'Centers and lines from the real schedule plus your own verified log.',
        'Fitness pass, formal evaluations and clearances, all against the official requirements.',
        'Export your game log in the official workbook shape, ready to submit.'] },
      { lead: 'Tu camino a la siguiente insignia, contado en vivo.', points: [
        'Centros y bandas desde el calendario real más tu propio registro verificado.',
        'Prueba física, evaluaciones formales y habilitaciones, todo contra los requisitos oficiales.',
        'Exporta tu registro de partidos en el formato oficial, listo para enviar.'] }],
    's-map': [
      { lead: 'The venue as it really lies.', points: [
        'Every field with its live state: gold needs eyes, red needs feet, green is handled.',
        'Referee HQ, parking and landmarks drawn in; search any field by name.',
        'Staff see check-ins ring the fields; referees see the walk to their own.'] },
      { lead: 'La sede tal como es en realidad.', points: [
        'Cada cancha con su estado en vivo: dorado pide ojos, rojo pide pasos, verde está resuelto.',
        'La carpa de árbitros, el estacionamiento y los puntos de referencia; busca cualquier cancha.',
        'El personal ve los registros rodear las canchas; el árbitro ve el camino a la suya.'] }],
    's-ref': [
      { lead: 'One official’s whole story on one card.', points: [
        'Games, released feedback, licenses, clearances, evaluations, continuing education.',
        'Staff text from the program number; a minor only with a guardian approval on file.',
        'The sign-in code and the one-tap link for this person live here too.'] },
      { lead: 'Toda la historia de un oficial en una ficha.', points: [
        'Partidos, comentarios entregados, licencias, habilitaciones, evaluaciones, educación continua.',
        'El personal envía textos desde el número del programa; a un menor solo con autorización.',
        'El código de acceso y el enlace de un toque de esta persona también viven aquí.'] }],
    's-help': [
      { lead: 'Help, one tap away, logged and answered.', points: [
        'Pick the reason; the right people are texted immediately.',
        'The Command Center sees it and acknowledges; your screen shows when they have.'] },
      { lead: 'Ayuda a un toque, registrada y respondida.', points: [
        'Elige el motivo; las personas correctas reciben un texto de inmediato.',
        'El Centro de mando lo ve y lo confirma; tu pantalla muestra cuándo lo hizo.'] }]
  };
  function hubGuide(id) {
    var sec = document.getElementById(id), top = sec && sec.querySelector('.top');
    if (!top) return;
    sec.querySelectorAll('.sbx-guide, .sbx-g-btn').forEach(function (x) { x.remove(); });
    var g = HUB_GUIDE[id]; if (!g) return;
    var es = (S.lang || 'en') === 'es', g2 = es ? g[1] : g[0], word = es ? 'Qu\u00e9 es esta pantalla' : 'What is this screen';
    var d = document.createElement('div');
    d.className = 'sbx-guide'; d.hidden = true;
    d.innerHTML = '<div class="sbx-g-lead">' + esc(g2.lead) + '</div>' + (g2.points || []).map(function (pt) { return '<div class="sbx-g-pt">' + esc(pt) + '</div>'; }).join('');
    top.insertAdjacentElement('afterend', d);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'iconbtn sbx-g-btn'; b.title = word;
    b.setAttribute('aria-label', word); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="2"></circle><path d="M9.3 9.4a2.8 2.8 0 1 1 4 2.6c-.9.5-1.3 1-1.3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="12" cy="17" r="1.2" fill="currentColor"></circle></svg>';
    b.onclick = function () { d.hidden = !d.hidden; b.setAttribute('aria-expanded', String(!d.hidden)); };
    var tools = top.querySelector('.tools');
    if (tools) tools.insertBefore(b, tools.firstChild); else top.insertBefore(b, top.children[1] || null);
  }
  function key(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function todayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function clock(iso) { var d = new Date(iso); if (isNaN(d)) return ''; return d.toLocaleTimeString(S.lang === 'es' ? 'es-US' : 'en-US', { hour: 'numeric', minute: '2-digit' }); }
  function dayShort(iso) { var d = new Date(iso + 'T12:00:00'); return d.toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function dayYear(iso) { var d = new Date(iso + 'T12:00:00'); return d.toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
  function dayLong(iso) { var d = iso ? new Date(iso + 'T12:00:00') : new Date(); return d.toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function myRole(g) {
    var keys = S.me.nameKeys || [];
    if (keys.indexOf(key(g.cr)) >= 0) return 'cr';
    if (keys.indexOf(key(g.ar1)) >= 0) return 'ar1';
    if (keys.indexOf(key(g.ar2)) >= 0) return 'ar2';
    if (keys.indexOf(key(g.fourth)) >= 0) return 'fourth';
    return 'cr';
  }
  function myNameOn(g) { return g[myRole(g)] || (S.me.first_name + ' ' + S.me.last_name); }
  function isCoachSlot(g) { return /coach|mentor/i.test(String(g.age_group || '')) || String(g.hq_role || '').toUpperCase() === 'CM'; }
  function fieldShort(f) { return String(f || '').replace(/^Field\s*/i, ''); }
  function eventFor(g) {
    var num = String(g.game_num || '').toUpperCase(), venue = key(g.venue);
    var hit = null;
    // Hub-created games (id range 900M, game_num H...) never match an event by prefix;
    // their rules come from the competition name alone.
    var isHub = Number(g.game_id) >= 900000000;
    if (!isHub) S.events.forEach(function (e) {
      if (hit) return;
      if (e.game_prefix && num.indexOf(String(e.game_prefix).toUpperCase()) === 0) hit = e;
    });
    // League games: match the competition against the event's league or name.
    var comp = key(g.competition || '');
    if (!hit && comp) S.events.forEach(function (e) {
      if (hit) return;
      var lg = key(e.league || ''), nm = key(e.name || '');
      if ((lg && lg.length > 3 && (comp === lg || comp.indexOf(lg) >= 0 || lg.indexOf(comp) >= 0)) ||
          (nm && nm.length > 3 && comp === nm)) hit = e;
    });
    if (!hit) S.events.forEach(function (e) {
      if (hit) return;
      if ((e.venues || []).some(function (v) { return key(v) === venue; })) hit = e;
    });
    return hit || S.events[0] || null;
  }
  // The event says where its rules are. No event, or no rules on it: nothing.
  function rulesFor(g) {
    if (!g) return null;
    var ev = eventFor(g);
    return ev && ev.rules_url ? ev.rules_url : null;
  }
  var BUSY = 0, LAST_ERROR = '';
  function busy(on) { BUSY += on ? 1 : -1; if (BUSY < 0) BUSY = 0; var b = $('busy'); if (b) b.style.display = BUSY === 0 ? 'none' : 'flex'; }
  async function load(p) { busy(true); LOADING = true; try { return await p; } finally { busy(false); LOADING = false; LAST_ACTIVE = Date.now(); } }
  async function loadDay() { return load(loadDay_()); }
  async function loadOps() { if (typeof LIVE !== 'undefined') LIVE.lastLoad = Date.now(); return load(loadOps_()); }
  async function loadCenter() { return load(loadCenter_()); }
  async function loadSetup() { return load(loadSetup_()); }
  async function loadReview() { return load(loadReview_()); }
  async function loadCoach() { if (OFF.on && !OFF.err && S.coach.loaded) return; return load(loadCoach_()); }
  async function loadSchedule() { return load(loadSchedule_()); }
  // E6: bulletins flagged for the sign-in page show to everyone before they
  // sign in. Fetched once per session with the anonymous key.
  var SIB = { done: false };
  async function signinBuls() {
    var el = $('signinBuls'); if (!el || SIB.done) return;
    SIB.done = true;
    try {
      var r = await sb.rpc('signin_bulletins');
      var rows = r.data || [];
      if (!rows.length) return;
      el.innerHTML = rows.map(function (b) {
        var hot = b.severity && b.severity !== 'info';
        return '<div class="card" style="gap:4px;text-align:left;margin:14px 0 0' + (hot ? ';border-color:var(--gold);border-width:2px' : '') + '"><b>' + esc(b.title || '') + '</b><div style="font-size:15px">' + esc(b.body || '') + '</div>' + (b.venue ? '<div class="hint">' + esc(b.venue) + '</div>' : '') + '</div>';
      }).join('');
    } catch (e) {}
  }
  function show(id) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.toggle('on', s.id === id); });
    hubGuide(id);
    if (id === 's-signin') { signinBuls(); pkOffer(); }
    // State, Setup and the board are read on desktops too; they get the width.
    document.body.classList.toggle('wide', id === 's-state' || id === 's-setup' || id === 's-ops');
    renderTabbar(id);
    window.scrollTo(0, 0);
  }
  // The bottom tab bar: the sections a person moves between all day.
  // Everyone gets Your day, Notes and the Library; the board when they run
  // the weekend, else Coaching when they coach. Hidden before sign-in and
  // on the guardian view.
  function renderTabbar(id) {
    var tb = $('tabbar'); if (!tb) return;
    var on = !!(S.me && S.me.person_id) && id !== 's-signin' && id !== 's-family';
    tb.classList.toggle('on', on);
    document.body.classList.toggle('tabbed', on);
    if (!on) return;
    var board = iCan('command_center'), coach = !board && iCan('coaching');
    tb.querySelector('[data-tab-board]').hidden = !board;
    tb.querySelector('[data-tab-coach]').hidden = !coach;
    tb.querySelector('[data-tab-library]').href = C.library || 'library.html';
    tb.querySelector('[data-tab-notes]').href = notesHref();
    var h = location.hash || '#day';
    var act = h === '#day' || h === '' || h === '#' ? 'day'
      : h.indexOf('#notes') === 0 || h.indexOf('#coach/notes') === 0 ? 'notes'
      : (h.indexOf('#ops') === 0 || h.indexOf('#center') === 0) ? 'board'
      : h.indexOf('#coach') === 0 ? 'coach' : '';
    ['day', 'notes', 'board', 'coach', 'library'].forEach(function (k) {
      var a = tb.querySelector('[data-tab-' + k + ']'); if (a) a.classList.toggle('on', act === k);
    });
  }

  // ── No signal ────────────────────────────────────────────────────
  // The day as last saved stays on screen with a line saying so, and the
  // Hub tries again every 20 seconds and when the phone says it is back.
  // day: this load has a day to show. at: when that day was read.
  // err: the database answered, with a fault of its own: not a signal problem.
  var OFF = { on: false, day: false, at: 0, timer: 0, busy: false, no: false, err: false };
  function within(p, ms) {
    var clockId;
    return Promise.race([p, new Promise(function (ok) { clockId = setTimeout(function () { ok({ data: null, error: { message: 'timeout' } }); }, ms); })])
      .then(function (r) { clearTimeout(clockId); return r; }, function (e) { clearTimeout(clockId); return { data: null, error: e || { message: 'error' } }; });
  }
  // A sign-in kept on this phone. With no signal the library cannot renew
  // an expired one and answers "no session", though nobody signed out.
  function storedToken() { try { return Object.keys(localStorage).some(function (k) { return /^sb-.+-auth-token$/.test(k); }); } catch (e) { return false; } }
  // Whose sign-in is on this phone. The saved copies carry it, so a copy is
  // never shown to anyone but the person it was saved for.
  function storedUid() {
    try {
      var k = Object.keys(localStorage).filter(function (x) { return /^sb-.+-auth-token$/.test(x); })[0];
      return k ? String((JSON.parse(localStorage.getItem(k)).user || {}).id || '') : '';
    } catch (e) { return ''; }
  }
  function samePerson(x, y) { return !!x && !!y && x.person_id === y.person_id && !!x.previewing === !!y.previewing; }
  // Everything read for one person goes when another takes over the screen.
  function resetPerson() {
    // Students' names never stay behind on a shared computer.
    classReset(); ['classHome', 'homeSwitch'].forEach(function (id) { if ($(id)) $(id).remove(); }); $('s-day').classList.remove('class-side');
    S.games = []; S.checkins = {}; S.checkinsAll = {}; S.notes = []; S.bulletins = []; S.scores = {}; S.staffMsgs = []; S.coachedVenues = []; S.late = []; S.lateOpen = []; S.evalWaiting = [];
    CHG = { rows: null, q: '', msg: '' };
    S.co90 = null; S.asg = null; S.prem = null; S.unreadN = 0; S.unreadIds = []; S.myEvalsOpenN = 0; S.game = null; ER.mine = []; ER.prog = undefined; $('dayUpcoming').innerHTML = '';
    S.coach = { games: [], venue: null, game: null, ref: null, area: null, notes: [] };
    AHEAD = { at: 0, rows: null, who: 0 }; OFF.day = false; OFF.at = 0;
    HC.rows = []; HC.msg = ''; HC.watch = false; HC.sure = 0; hcPaint();
    S.famC = null; S.famCAsked = false; KP = { on: null, busy: false, bad: false, who: 0 }; keepPaint();
  }
  function offWhen() {
    if (!OFF.at) return '';
    var d = new Date(OFF.at), c = clock(d.toISOString());
    return todayStr(d) === todayStr() ? c : dayShort(todayStr(d)) + ', ' + c;
  }
  function offBar() {
    var b = $('offBar'); if (!b) return;
    b.hidden = !OFF.on;
    var nt = document.querySelector('[data-tab-notes]'); if (nt && S.me) nt.href = notesHref();
    if (!OFF.on) { b.innerHTML = ''; return; }
    b.innerHTML = '<span>' + (OFF.no ? '<b>' + esc(t('offNo')) + '</b> ' : '') + esc(OFF.day && OFF.at ? t(OFF.err ? 'offSavedErr' : 'offSaved').replace('{when}', offWhen()) : t('offNone')) +
      (OFF.day ? '' : ' ' + esc(t('offHot')) + ' <a href="sms:' + C.hotline + '" style="color:inherit">' + esc(C.hotlineShown) + '</a>') + '</span>' +
      '<button class="btn small" type="button" id="offGo"' + (OFF.busy ? ' disabled' : '') + '>' + esc(t(OFF.busy ? 'offTrying' : 'offGo')) + '</button>';
    $('offGo').onclick = function () { offTry(); };
  }
  // True when there is a day to show.
  function offOn(err) {
    if (!OFF.day && snapOld()) OFF.day = true;
    OFF.err = !!(err && err.message !== 'timeout' && !netFail(err));
    coachOld();
    OFF.on = true; offBar();
    if (S.me && $('s-day').classList.contains('on') && leadRole() && $('leadHome')) renderLead(leadRole());   // no loading bars that never end
    if (!OFF.timer) OFF.timer = setInterval(offTry, 20000);
    return OFF.day;
  }
  function offOff() { LEAD.at = 0; PILLS.at = 0; OFF.on = false; OFF.no = false; OFF.err = false; clearInterval(OFF.timer); OFF.timer = 0; offBar(); }
  // The screens that stand on what is saved. Everything else would show an
  // empty list and look like an answer.
  function offCan(h) { return OFF.err || /^(day$|notes$|help$|game\/|family$)/.test(h) || (/^coach($|\/game\/)/.test(h) && !!S.coach.loaded); }
  function offShow() {
    if (offCan(location.hash.replace(/^#/, '') || 'day')) route(); else { renderDay(); show('s-day'); }
  }
  async function offTry() {
    if (!OFF.on || OFF.busy || STARTING || document.hidden) return;
    OFF.busy = true; offBar();
    var who = await within(sb.rpc('whoami'), 12000);
    OFF.busy = false;
    if (!OFF.on) return;
    // Words being typed wait for the next try.
    if (who.error || relBusy()) { offBar(); return; }
    if (!STARTED || !samePerson(who.data, S.me)) { start(); return; }
    flushOutbox(); momWake();
    await loadDay();
    if (OFF.on) return;
    var h = location.hash;
    if (h === '' || h === '#day') renderDay();
    else if (h === '#coach') loadCoach().then(renderCoach);
    liveSync();
  }
  window.addEventListener('online', function () { offTry(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) offTry(); });

  // ── Data ─────────────────────────────────────────────────────────
  // The database answers at most 1,000 rows per request. A Saturday has
  // more games than that. Page until a short page comes back.
  async function fetchAll(build) {
    var out = [], page = 0, size = 1000;
    for (;;) {
      var r = await build().range(page * size, page * size + size - 1);
      if (r.error) { LAST_ERROR = r.error.message || String(r.error); return { data: out, error: r.error }; }
      out = out.concat(r.data || []);
      if (!r.data || r.data.length < size || page > 20) return { data: out, error: null };
      page++;
    }
  }
  // A failed read is not "no record". With a working session the read is
  // tried three times, a few seconds apart, with a fresh token: the server
  // can refuse a token for a moment ("JWT issued at future") and a short
  // wait clears it. ME_ERR carries the reason to the sign-in screen.
  var ME_ERR = '', ME_WHY = null;
  // The minute of the game on a note (242). Until the column exists the
  // box is not shown and no read asks for it.
  var OBS_MIN = '', OBS_MIN_DONE = false, OBS_TOPIC = false, OBS_TOPIC_DONE = false;
  // The moments a coach sends with a note (261). Asked for only once the column exists.
  var OBS_MOM = false, OBS_MOM_DONE = false;
  async function obsMinProbe() {
    if (!OBS_TOPIC_DONE) {
      try {
        var r0 = await sb.from('observations').select('topic').limit(1);
        if (!r0.error) { OBS_TOPIC = true; OBS_TOPIC_DONE = true; }
        else if (/42703|PGRST204|topic/.test(String(r0.error.code || '') + ' ' + String(r0.error.message || ''))) OBS_TOPIC_DONE = true;
      } catch (e0) {}
      if (OBS_TOPIC && OBS_MIN && OBS_MIN.indexOf('topic') < 0) OBS_MIN += ',topic';
    }
    if (!OBS_MOM_DONE) {
      try {
        var r2 = await sb.from('observations').select('moments').limit(1);
        if (!r2.error) { OBS_MOM = true; OBS_MOM_DONE = true; }
        else if (/42703|PGRST204|moments/.test(String(r2.error.code || '') + ' ' + String(r2.error.message || ''))) OBS_MOM_DONE = true;
      } catch (e2) {}
    }
    if (OBS_MOM && OBS_MIN && OBS_MIN.indexOf('moments') < 0) OBS_MIN += ',moments';
    if (OBS_MIN_DONE) return;
    // Settled only by a clear answer: the column is there, or the database
    // says it is not. A dropped request is asked again on the next load.
    try {
      var r = await sb.from('observations').select('match_minute').limit(1);
      if (!r.error) { OBS_MIN = ',match_minute' + (OBS_TOPIC ? ',topic' : '') + (OBS_MOM ? ',moments' : ''); OBS_MIN_DONE = true; }
      else if (/42703|PGRST204|match_minute/.test(String(r.error.code || '') + ' ' + String(r.error.message || ''))) OBS_MIN_DONE = true;
    } catch (e) {}
  }
  function minTag(m, tp) { m = parseInt(m, 10); return (m > 0 ? '<span class="pill">' + esc(t('noteMinuteTag').replace('{m}', m)) + '</span> ' : '') + (tp ? '<span class="pill">' + esc(topicName(tp)) + '</span> ' : ''); }
  // The moments a coach chose to send with a note: minute and line, as written.
  function momsHtml(a) {
    if (!Array.isArray(a) || !a.length) return '';
    return '<div class="moms"><b>' + esc(t('momFromGame')) + '</b>' + a.map(function (x) {
      var m = parseInt(x && x.m, 10);
      return '<div class="mom-line">' + (m > 0 ? '<span class="pill">' + esc(t('noteMinuteTag').replace('{m}', m)) + '</span> ' : '') + esc(String((x && x.t) || '')) + '</div>';
    }).join('') + '</div>';
  }
  // A director's feedback to a coach about one note (265).
  function mineObs(n) { var k = function (v) { return String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); }, o = k(n.observer); return !!o && S.me && ((S.me.nameKeys || []).indexOf(o) >= 0 || o === k(S.me.first_name + ' ' + S.me.last_name)); }
  function cfbLine(x) {
    return '<div class="hint cfb" style="border:1px solid var(--gold);border-radius:8px;padding:8px"><b>' + esc(t('cfbFrom').replace('{who}', x.by_title || x.by_name || '')) + '</b>' + (x.by_title && x.by_name ? ' <span class="hint">' + esc(x.by_name) + '</span>' : '') +
      '<div style="white-space:pre-wrap;font-size:15px;color:var(--ink)">' + esc(x.body || '') + '</div>' + (x.updated_at ? '<span class="hint">' + esc(dayLong(String(x.updated_at).slice(0, 10))) + '</span>' : '') + '</div>';
  }
  async function loadMe() {
    ME_ERR = '';
    var who = await within(sb.rpc('whoami'), 12000);
    if (who.error) {
      var has = storedToken();
      if (!has) { try { var s0 = await sb.auth.getSession(); has = !!(s0.data && s0.data.session); } catch (e) {} }
      for (var tries = 0; has && who.error && tries < 2 && navigator.onLine; tries++) {
        await new Promise(function (ok) { setTimeout(ok, 2500); });
        await within(sb.auth.refreshSession(), 12000);
        who = await within(sb.rpc('whoami'), 12000);
      }
      if (who.error) { if (has) { ME_ERR = String(who.error.message || 'error'); ME_WHY = who.error; } return null; }
    }
    if (!who.data) return null;
    await obsMinProbe();
    var names = await sb.rpc('my_name_keys');
    who.data.nameKeys = (names.data || []).map(function (r) { return typeof r === 'string' ? r : r.my_name_keys; });
    return who.data;
  }
  // The crew columns hold Assignr's spelling; my name keys are lower-cased
  // and space-collapsed, and ilike is case-insensitive, so this asks the
  // server for my rows only instead of every game in the state that day.
  function mineOr() {
    var ks = (S.me.nameKeys || []).map(function (k) { return k.replace(/[,()]/g, ' ').trim(); }).filter(Boolean);
    if (!ks.length) ks = [((S.me.first_name || '') + ' ' + (S.me.last_name || '')).trim()];
    var parts = [];
    ks.forEach(function (k) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (c) { parts.push(c + '.ilike.' + k); }); });
    return parts.join(',');
  }
  async function loadDay_() {
    var today = todayStr(), keys = S.me.nameKeys || [], me0 = S.me;
    var wide = iCan('command_center') || iCan('scheduling');
    var r = await within(Promise.all([
      fetchAll(function () { return sb.from('games').select('game_id,date,game_num,kickoff,field,age_group,gender,competition,home,away,cr,ar1,ar2,fourth,venue,status,home_club,away_club,score_url')
        .eq('date', today).not('status', 'in', '(C,X,canceled_no_pay)').or(mineOr()).order('kickoff'); }),
      sb.from('events').select('id,name,game_prefix,venues,blurb,tools,rules_url'),
      sb.from('checkins').select('game_id,created_at,ref_name').eq('date', today),
      sb.from('observations').select('id,date,ref_name,observer,rater_role,final_note,cleaned_note,public_notes,cleanup_status,area,game_id,field' + OBS_MIN)
        .or((S.me.nameKeys || []).map(function (k) { return 'ref_name.ilike.' + k.replace(/[,()]/g, ' ').trim(); }).join(',') || 'ref_name.ilike.' + ((S.me.first_name || '') + ' ' + (S.me.last_name || '')).trim())
        .order('date', { ascending: false }).limit(50),
      sb.from('announcements').select('title,body,severity,created_at,venue,event_id,start_date,end_date').eq('active', true).lte('start_date', today).gte('end_date', today).order('created_at', { ascending: false }).limit(5),
      sb.from('scores').select('game_id,home_score,away_score,status,entered_by,created_at').eq('date', today),
      loadEvalRequests(),
      wide ? sb.from('staff_messages').select('id,from_name,to_venue,body,created_at').eq('date', today).order('created_at', { ascending: false }).limit(20) : Promise.resolve({ data: [] }),
      sb.rpc('coached_venues', { p_date: today }),
      sb.from('late_notices').select('id,game_id,ref_name,venue,field,eta_min,created_at,ack_by,ack_at').eq('date', today),
      loadSessions_(),
      sb.rpc('co90_card'),
      sb.rpc('asg_my'),
      sb.rpc('premium_mine'),
      iCan('evaluations') ? sb.from('evaluations').select('id', { count: 'exact', head: true }).eq('coach_person_id', S.me.person_id).or('report_status.is.null,report_status.in.(draft,returned)') : Promise.resolve({ count: 0 })
    ]), 45000);
    if (!samePerson(me0, S.me)) return;   // signed out, or someone else, while this was on its way
    // The games could not be read: what is on screen, and the saved copy, stay.
    if (!Array.isArray(r) || r[0].error) { offOn(Array.isArray(r) ? r[0].error : r.error); return; }
    var part = !!(r[2].error || r[3].error || r[5].error) || r.some(function (x) { return x && x.error && netFail(x.error); });
    S.myEvalsOpenN = (r[14] && r[14].count) || 0;
    S.co90 = r[11] && r[11].data || null;
    S.asg = r[12] && r[12].data || null;
    S.prem = r[13] && r[13].data || null;
    S.games = (r[0].data || []).filter(function (x) { return ['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return keys.indexOf(key(x[k])) >= 0; }); });
    S.events = r[1].data || [];
    if (!r[2].error) { S.checkins = {}; S.checkinsAll = {}; }
    (r[2].data || []).forEach(function (c) {
      if (!c.game_id) return;
      if (keys.indexOf(key(c.ref_name)) >= 0) S.checkins[String(c.game_id)] = c.created_at;
      (S.checkinsAll[String(c.game_id)] = S.checkinsAll[String(c.game_id)] || {})[key(c.ref_name)] = c.created_at;
    });
    // Mine means MINE: coaches and reviewers can read every released note
    // in the org, so for them this select returns org-wide rows and the
    // newest one may be someone else's. The games list already filters by
    // name keys; notes now do too, so the Day box and My notes only ever
    // show the person being viewed.
    if (!r[3].error) S.notes = (r[3].data || []).filter(function (n) { return keys.indexOf(key(n.ref_name)) >= 0; });
    // Unread released feedback. The Hub is the channel, so the Hub says
    // when something new is waiting: a badge on the Notes tab and a gold
    // strip on Your day. Read tolerantly; the screen is whole without it.
    S.unreadN = 0; S.unreadIds = [];
    try {
      var relIds = S.notes.filter(function (n) { return !n.cleanup_status || ['approved', 'edited'].indexOf(n.cleanup_status) >= 0; }).map(function (n) { return n.id; }).filter(Boolean);
      if (relIds.length && S.me.person_id) {
        var rr3 = await sb.from('note_reads').select('observation_id').eq('person_id', S.me.person_id).in('observation_id', relIds);
        if (!rr3.error) {
          var rd3 = {}; (rr3.data || []).forEach(function (x) { rd3[String(x.observation_id)] = 1; });
          S.unreadIds = relIds.filter(function (id) { return !rd3[String(id)]; }); S.unreadN = S.unreadIds.length;
        }
      }
    } catch (eU) {}
    S.bulletins = r[4].data || [];
    if (!r[5].error) S.scores = {}; (r[5].data || []).forEach(function (x) { S.scores[String(x.game_id)] = x; });
    S.staffMsgs = r[7].data || [];
    S.coachedVenues = (r[8].data || []).map(function (x) { return typeof x === 'string' ? x : x.coached_venues; });
    S.late = (r[9].data || []).filter(function (l) { return keys.indexOf(key(l.ref_name)) >= 0; });
    // For whoever answers Help: late notices nobody has acknowledged yet, so Your day says so.
    S.lateOpen = iCan('command_center') ? (r[9].data || []).filter(function (l) { return !l.ack_at; }) : [];
    // For the Director of Referee Development: requests nobody has assigned a coach to yet.
    S.evalWaiting = iCan('review') ? (ER.mine || []).filter(function (q) { return q.status === 'requested'; }) : [];
    OFF.day = true; OFF.at = Date.now(); offOff();
    if (!part) { snapSave(); aheadLoad(); }
    hcLoad();
  }
  // My games for the next seven days, kept with the saved day: a phone
  // opened on Friday night still has Saturday when the field has no signal.
  var AHEAD = { at: 0, rows: null, who: 0 };
  async function aheadLoad() {
    if (!S.me || S.me.previewing || (AHEAD.who === S.me.person_id && Date.now() - AHEAD.at < 10 * 60000)) return;
    var me = S.me, keys = me.nameKeys || [], today = todayStr();
    try {
      var r = await sb.from('games').select('game_id,date,game_num,kickoff,field,age_group,gender,competition,home,away,cr,ar1,ar2,fourth,venue,status,home_club,away_club,score_url')
        .gt('date', today).lte('date', shiftDate(today, 7)).not('status', 'in', '(C,X,canceled_no_pay)').or(mineOr()).order('date').order('kickoff').limit(80);
      if (r.error || S.me !== me) return;
      AHEAD = { at: Date.now(), who: me.person_id, rows: (r.data || []).filter(function (x) { return ['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return keys.indexOf(key(x[k])) >= 0; }); }) };
      snapSave();
    } catch (e) {}
  }
  // The app opens on what it knew, then refreshes behind. The snapshot is
  // only ever painted on Your day, only for the same person on the same
  // date, and never from or into a preview session. A stale check-in or
  // offer acts against the server, which answers with the truth.
  function snapSave() {
    if (!S.me || S.me.previewing) return;
    try {
      var snap = { uid: storedUid(), date: todayStr(), at: OFF.at || Date.now(), ahead: AHEAD.who === S.me.person_id ? AHEAD.rows : null, cols: { min: OBS_MIN, topic: OBS_TOPIC, mom: OBS_MOM }, me: S.me, games: S.games, events: S.events, checkins: S.checkins, notes: S.notes, bulletins: S.bulletins, scores: S.scores, co90: S.co90, asg: S.asg, prem: S.prem, coachedVenues: S.coachedVenues, late: S.late, staffMsgs: [], lateOpen: [], evalWaiting: [] };
      var j = JSON.stringify(snap);
      if (j.length < 400000) localStorage.setItem('hub-snap', j);
    } catch (e) {}
  }
  function snapPaint() {
    try {
      if (location.hash && location.hash !== '#day') return false;
      var j = localStorage.getItem('hub-snap'); if (!j) return false;
      var snap = JSON.parse(j);
      if (!snap || snap.uid !== storedUid() || snap.date !== todayStr() || !snap.me || snap.me.previewing) return false;
      S.me = snap.me;
      ['games', 'events', 'checkins', 'notes', 'bulletins', 'scores', 'co90', 'asg', 'prem', 'coachedVenues', 'late', 'staffMsgs', 'lateOpen', 'evalWaiting'].forEach(function (k) { S[k] = snap[k]; });
      if (S.me.language === 'es' && S.lang !== 'es') { S.lang = 'es'; applyWords(); }
      show('s-day'); renderDay();
      OFF.at = snap.at || 0;
      return true;
    } catch (e) { return false; }
  }
  // The saved copy for a phone with no signal: up to seven days old. On a
  // later date only what still holds is used: the games saved ahead for
  // today, my notes, and bulletins that have not ended.
  function snapOld() {
    try {
      if (S.me && S.me.previewing) return false;
      var snap = JSON.parse(localStorage.getItem('hub-snap') || 'null'), today = todayStr();
      if (!snap || snap.uid !== storedUid() || !snap.me || snap.me.previewing) return false;
      if (S.me && S.me.person_id !== snap.me.person_id) return false;
      var same = snap.date === today;
      if (!same && (!snap.ahead || !snap.at || snap.date > today || shiftDate(snap.date, 7) < today)) return false;
      S.me = S.me || snap.me;
      ['games', 'events', 'checkins', 'notes', 'bulletins', 'scores', 'co90', 'asg', 'prem', 'coachedVenues', 'late', 'staffMsgs', 'lateOpen', 'evalWaiting'].forEach(function (k) { S[k] = snap[k]; });
      if (!same) {
        S.games = snap.ahead.filter(function (g) { return g.date === today; });
        S.checkins = {}; S.scores = {}; S.late = []; S.coachedVenues = []; S.asg = null;
        S.bulletins = (snap.bulletins || []).filter(function (b) { return b.start_date <= today && b.end_date >= today; });
      }
      OFF.at = snap.at || 0;
      if (S.me.language === 'es' && S.lang !== 'es') { S.lang = 'es'; applyWords(); }
      return true;
    } catch (e) { return false; }
  }
  // What a coach needs to write with no signal: the day's games, and which
  // parts of a note the database takes.
  function coachOld() {
    try {
      if (!S.me || S.me.previewing) return;
      var snap = JSON.parse(localStorage.getItem('hub-snap') || 'null') || {}, c = JSON.parse(localStorage.getItem('hub-snap-coach') || 'null');
      if (c && c.uid !== storedUid()) c = null;
      if (snap.cols && !OBS_MIN_DONE) { OBS_MIN = snap.cols.min || ''; OBS_TOPIC = !!snap.cols.topic; OBS_MOM = !!snap.cols.mom; }
      if (c && !S.coach.loaded && c.day === todayStr() && c.who === S.me.person_id) { Object.keys(c.coach).forEach(function (k) { S.coach[k] = c.coach[k]; }); S.coach.loaded = c.day; }
    } catch (e) {}
  }
  // The coach's games for today, for the same reason. Other coaches'
  // feedback is not kept on the phone.
  function coachSave() {
    if (!S.me || S.me.previewing || S.coach.loaded !== todayStr()) return;
    try {
      var keep = {}; ['games', 'mine', 'evals', 'assignr', 'halves', 'days', 'avail', 'venue', 'sentNotesN', 'sentEvalsN'].forEach(function (k) { if (S.coach[k] !== undefined) keep[k] = S.coach[k]; });
      var j = JSON.stringify({ uid: storedUid(), day: todayStr(), who: S.me.person_id, coach: keep });
      if (j.length < 1200000) localStorage.setItem('hub-snap-coach', j); else localStorage.removeItem('hub-snap-coach');
    } catch (e) {}
  }
  function myLate(g) { return (S.late || []).filter(function (l) { return String(l.game_id) === String(g.game_id) || (l.venue === g.venue && !l.game_id); })[0]; }

  // A folded section: one row with a count, tap to open. Native <details>,
  // so it works the same on iOS and Android with no script, and the open
  // state is remembered per screen for the session.
  var FOLD = {};
  function fold(k, title, count, inner, openDefault) {
    var open = FOLD[k] != null ? FOLD[k] : !!openDefault;
    return '<details class="fold" data-fold="' + esc(k) + '"' + (open ? ' data-o="1" open' : '') + '><summary><span class="t">' + esc(title) + '</span><span class="n">' + count + '</span></summary><div class="fold-body">' + inner + '</div></details>';
  }
  // A fold drawn open also fires toggle. Only a change by the person is remembered.
  document.addEventListener('toggle', function (e) {
    var d = e.target; if (!d || !d.matches || !d.matches('details.fold')) return;
    var k = d.getAttribute('data-fold');
    if (FOLD[k] != null || d.open !== d.hasAttribute('data-o')) FOLD[k] = d.open;
  }, true);

  // ── Talk instead of type. The browser's own speech recognition (Chrome on
  // Android, Safari on iPhone), continuous, in the Hub's language, appended to
  // the box as it hears it. Noise on a field is the enemy: hold the phone close.
  var Mic = (function () {
    var R = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, live = false, base = '';
    function ok() { return !!R; }
    function stop() { if (rec) { try { rec.stop(); } catch (e) {} } }
    function toggle(ta, btn, hint) {
      if (live) { stop(); return; }
      rec = new R(); rec.lang = S.lang === 'es' ? 'es-US' : 'en-US'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
      base = ta.value ? ta.value.replace(/\s+$/, '') + ' ' : '';
      var finalText = '';
      rec.onstart = function () { live = true; btn.textContent = t('micStop'); btn.setAttribute('aria-pressed', 'true'); btn.style.background = 'var(--red)'; btn.style.color = '#fff'; hint.textContent = t('micListening'); };
      rec.onresult = function (e) {
        var interim = '';
        for (var i = e.resultIndex; i < e.results.length; i++) { var tr = e.results[i][0].transcript; if (e.results[i].isFinal) finalText += tr + ' '; else interim += tr; }
        ta.value = base + finalText + interim; ta.scrollTop = ta.scrollHeight;
      };
      rec.onerror = function (e) { hint.textContent = e.error === 'not-allowed' ? t('micDenied') : e.error === 'no-speech' ? t('micNoSpeech') : t('micError'); };
      rec.onend = function () { live = false; btn.textContent = t('micTalk'); btn.setAttribute('aria-pressed', 'false'); btn.style.background = ''; btn.style.color = ''; if (hint.textContent === t('micListening')) hint.textContent = t('micHint'); ta.value = (base + finalText).replace(/\s+$/, ''); };
      try { rec.start(); } catch (e) { hint.textContent = t('micError'); }
    }
    window.addEventListener('hashchange', stop);
    return { ok: ok, toggle: toggle, stop: stop };
  })();

  // ── An evaluation: the session summary, the debrief list, and the report ──
  // The coach writes the formal evaluation here. The Writer drafts a first
  // pass from the log for the assigned coach and for reviewers (1 Nov,
  // Jeff's call after the first live evaluation); the coach edits it into
  // their own words before submitting. The backend allowed exactly this
  // all along; only the button was stricter.
  var EV = { row: null, busy: false };
  // The screen reads like the US Soccer evaluation form: match block,
  // scores, the coach's own words, event metrics, capacity. Everything
  // comes from the session the evaluator saved.
  function evalFormHtml(e, S_) {
    var md = S_.MD || {}, fields = S_.fields || {}, yn = S_.ynState || {}, sessions = S_.sessions || [];
    var slot = S_.slot || 'ref';
    var F_ = function (k) { return fields[slot + '-' + k] || ''; };
    var lastS = sessions[sessions.length - 1] || {};
    var fscore = lastS.homeScore != null ? lastS.homeScore + ' - ' + lastS.awayScore : '';
    var evAll = []; sessions.forEach(function (ss) { (ss.events || []).forEach(function (x) { evAll.push(x); }); });
    var nC = evAll.filter(function (x) { return x.code === 'C' || x.code === 'F+C'; }).length;
    var nRC = evAll.filter(function (x) { return x.code === 'RC' || x.code === 'F+RC'; }).length;
    var nPK = evAll.filter(function (x) { return x.code === 'PK'; }).length;
    var row = function (l, v) { return v ? '<div class="rowline"><div class="hint">' + esc(l) + '</div><b>' + esc(v) + '</b></div>' : ''; };
    var matchCard = '<div class="card" style="gap:2px">' +
      ((md.hName && md.aName) ? '<div class="vsline"><span>' + esc(md.hName) + '</span><span class="vs">' + (fscore ? esc(fscore) : 'vs') + '</span><span>' + esc(md.aName) + '</span></div>' : '') +
      row(t('crew'), [md.ref, md.ar1, md.ar2, md.fourth].filter(function (x) { return x && !/^(ar1|ar2|4th|referee)$/i.test(x); }).join(', ')) +
      row(t('evalMetricsC'), String(nC)) + row(t('evalMetricsRC'), String(nRC)) + (nPK ? row(t('evalMetricsPK'), String(nPK)) : '') + '</div>';
    var scores = (F_('score-before') || F_('score-hidden') || F_('diff'))
      ? '<div class="stats">' +
        '<div class="stat"><b>' + esc(F_('score-before') || '-') + '</b><i>' + esc(t('evalBefore')) + '</i></div>' +
        '<div class="stat"><b>' + esc(F_('score-hidden') || '-') + '</b><i>' + esc(t('evalFinalScore')) + '</i></div>' +
        '<div class="stat"><b>' + esc(F_('diff') || '-') + '</b><i>' + esc(t('evalDiffW')) + '</i></div></div>'
      : '';
    var words = '';
    if (F_('pos')) words += '<div class="card" style="gap:4px"><b>' + esc(t('evalPosT')) + '</b><div style="white-space:pre-wrap">' + esc(F_('pos')) + '</div></div>';
    if (F_('dev')) words += '<div class="card" style="gap:4px"><b>' + esc(t('evalDevT')) + '</b><div style="white-space:pre-wrap">' + esc(F_('dev')) + '</div></div>';
    var capLine = function (k, l) {
      var v = yn[slot + '-' + k], note = F_(k + '-notes');
      if (!v && !note) return '';
      return '<div class="rowline"><div>' + esc(l) + (note ? '<div class="hint">' + esc(note) + '</div>' : '') + '</div><b>' + esc(v === 'y' ? t('yes') : v === 'n' ? t('no') : '') + '</b></div>';
    };
    var cap = capLine('rec', t('evalCapRec')) + capLine('cap', t('evalCapLvl')) + capLine('cap2', t('evalCapMore'));
    if (cap) cap = '<div class="card" style="gap:2px"><b>' + esc(t('evalCapacityT')) + '</b>' + cap + '</div>';
    return '<div class="pad" style="display:grid;gap:10px">' + matchCard + scores + words + cap + '</div>';
  }
  // The Writer's part two, split at its RefEval headings so each box
  // copies into its RefEval field in one tap.
  function evalSections(txt) {
    var cut = txt.search(/\n=+\s*\n/);
    if (cut < 0) return null;
    var p1 = txt.slice(0, cut).trim(), p2 = txt.slice(cut).replace(/^\n=+\s*\n/, '');
    var names = ['POSITIVE AREAS', 'AREAS FOR DEVELOPMENT', 'BRIEF DESCRIPTIONS', 'NEXT STEPS', 'CAPACITY', 'STANDARDS CHECK'];
    var idx = [];
    names.forEach(function (n) { var m = p2.search(new RegExp('^\\s*' + n + '\\s*:?', 'mi')); if (m >= 0) idx.push({ n: n, at: m }); });
    idx.sort(function (a, b) { return a.at - b.at; });
    if (idx.length < 2) return null;
    var secs = [];
    for (var i = 0; i < idx.length; i++) {
      var seg = p2.slice(idx[i].at, i + 1 < idx.length ? idx[i + 1].at : p2.length);
      seg = seg.replace(new RegExp('^\\s*' + idx[i].n + '\\s*:?\\s*', 'i'), '');
      secs.push({ name: idx[i].n, text: seg.trim() });
    }
    return { part1: p1, secs: secs };
  }
  async function renderEval(id) {
    var body = $('evalBody'); body.innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>';
    var r = await sb.from('evaluations').select('id,coach_person_id,coach_name,ref_name,ref_person_id,game_id,game_date,venue,competition,purpose,license,status,session,final_scores,report,report_at,report_status,review_note,reviewed_at,score,level').eq('id', id).limit(1);
    var e = (r.data || [])[0]; EV.row = e;
    if (!e) { body.innerHTML = '<div class="card"><div class="hint">' + esc(t('evalGone')) + '</div></div>'; return; }
    // The Writer is earned (181): a coach drafts with it only once a
    // reviewer has turned it on for them. Reviewers see the coach's
    // switch and any comparison already run on this evaluation.
    if (S.writerOk == null) { try { S.writerOk = !!(await sb.rpc('my_writer_ok')).data; } catch (eW) { S.writerOk = false; } }
    if (EV.cmpFor !== e.id) { EV.cmp = null; EV.coachW = null; EV.cmpFor = e.id; }
    if (iCan('review')) {
      try { EV.coachW = (await sb.rpc('writer_ok_get', { p_person: e.coach_person_id })).data || null; } catch (eW2) { EV.coachW = null; }
      if (!EV.cmp) { try { EV.cmp = ((await sb.from('eval_compares').select('draft,feedback,model,built_at').eq('eval_id', e.id)).data || [])[0] || null; } catch (eW3) { EV.cmp = null; } }
    }
    var S_ = e.session || {}, md = S_.MD || {}, ratings = S_.ratings || e.final_scores || {}, sessions = S_.sessions || [];
    var areas = { MC: t('evMC'), IP: t('evIP'), GM: t('evGM'), TW: t('evTW'), POS: t('evPOS'), MOV: t('evMOV'), OS: t('evOS'), IA: t('evIA') };
    var rated = Object.keys(ratings).map(function (k) { var p = k.replace(/^sg-/, '').split('-'); return '<div class="rowline"><div>' + esc((p[0] || '').toUpperCase() === 'REF' ? t('role.cr') : (p[0] || '').toUpperCase()) + ', ' + esc(areas[p[1]] || p[1]) + '</div><b>' + esc(ratings[k]) + '</b></div>'; }).join('');
    var nEv = sessions.reduce(function (a, ss) { return a + (ss.events || []).length; }, 0);
    var inc = S_.incidents || {}, nInc = 0; Object.keys(inc).forEach(function (w) { ['cmi', 'cre'].forEach(function (k) { nInc += ((inc[w] || {})[k] || []).length; }); });
    var mine = e.coach_person_id === S.me.person_id;
    var offs = { ref: t('role.cr'), ar1: 'AR1', ar2: 'AR2', fourth: '4th' }, deb = '';
    var debItems = []; Object.keys(inc).forEach(function (w) { ['cmi', 'cre'].forEach(function (k) { ((inc[w] || {})[k] || []).forEach(function (x) { debItems.push({ w: w, k: k, x: x }); }); }); });
    debItems.sort(function (a, b) { return (b.x.discuss ? 1 : 0) - (a.x.discuss ? 1 : 0); });
    var nDisc = debItems.filter(function (d) { return d.x.discuss; }).length;
    debItems.forEach(function (d) { var x = d.x; deb += '<div class="rowline"' + (x.discuss ? ' style="background:var(--surface-2,rgba(127,127,127,.08));border-radius:8px"' : '') + '><div>' + (x.discuss ? '<span class="pill ok">' + esc(t('evalDiscussed')) + '</span> ' : '') + esc((x.time ? x.time + ' ' : '') + (offs[d.w] || d.w) + ', ' + d.k.toUpperCase() + (x.type ? ', ' + x.type : '')) + (x.brief ? '<div class="hint">' + esc(x.brief) + '</div>' : '') + '</div><b>' + esc(x.involvement || '') + (x.difficulty ? ' / ' + x.difficulty : '') + '</b></div>'; });
    var rs = e.report_status || 'draft', isRev = iCan('review');
    var canEdit = isRev || (mine && (rs === 'draft' || rs === 'returned'));
    var canSubmit = mine && e.status === 'complete' && (rs === 'draft' || rs === 'returned');
    // Drafting never waits for the evaluator session to close; only
    // submitting does. The Writer reads whatever is saved.
    // A reviewer never drafts over a coach who is still writing their
    // own; the comparison is the tool for that.
    var coachLocked = isRev && !mine && !!EV.coachW && !EV.coachW.ok && !EV.coachW.reviewer;
    var canDraft = !coachLocked && (isRev || (mine && S.writerOk && (rs === 'draft' || rs === 'returned')));
    var canCompare = isRev && !mine && !!e.report;
    var writeOwn = mine && !isRev && !S.writerOk && (rs === 'draft' || rs === 'returned');
    var rsPill = e.report ? ' <span class="pill' + (rs === 'approved' ? ' ok' : rs === 'returned' ? ' bad' : '') + '">' + esc(t('evalRs.' + rs)) + '</span>' : '';
    body.innerHTML = '<div class="pad" style="padding-top:12px"><div class="lead">' + esc(t('evalTitle')) + '</div><div class="disp" style="font-size:34px">' + esc(e.ref_name || '') + '</div><div class="hint">' + esc(e.game_date ? dayLong(e.game_date) : '') + (e.venue ? ', ' + esc(e.venue) : '') + (e.competition ? ', ' + esc(e.competition) : '') + '</div><div class="hint">' + esc(t('evalCoach')) + ' ' + esc(e.coach_name || '') + '. ' + esc(e.purpose || '') + (e.license ? ', ' + esc(e.license) : '') + ' <span class="pill' + (e.status === 'complete' ? ' ok' : '') + '">' + esc(e.status === 'complete' ? t('evalComplete') : t('evalInProgress')) + '</span></div></div>' +
      '<div class="stats">' + '<div class="stat"><b>' + nEv + '</b><i>' + esc(t('evalEvents')) + '</i></div><div class="stat"><b>' + nInc + '</b><i>' + esc(t('evalIncidents')) + '</i></div><div class="stat"><b>' + Object.keys(ratings).length + '</b><i>' + esc(t('evalRatings')) + '</i></div></div>' +
      (deb ? fold('evdebrief', t('evalDebrief'), nDisc || nInc, '<div class="pad hint" style="padding-top:0">' + esc(t('evalDebriefHint')) + '</div><div class="pad">' + deb + '</div>', false) : '') +
      (rated ? fold('evratings', t('evalRatingsTitle'), Object.keys(ratings).length, '<div class="pad">' + rated + '</div>', false) : '') +
      evalFormHtml(e, S_) +
      (e.game_id ? '<div class="pad" style="padding-top:8px"><a class="btn outline small" href="evaluator.html?game=' + esc(e.game_id) + '">' + esc(t('evalOpenEvaluator')) + '</a></div>' : '') +
      '<div class="disp h2">' + esc(t('evalReport')) + rsPill + evalDuePill(e) + '</div><div class="pad hint" style="padding-top:0">' + esc(rs === 'approved' ? t('evalApprovedHint') : rs === 'submitted' && !isRev ? t('evalLocked') : t('evalReportHint')) + '</div>' +
      (rs === 'returned' && e.review_note ? '<div class="pad"><div class="card" style="border-color:var(--bad,#c0392b)"><b>' + esc(t('evalReviewNote')) + '</b><div style="white-space:pre-wrap">' + esc(e.review_note) + '</div></div></div>' : '') +
      '<div class="pad no-print" style="padding-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">' + (canDraft ? '<button class="btn primary" id="evDraft" style="flex:1 1 auto">' + esc(e.report ? t('evalRedraft') : t('evalDraft')) + '</button>' : '') + (canCompare ? '<button class="btn primary" id="evCompare" style="flex:1 1 auto">' + esc(EV.cmp ? t('evalCompareAgain') : t('evalCompare')) + '</button>' : '') + (writeOwn && !e.report ? '<button class="btn outline" id="evTemplate" style="flex:1 1 auto">' + esc(t('evalTemplate')) + '</button>' : '') + (e.report ? '<button class="btn outline small" id="evCopy">' + esc(t('evalCopy')) + '</button><button class="btn outline small" id="evPrint">' + esc(t('print')) + '</button>' : '') + '</div>' +
      (canDraft && !e.report ? '<div class="pad hint no-print" style="padding-top:0">' + esc(t('evalDraftLead')) + '</div>' : '') +
      (writeOwn ? '<div class="pad hint no-print" style="padding-top:0">' + esc(t('evalWriteOwn')) + '</div>' : '') +
      (coachLocked ? '<div class="pad hint no-print" style="padding-top:0">' + esc(t('evalCoachLocked')) + '</div>' : '') +
      (isRev && EV.cmp ? fold('evcompare', t('evalCompareFold'), '', '<div class="pad hint" style="padding-top:0">' + esc(t('evalCompareHint')) + '</div>' +
        (EV.cmp.feedback ? '<div class="pad" style="padding-top:0"><div class="card" style="gap:6px;border-color:var(--gold)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>' + esc(t('evalCmpFeedback')) + '</b><button class="btn outline small no-print" id="evCmpCopy">' + esc(t('evalCopy')) + '</button></div><div style="white-space:pre-wrap">' + esc(EV.cmp.feedback) + '</div></div></div>' : '') +
        (EV.cmp.draft ? '<div class="pad" style="padding-top:0"><div class="card" style="gap:6px"><b>' + esc(t('evalCmpDraft')) + '</b><div style="white-space:pre-wrap">' + esc(EV.cmp.draft) + '</div></div></div>' : ''), true) : '') +
      (function () {
        var sec = e.report ? evalSections(e.report) : null;
        var ta = '<div class="pad" style="padding-top:8px"><textarea id="evText" style="min-height:360px;font:inherit;width:100%;padding:12px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)" placeholder="' + esc(t('evalEmpty')) + '"' + (canEdit ? '' : ' readonly') + '>' + esc(e.report || '') + '</textarea></div>';
        if (!sec) return ta;
        EV.secs = sec.secs;
        var boxes = '<div class="pad hint" style="padding-top:0">' + esc(t('evalRefevalHint')) + '</div>' + sec.secs.map(function (s, i) {
          var own = s.name === 'STANDARDS CHECK';
          return '<div class="pad" style="padding-top:0"><div class="card" style="gap:6px' + (own ? ';border-color:var(--gold)' : '') + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>' + esc(s.name) + '</b>' + (own ? '<span class="pill" style="border:1px solid var(--gold)">' + esc(t('evalStdOnly')) + '</span>' : '<button class="btn outline small no-print" data-evsec="' + i + '">' + esc(t('evalCopyBox')) + '</button>') + '</div><div style="white-space:pre-wrap">' + esc(s.text) + '</div></div></div>';
        }).join('');
        return boxes +
          (sec.part1 ? fold('evpart1', t('evalPart1Fold'), '', '<div class="pad" style="white-space:pre-wrap">' + esc(sec.part1) + '</div>', false) : '') +
          fold('evedit', t('evalEditFold'), '', ta, false);
      })() +
      (canEdit ? '<div class="pad no-print" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:0"><div><label class="hint" for="evScore">' + esc(t('evalScore')) + '</label><input id="evScore" type="number" step="0.1" min="1" max="10" inputmode="decimal" value="' + esc(e.score == null ? (parseFloat((S_.fields || {})[(S_.slot || 'ref') + '-score-hidden']) || '') : e.score) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div><div><label class="hint" for="evLevel">' + esc(t('evalLevel')) + '</label><select id="evLevel" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' + ['adult', 'youth', 'other'].map(function (l) { return '<option value="' + l + '"' + ((e.level || 'other') === l ? ' selected' : '') + '>' + esc(t('upLevel.' + l)) + '</option>'; }).join('') + '</select></div></div>' : (e.score != null ? '<div class="pad hint">' + esc(t('evalScore')) + ': ' + esc(e.score) + ', ' + esc(t('upLevel.' + (e.level || 'other'))) + '</div>' : '')) +
      '<div class="pad no-print" style="display:flex;flex-wrap:wrap;gap:8px;padding-top:0">' + (canEdit ? '<button class="btn primary small" id="evSave">' + esc(t('save')) + '</button>' : '') +
      (canSubmit ? '<button class="btn outline small" id="evSubmit">' + esc(t('evalSubmit')) + '</button>' : '') +
      (isRev && rs === 'submitted' ? '<button class="btn primary small" id="evApprove">' + esc(t('evalApprove')) + '</button><button class="btn outline small" id="evReturn">' + esc(t('evalReturn')) + '</button>' : '') +
      (isRev && rs === 'approved' ? '<button class="btn outline small" id="evRecall">' + esc(t('evalRecall')) + '</button>' : '') +
      '</div><div class="msg" id="evMsg" hidden></div>' +
      (e.report_at ? '<div class="pad hint">' + esc(t('evalDraftedAt')) + ' ' + esc(dayLong(e.report_at.slice(0, 10))) + (EV.lastModel ? ', ' + esc(EV.lastModel) : '') + '</div>' : '');
    var tp = $('evTemplate'); if (tp) tp.onclick = function () {
      var ta0 = $('evText'); if (!ta0 || ta0.value.trim()) return;
      ta0.value = t('evalTplSummary') + '\n\n\n===\nPOSITIVE AREAS:\n\n\nAREAS FOR DEVELOPMENT:\n\n\nBRIEF DESCRIPTIONS:\n\n\nNEXT STEPS:\n\n\nCAPACITY:\n';
      ta0.focus(); ta0.setSelectionRange(0, 0);
    };
    var cmpB = $('evCompare'); if (cmpB) cmpB.onclick = async function () {
      // Two short calls: the Writer's own draft, then its feedback on what
      // the coach wrote. Neither touches the coach's report.
      cmpB.disabled = true; busy(true);
      var call = async function (part) {
        var r = await sb.functions.invoke('eval-write', { body: { evalId: e.id, compare: true, part: part } });
        var j = r.data;
        if (r.error && !j) { try { j = await r.error.context.json(); } catch (e2) {} }
        if (r.error || !j || j.status !== 'ok') throw new Error((j && j.message) || (r.error && r.error.message) || 'error');
        return j;
      };
      try {
        cmpB.textContent = t('evalComparing1');
        var d1 = await call('draft');
        cmpB.textContent = t('evalComparing2');
        var d2 = await call('feedback');
        EV.cmp = { draft: d1.draft, feedback: d2.feedback, model: d2.model || d1.model || '', built_at: new Date().toISOString() };
        busy(false); try { FOLD.evcompare = true; } catch (eF) {} renderEval(id);
      } catch (err) { busy(false); cmpB.disabled = false; cmpB.textContent = t('evalCompare'); say('evMsg', err.message || String(err), 'bad'); }
    };
    var cc = $('evCmpCopy'); if (cc) cc.onclick = async function () { try { await navigator.clipboard.writeText(EV.cmp.feedback || ''); var w0 = cc.textContent; cc.textContent = t('evalCopied'); setTimeout(function () { cc.textContent = w0; }, 1500); } catch (err) { window.prompt(t('evalCopyBox'), EV.cmp.feedback || ''); } };
    var dr = $('evDraft'); if (dr) dr.onclick = async function () {
      if (e.report && !window.confirm(t('evalRedraftConfirm'))) return;
      dr.disabled = true; dr.textContent = t('evalDrafting'); busy(true);
      // The Writer lives in the eval-write Edge Function now (dual-write
      // retirement, first slice); the GCC no longer drafts reports.
      try {
        var r = await sb.functions.invoke('eval-write', { body: { evalId: e.id } });
        var j = r.data;
        // A failed function hides its reason in the response body; read it
        // so the screen says what actually went wrong, never just non-2xx.
        if (r.error && !j) { try { j = await r.error.context.json(); } catch (e2) {} }
        if (r.error || !j || j.status !== 'ok') throw new Error((j && j.message) || (r.error && r.error.message) || 'error');
        e.report = j.report; e.report_at = j.reportAt; EV.lastModel = j.model || ''; busy(false); renderEval(id);
      }
      catch (err) { busy(false); dr.disabled = false; dr.textContent = t('evalDraft'); say('evMsg', err.message || String(err), 'bad'); }
    };
    async function evUpdate(patch, okMsg) { var u = await sb.from('evaluations').update(patch).eq('id', e.id); if (u.error) { say('evMsg', u.error.message, 'bad'); return false; } Object.keys(patch).forEach(function (k) { e[k] = patch[k]; }); if (okMsg) say('evMsg', okMsg, 'good'); return true; }
    function evExtra() { var sc = $('evScore'), lv = $('evLevel'); var o = {}; if (sc) o.score = sc.value === '' ? null : Number(sc.value); if (lv) o.level = lv.value; return o; }
    var sv = $('evSave'); if (sv) sv.onclick = function () { var patch = evExtra(); patch.report = $('evText').value; patch.report_at = new Date().toISOString(); evUpdate(patch, t('evalSaved')); };
    var sub = $('evSubmit'); if (sub) sub.onclick = async function () { var txt = $('evText').value; if (!txt.trim()) { say('evMsg', t('evalEmpty'), 'bad'); return; } if (!window.confirm(t('evalSubmitConfirm'))) return; if (await evUpdate({ report: txt, report_at: new Date().toISOString(), report_status: 'submitted', review_note: null })) renderEval(id); };
    var ap = $('evApprove'); if (ap) ap.onclick = async function () { if (await evUpdate(Object.assign(evExtra(), { report: $('evText').value, report_status: 'approved', reviewed_by: S.me.person_id, reviewed_at: new Date().toISOString(), review_note: null }))) renderEval(id); };
    var rt = $('evReturn'); if (rt) rt.onclick = async function () { var note = window.prompt(t('evalReturnPrompt'), ''); if (note === null) return; if (await evUpdate({ report_status: 'returned', reviewed_by: S.me.person_id, reviewed_at: new Date().toISOString(), review_note: note.trim() || null })) renderEval(id); };
    var rc = $('evRecall'); if (rc) rc.onclick = async function () { var note = window.prompt(t('evalRecallPrompt'), ''); if (note === null) return; if (!note.trim()) { say('evMsg', t('evalRecallNeedsReason'), 'bad'); return; } if (await evUpdate({ report_status: 'returned', reviewed_by: S.me.person_id, reviewed_at: new Date().toISOString(), review_note: note })) renderEval(id); };
    var cp = $('evCopy'); if (cp) cp.onclick = async function () { try { await navigator.clipboard.writeText($('evText').value); say('evMsg', t('evalCopied'), 'good'); } catch (err) { $('evText').select(); } };
    body.querySelectorAll('[data-evsec]').forEach(function (b) { b.onclick = async function () {
      var s = (EV.secs || [])[parseInt(b.getAttribute('data-evsec'), 10)]; if (!s) return;
      try { await navigator.clipboard.writeText(s.text); } catch (err) { window.prompt(t('evalCopyBox'), s.text); return; }
      var was = b.textContent; b.textContent = t('evalCopied'); setTimeout(function () { b.textContent = was; }, 1500);
    }; });
    var pr = $('evPrint'); if (pr) pr.onclick = function () { window.print(); };
  }
  // Progress toward an upgrade or maintenance: one line, with the count that matters.
  function progressHtml(p, pid) {
    if (!p) return '';
    var up = Number(p.upgrade_done || 0), mt = Number(p.maintenance_done || 0);
    if (!up && !mt && !(p.items || []).length) return '';
    var line = up ? t('evalProgressUp').replace('{n}', up).replace('{need}', p.upgrade_need).replace('{y}', p.year) : t('evalProgressMaint').replace('{n}', mt).replace('{need}', p.maintenance_need).replace('{y}', p.year);
    var done = up ? up >= Number(p.upgrade_need) : mt >= Number(p.maintenance_need);
    return '<a class="card" href="#upgrade' + (pid ? '/' + pid : '') + '" style="gap:6px;text-decoration:none;color:inherit;border-color:' + (done ? 'var(--green)' : 'var(--gold)') + '"><b>' + esc(line) + '</b><div class="bar"><i style="width:' + Math.min(100, Math.round(100 * (up || mt) / (up ? Number(p.upgrade_need) : Number(p.maintenance_need)))) + '%"></i></div>' + (p.items || []).map(function (it) { return '<div class="hint">' + esc(dayLong(it.date)) + ', ' + esc(it.coach || '') + (it.competition ? ', ' + esc(it.competition) : '') + '</div>'; }).join('') + '<div class="hint" style="font-weight:700">' + esc(t('upOpen')) + ' &rsaquo;</div></a>';
  }

  // ── CEUs: continuing education, a staff-entered ledger (087) ──
  // No source system tracks these, so staff record them the way they record
  // upgrade-log games. The referee reads their own on the upgrade screen;
  // staff read and write everyone's from the referee card. RLS holds the
  // gates; the page only decides what to draw.
  // A loading screen that looks like the screen it becomes, not a sentence.
  function skelCard() { return '<div class="card" aria-busy="true"><div class="skel" style="width:45%;height:22px"></div><div class="skel" style="width:90%;height:12px"></div><div class="skel" style="width:65%;height:12px"></div></div>'; }
  function ceuCanWrite() { return iCan('review') || iCan('people') || iCan('command_center'); }
  async function ceuFetch(personId) {
    if (!personId) return [];
    try {
      var r = await sb.from('ceu').select('id,date,title,category,units,notes,recorded_by').eq('org_id', S.me.org_id).eq('person_id', personId).order('date', { ascending: false }).limit(200);
      return r.data || [];
    } catch (e) { return []; }
  }
  function ceuBlock(rows, open) {
    rows = rows || [];
    var canW = ceuCanWrite();
    if (!rows.length && !canW) return '';
    var yr = String(new Date().getFullYear());
    var tot = 0; rows.forEach(function (r) { if (String(r.date).slice(0, 4) === yr) tot += Number(r.units) || 0; });
    tot = Math.round(tot * 100) / 100;
    var one = function (r) {
      var ck = 'ceuCat.' + (r.category || 'other');
      var cat = t(ck); if (cat === ck) cat = r.category || '';
      return '<div class="rowline"><div><b>' + esc(dayLong(r.date)) + '</b>, ' + esc(r.title || '') + ', ' + esc(cat) +
        (r.notes ? '<div class="hint">' + esc(r.notes) + '</div>' : '') +
        (r.recorded_by ? '<div class="hint">' + esc(r.recorded_by) + '</div>' : '') + '</div>' +
        '<span class="pill ok" style="white-space:nowrap;flex-shrink:0">' + esc(String(Number(r.units))) + '</span>' +
        (canW ? '<button class="linkbtn" style="color:var(--badtext)" data-ceu-del="' + r.id + '">' + esc(t('remove')) + '</button>' : '') + '</div>';
    };
    var inp = 'style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"';
    var cats = ['clinic', 'classroom', 'video', 'field', 'fitness', 'other'];
    var addForm = !canW ? '' : (open ? '<div class="card" style="gap:8px">' +
        '<input id="ceuDateIn" type="date" ' + inp + ' value="' + todayStr() + '">' +
        '<input id="ceuTitleIn" placeholder="' + esc(t('ceuTitlePh')) + '" ' + inp + '>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<select id="ceuCatIn" ' + inp + '>' + cats.map(function (k) { return '<option value="' + k + '">' + esc(t('ceuCat.' + k)) + '</option>'; }).join('') + '</select>' +
          '<input id="ceuUnitsIn" type="number" min="0.5" max="40" step="0.5" placeholder="' + esc(t('ceuUnitsPh')) + '" ' + inp + '></div>' +
        '<input id="ceuNotesIn" placeholder="' + esc(t('ceuNotesPh')) + '" ' + inp + '>' +
        '<div class="actions" style="padding:0"><button class="btn primary" id="ceuSave">' + esc(t('ceuSaveBtn')) + '</button><button class="btn outline" id="ceuCancel">' + esc(t('neverMind')) + '</button></div><div class="msg bad" id="ceuMsg" hidden></div></div>'
      : '<div class="pad" style="padding-top:0"><button class="btn outline" id="ceuAddBtn" style="width:100%">' + esc(t('ceuAdd')) + '</button></div>');
    return '<div class="disp h2">' + esc(t('ceuTitle')) + (rows.length ? ' · ' + esc(String(tot)) + ' ' + esc(t('ceuThisYear')) : '') + '</div>' +
      (rows.length
        ? '<div class="pad" style="padding-top:0">' + rows.slice(0, 6).map(one).join('') + '</div>' +
          (rows.length > 6 ? fold('ceu-older', t('olderNotes'), rows.length - 6, '<div class="pad" style="padding-top:0">' + rows.slice(6).map(one).join('') + '</div>', false) : '')
        : '<div class="card"><div class="hint">' + esc(t('ceuNone')) + '</div></div>') +
      addForm;
  }
  async function loadCeuRecent() {
    // The last few recorded sessions, grouped by day and title, so whoever
    // is about to record one can see it is not already in.
    try {
      var r = await sb.from('ceu').select('date,title,units,created_at').order('created_at', { ascending: false }).limit(400);
      var rows = r.data || [], by = {}, order = [];
      rows.forEach(function (x) {
        var k = x.date + '|' + (x.title || '');
        if (!by[k]) { by[k] = { date: x.date, title: x.title || '', units: Number(x.units), n: 0 }; order.push(k); }
        by[k].n++;
      });
      CC.ceuRecent = order.slice(0, 12).map(function (k) { return by[k]; });
    } catch (e) { CC.ceuRecent = []; }
  }
  function wireCeu(container, personId, st, rerender) {
    var ab = container.querySelector('#ceuAddBtn'); if (ab) ab.onclick = function () { st.ceuAdd = true; rerender(); };
    var cb = container.querySelector('#ceuCancel'); if (cb) cb.onclick = function () { st.ceuAdd = false; rerender(); };
    var sv = container.querySelector('#ceuSave'); if (sv) sv.onclick = async function () {
      var ttl = container.querySelector('#ceuTitleIn').value.trim();
      var un = parseFloat(container.querySelector('#ceuUnitsIn').value);
      if (!ttl || !(un > 0)) { say('ceuMsg', t('ceuNeed'), 'bad'); return; }
      sv.disabled = true;
      var ins = await sb.from('ceu').insert({ org_id: S.me.org_id, person_id: personId, date: container.querySelector('#ceuDateIn').value || todayStr(), title: ttl, category: container.querySelector('#ceuCatIn').value, units: un, notes: container.querySelector('#ceuNotesIn').value.trim() || null, recorded_by: S.me.first_name + ' ' + S.me.last_name });
      if (ins.error) { sv.disabled = false; say('ceuMsg', ins.error.message, 'bad'); return; }
      st.ceuAdd = false; rerender();
    };
    container.querySelectorAll('[data-ceu-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!window.confirm(t('ceuRemoveConfirm'))) return;
        await sb.from('ceu').delete().eq('id', b.getAttribute('data-ceu-del'));
        rerender();
      };
    });
  }
  // ── The upgrade tracker: every Regional requirement, with the game log the sync cannot see ──
  // ── Export the official game count log, pre-filled (2 Nov) ──
  // The tracker already knows every synced and logged game, so nobody
  // hand-types the upgrade spreadsheet. Columns match the program's
  // official workbook; the Assignor column carries the assigning group
  // and Notes says where each row came from. The xlsx writer loads only
  // when the button is tapped.
  var ASG_GROUPS = { 20901: 'CSA', 21036: 'MLS NEXT', 23484: 'Elite', 23652: 'EAL', 25138: 'WPSL', 90000: 'Hub' };
  function loadXlsxLib() {
    return new Promise(function (res, rej) {
      if (window.XLSX) return res();
      var sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
      sc.onload = res; sc.onerror = function () { rej(new Error('xlsx')); };
      document.head.appendChild(sc);
    });
  }
  async function exportGameLog(d) {
    await loadXlsxLib();
    var keys = S.me.nameKeys || [];
    var r = await fetchAll(function () { return sb.from('games').select('date,kickoff,venue,field,competition,age_group,home,away,cr,ar1,ar2,fourth,site_id,status').lte('date', todayStr()).not('status', 'in', '(C,X,canceled_no_pay)').or(mineOr()).order('date'); });
    var HEAD = ['Date', 'Kick-off time', 'Location / field', 'League', 'Age group', 'Position', 'Home team', 'Away team', 'Referee', 'Assistant Referee 1', 'Assistant Referee 2', 'Fourth official', 'Assignor', 'Notes'];
    var refRows = [], arRows = [];
    (r.data || []).forEach(function (g) {
      var slot = null;
      if (keys.indexOf(key(g.cr)) >= 0) slot = 'Referee';
      else if (keys.indexOf(key(g.ar1)) >= 0) slot = 'AR1';
      else if (keys.indexOf(key(g.ar2)) >= 0) slot = 'AR2';
      else if (keys.indexOf(key(g.fourth)) >= 0) slot = '4th official';
      if (!slot) return;
      var row = [g.date, g.kickoff ? clock(g.kickoff) : '', [g.venue, g.field].filter(Boolean).join(', '), g.competition || '', g.age_group || '', slot, g.home || '', g.away || '', g.cr || 'None', g.ar1 || 'None', g.ar2 || 'None', g.fourth || 'None', ASG_GROUPS[g.site_id] || '', 'Hub synced'];
      (slot === 'Referee' ? refRows : arRows).push(row);
    });
    ((d && d.log) || []).forEach(function (g) {
      var row = [g.date, '', g.venue || '', g.league || '', g.level === 'adult' ? 'Adult' : g.level === 'youth' ? 'U18/U19' : '', g.role === 'cr' ? 'Referee' : 'AR', g.home || '', g.away || '', '', '', '', '', '', (g.crew ? 'Crew: ' + g.crew + '. ' : '') + (g.verified ? 'Hub log, verified' : 'Hub log')];
      (g.role === 'cr' ? refRows : arRows).push(row);
    });
    var name = S.me.first_name + ' ' + S.me.last_name;
    var wb = XLSX.utils.book_new();
    var sum = XLSX.utils.aoa_to_sheet([
      ['Regional Referee Upgrade: Game Count Log'],
      ['Candidate name', name],
      ['Exported from the Colorado Referees Hub', todayStr()],
      ['Rows as referee (center)', refRows.length],
      ['Rows as assistant referee', arRows.length],
      ['The program verifies which games are adult amateur and sanctioned. Minimums: 25 centers, 15 assistant games.']
    ]);
    XLSX.utils.book_append_sheet(wb, sum, 'Summary');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([HEAD].concat(refRows)), 'Referee Games');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([HEAD].concat(arRows)), 'AR Games');
    XLSX.writeFile(wb, 'Game-Count-Log-' + name.replace(/[^A-Za-z0-9]+/g, '-') + '.xlsx');
    return { refs: refRows.length, ars: arRows.length };
  }
  var UP = { pid: null, data: null, add: false, role: '', ceuAdd: false };
  function renderUpgradeFromData(pid) { renderUpgrade(pid); }
  async function renderUpgrade(pid) {
    UP.pid = pid || null;
    var body = $('upgradeBody'); body.innerHTML = skelCard() + skelCard();
    $('upBack').href = pid ? (REF.from || '#center') : '#day';
    busy(true);
    var rr2 = await Promise.all([
      sb.rpc('upgrade_tracker', { p_person: pid, p_season: null }),
      ceuFetch(pid || (S.me && S.me.person_id))
    ]);
    busy(false);
    var r = rr2[0], ceuRows = rr2[1];
    var d = r.data; UP.data = d;
    if (!d) { body.innerHTML = '<div class="card"><div class="hint">' + esc(t('upNoData')) + '</div></div>'; return; }
    var mine = !pid || pid === S.me.person_id, canEdit = mine || iCan('review');
    var ok = function (b) { return '<span class="pill' + (b ? ' ok' : '') + '" style="white-space:nowrap;flex-shrink:0">' + esc(b ? t('upDone') : t('upNot')) + '</span>'; };
    var row = function (label, state, detail) { return '<div class="rowline"><div><b>' + esc(label) + '</b>' + (detail ? '<div class="hint">' + detail + '</div>' : '') + '</div>' + ok(state) + '</div>'; };
    // Regional or National track (163, 166). Only adult amateur and
    // professional games count either way; the National count also
    // requires the full crew, the diagonal system of control, so it uses
    // its own synced and logged numbers when the database sends them.
    var nat = UP.track === 'national' && d.national_centers_need;
    var dscKnown = nat && ('national_centers_synced' in d);
    var centers = dscKnown ? Number(d.national_centers_synced) + Number(d.national_centers_logged)
                           : Number(d.centers_synced) + Number(d.centers_logged);
    var ars = dscKnown ? Number(d.national_ars_synced) + Number(d.national_ars_logged)
                       : Number(d.ars_synced) + Number(d.ars_logged);
    var needC = nat ? Number(d.national_centers_need) : Number(d.centers_need);
    var needA = nat ? Number(d.national_ars_need) : Number(d.ars_need);
    var trackChips = d.national_centers_need ? '<div class="chips" style="padding:0 20px 4px">' + [['regional', t('upTrackRegional')], ['national', t('upTrackNational')]].map(function (x) { return '<button class="chip-btn small' + ((UP.track || 'regional') === x[0] ? ' on' : '') + '" data-uptrack="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' + (nat ? '<div class="pad hint" style="padding-top:0">' + esc(t('upNatHint')) + '</div>' : '') : '';
    var evs = d.evals || [], upEvs = evs.filter(function (e) { return (e.purpose || '').indexOf('upgrade') === 0; });
    var coachesOk = Number(d.eval_coaches) >= 3, avgOk = d.eval_avg != null && Number(d.eval_avg) >= 8, mixOk = Number(d.eval_adult) >= 2 && Number(d.eval_youth) >= 1;
    var nextOk = d.last_fail ? shiftDate(d.last_fail, 30) : null, waitOn = nextOk && nextOk > todayStr();
    var evalDetail = esc(t('upEvalDetail').replace('{c}', d.eval_coaches).replace('{a}', d.eval_adult).replace('{y}', d.eval_youth).replace('{avg}', d.eval_avg == null ? '–' : d.eval_avg)) + (waitOn ? '<br><span style="color:var(--badtext);font-weight:700">' + esc(t('upWait').replace('{d}', dayLong(nextOk))) + '</span>' : '');
    var evList = evs.length ? '<div class="list">' + evs.map(function (e) { return '<a class="item" href="' + (iCan('review') || (!mine && iCan('evaluations') && key(e.coach) === key(S.me.first_name + ' ' + S.me.last_name)) ? '#eval/' + e.id : '#upgrade') + '"><div><b>' + esc(dayLong(e.date)) + '</b> ' + (e.score != null ? '<span class="pill' + (Number(e.score) >= 8 ? ' ok' : ' bad') + '">' + esc(e.score) + '</span>' : '<span class="pill">' + esc(t('upNoScore')) + '</span>') + '<br><span class="hint">' + esc(e.coach || '') + ', ' + esc(t('upLevel.' + (e.level || 'other'))) + (e.competition ? ', ' + esc(e.competition) : '') + ', ' + esc(t('evalPurpose.' + e.purpose) || e.purpose) + '</span></div></a>'; }).join('') + '</div>' : '<div class="pad hint">' + esc(t('upNoEvals')) + '</div>';
    var logAll = d.log || [];
    var logShown = UP.role ? logAll.filter(function (g) { return g.role === UP.role; }) : logAll;
    var roleChips = '<div class="chips" style="padding:4px 0">' + [['', t('upRoleAll')], ['cr', t('upRoleCr')], ['ar', t('upRoleAr')]].map(function (x) { return '<button class="chip-btn small' + (UP.role === x[0] ? ' on' : '') + '" data-uprole="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' + (UP.role ? '<div class="hint">' + esc(t('upFiltered').replace('{n}', logShown.length).replace('{all}', logAll.length)) + '</div>' : '');
    var logRows = logShown.map(function (g) { return '<div class="rowline"><div><b>' + esc(dayLong(g.date)) + '</b>, ' + esc(g.role === 'ar' ? t('upRoleAr') : t('upRoleCr')) + ', ' + esc(t('upLevel.' + g.level)) + (g.verified ? ' <span class="pill ok">' + esc(t('upVerified')) + '</span>' : '') + '<div class="hint">' + esc([g.league, g.home && g.away ? g.home + ' v ' + g.away : '', g.venue, g.crew].filter(Boolean).join('. ')) + '</div></div>' + (iCan('review') && !g.verified ? '<button class="linkbtn" data-up-verify="' + g.id + '">' + esc(t('upVerify')) + '</button>' : '') + (canEdit && !g.verified ? '<button class="linkbtn" style="color:var(--badtext)" data-up-del="' + g.id + '">' + esc(t('remove')) + '</button>' : '') + '</div>'; }).join('');
    var LEAGUES = ['Colorado Premier League', 'Mountain Premier League', 'Boulder Soccer League', 'Arsenal Colorado adult', 'Colorado Adult Soccer League', 'USL-2', 'USL W', 'WPSL', 'League of Clubs', 'USCCS'];
    var inp = 'style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"';
    var addForm = !canEdit ? '' : (UP.add ? '<div class="card" style="gap:8px">' +
        '<label class="hint" for="upDate">' + esc(t('upDate')) + '</label><input id="upDate" type="date" ' + inp + ' value="' + todayStr() + '">' +
        '<label class="hint" for="upLeague">' + esc(t('upLeague')) + '</label><input id="upLeague" list="upLeagues" autocomplete="off" ' + inp + '><datalist id="upLeagues">' + LEAGUES.map(function (l) { return '<option value="' + esc(l) + '">'; }).join('') + '</datalist>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label class="hint" for="upRole">' + esc(t('upRole')) + '</label><select id="upRole" ' + inp + '><option value="cr">' + esc(t('upRoleCr')) + '</option><option value="ar">' + esc(t('upRoleAr')) + '</option></select></div>' +
        '<div><label class="hint" for="upLevelSel">' + esc(t('upLevelLabel')) + '</label><select id="upLevelSel" ' + inp + '><option value="adult">' + esc(t('upLevel.adult')) + '</option><option value="youth">' + esc(t('upLevel.youth')) + '</option><option value="other">' + esc(t('upLevel.other')) + '</option></select></div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><input id="upHome" placeholder="' + esc(t('upHome')) + '" ' + inp + '><input id="upAway" placeholder="' + esc(t('upAway')) + '" ' + inp + '></div>' +
        '<input id="upVenue" placeholder="' + esc(t('upVenue')) + '" ' + inp + '><input id="upCrew" placeholder="' + esc(t('upCrew')) + '" ' + inp + '>' +
        '<div class="actions" style="padding:0"><button class="btn primary" id="upSave">' + esc(t('upAddSave')) + '</button><button class="btn outline" id="upCancel">' + esc(t('neverMind')) + '</button></div><div class="msg bad" id="upMsg" hidden></div></div>'
      : '<div class="pad"><button class="btn outline" id="upAddBtn" style="width:100%">' + esc(t('upAdd')) + '</button></div>');
    body.innerHTML =
      '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(t('upTrackerTitle')) + '</div><div class="disp" style="font-size:36px">' + esc(d.name || '') + '</div><div class="hint">' + esc(t('upSeason').replace('{y}', d.season)) + '</div></div>' +
      '<div class="pad hint" style="padding-top:8px">' + esc(t('upLead')) + ' <a href="' + (C.library || 'library.html') + '#career-upgrade" style="font-weight:700">' + esc(t('upGuide')) + '</a></div>' +
      '<div class="disp h2">' + esc(t('upChecklist')) + '</div>' + trackChips + '<div class="pad">' +
        row(t('upAge'), d.age_ok) +
        row(t('upLicensed'), Number(d.licensed_prior_years) >= 2, esc(t('upLicensedDetail').replace('{n}', d.licensed_prior_years))) +
        row(t('upClearances'), d.clearances_ok, esc(t('upClearancesDetail'))) +
        row(t('upCenters'), centers >= needC, esc(t('upGamesDetail').replace('{n}', centers).replace('{need}', needC).replace('{s}', dscKnown ? d.national_centers_synced : d.centers_synced).replace('{l}', dscKnown ? d.national_centers_logged : d.centers_logged))) +
        row(t('upArs'), ars >= needA, esc(t('upGamesDetail').replace('{n}', ars).replace('{need}', needA).replace('{s}', dscKnown ? d.national_ars_synced : d.ars_synced).replace('{l}', dscKnown ? d.national_ars_logged : d.ars_logged))) +
        row(t('upFitness'), !!d.fitness, d.fitness ? esc(dayLong(d.fitness.date) + (d.fitness.standard ? ', ' + d.fitness.standard : '')) : esc(t('upFitnessDetail'))) +
        row(t('upEvals'), coachesOk && avgOk && mixOk && !waitOn, evalDetail) +
      '</div>' +
      (Number(d.maint_coaches) ? '<div class="pad hint">' + esc(t('upMaint').replace('{c}', d.maint_coaches).replace('{avg}', d.maint_avg == null ? '–' : d.maint_avg)) + '</div>' : '') +
      '<div class="disp h2">' + esc(t('upEvalsTitle')) + '</div>' + evList +
      '<div class="disp h2">' + esc(t('upLogTitle')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('upLogHint')) + '</div>' + (mine ? '<div class="pad no-print" style="padding-top:8px"><button class="btn outline small" id="upExport">' + esc(t('upExport')) + '</button><div class="msg" id="upExpMsg" hidden></div></div>' : '') + addForm + (logAll.length ? '<div class="pad">' + roleChips + logRows + '</div>' : '') +
      ceuBlock(ceuRows, UP.ceuAdd);
    wireCeu(body, pid || (S.me && S.me.person_id), UP, function () { renderUpgrade(pid); });
    body.querySelectorAll('[data-uprole]').forEach(function (c) { c.onclick = function () { UP.role = c.getAttribute('data-uprole'); renderUpgradeFromData(pid); }; });
    body.querySelectorAll('[data-uptrack]').forEach(function (c) { c.onclick = function () { UP.track = c.getAttribute('data-uptrack'); renderUpgradeFromData(pid); }; });
    var ex = $('upExport'); if (ex) ex.onclick = async function () {
      ex.disabled = true; busy(true);
      try { var n = await exportGameLog(d); busy(false); ex.disabled = false; say('upExpMsg', t('upExportDone').replace('{r}', n.refs).replace('{a}', n.ars), 'ok'); }
      catch (e) { busy(false); ex.disabled = false; say('upExpMsg', t('upExportFail'), 'bad'); }
    };
    var ab = $('upAddBtn'); if (ab) ab.onclick = function () { UP.add = true; renderUpgrade(pid); };
    var cb = $('upCancel'); if (cb) cb.onclick = function () { UP.add = false; renderUpgrade(pid); };
    var sv = $('upSave'); if (sv) sv.onclick = async function () {
      var rowIn = { org_id: S.me.org_id, person_id: pid || S.me.person_id, date: $('upDate').value, league: $('upLeague').value.trim() || null, role: $('upRole').value, level: $('upLevelSel').value, home: $('upHome').value.trim() || null, away: $('upAway').value.trim() || null, venue: $('upVenue').value.trim() || null, crew: $('upCrew').value.trim() || null };
      if (!rowIn.date) { say('upMsg', t('upNeedDate'), 'bad'); return; }
      sv.disabled = true; var ins = await sb.from('upgrade_log').insert(rowIn); if (ins.error) { sv.disabled = false; say('upMsg', ins.error.message, 'bad'); return; }
      UP.add = false; renderUpgrade(pid);
    };
    body.querySelectorAll('[data-up-verify]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('upgrade_log').update({ verified_by: S.me.first_name + ' ' + S.me.last_name, verified_at: new Date().toISOString() }).eq('id', parseInt(b.getAttribute('data-up-verify'), 10)); renderUpgrade(pid); }; });
    body.querySelectorAll('[data-up-del]').forEach(function (b) { b.onclick = async function () { if (!window.confirm(t('upRemoveConfirm'))) return; await sb.from('upgrade_log').delete().eq('id', b.getAttribute('data-up-del')); renderUpgrade(pid); }; });
  }
  // ── Venues: one table for coordinates (State map) and layouts (venue maps) ──
  var VEN = { rows: null };
  async function loadVenues_() {
    if (VEN.rows) return VEN.rows;
    var r = await sb.from('venues').select('id,name,slug,lat,lon,address,layout').order('name');
    VEN.rows = r.data || [];
    return VEN.rows;
  }
  // ── Venue map: the field layout with today's games on it ──────────
  // Staff see every field's state (the same rules as Needs attention); a
  // referee sees their own field lit and their kickoff. Layouts live in
  // fieldmaps.json; a venue without one gets a plain link to directions.
  var MAPS = { all: null, fm: null, venue: '', field: '', q: '', slug: '' };
  // Venue layouts, loaded once and shared by the full map, the board
  // thumbnails and the day screen.
  async function ensureMaps() {
    if (MAPS.all) return;
    MAPS.all = {};
    try { (await loadVenues_()).forEach(function (v) { if (v.layout) MAPS.all[v.slug] = v.layout; }); } catch (e) {}
    if (!Object.keys(MAPS.all).length) { try { MAPS.all = await fetch('fieldmaps.json?v=' + VERSION).then(function (r) { return r.json(); }); } catch (e) { MAPS.all = {}; } }
  }
  // A postage-stamp venue map: every field as a block, the one that
  // needs a person lit, Referee HQ as the gold dot. Where to walk,
  // without opening the map.
  function miniMapHtml(venue, field) {
    var hit = mapLayoutFor(venue); if (!hit || !window.FieldMap) return '';
    var L = hit.layout, vb = (L.viewBox || [0, 0, 1200, 800]).join(' ');
    var want = field ? FieldMap.fieldKey(field) : '';
    var found = false;
    var cells = (L.fields || []).map(function (f) {
      var isIt = want && FieldMap.fieldKey(f.id) === want; if (isIt) found = true;
      return '<rect x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" rx="8" class="' + (isIt ? 'mm-hot' : 'mm-field') + '"></rect>';
    }).join('');
    if (!cells || !found) return '';
    var hq = (L.hq || []).map(function (h) {
      if (h.x == null) return '';
      return '<circle cx="' + (h.x + (h.w || 40) / 2) + '" cy="' + (h.y + (h.h || 40) / 2) + '" r="16" class="mm-hq"></circle>';
    }).join('');
    return '<svg class="minimap" viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + cells + hq + '</svg>';
  }
  function mapLayoutFor(venue) {
    if (!MAPS.all) return null;
    var slug = FieldMap.slug(venue); if (MAPS.all[slug]) return { slug: slug, layout: MAPS.all[slug] };
    var hit = Object.keys(MAPS.all).filter(function (k) { return slug.indexOf(k) >= 0 || k.indexOf(slug) >= 0 || FieldMap.slug(MAPS.all[k].name) === slug; })[0];
    return hit ? { slug: hit, layout: MAPS.all[hit] } : null;
  }
  function mapGames(venue) {
    var staff = iCan('command_center') || iCan('scheduling');
    var list = staff && OPS.games ? OPS.games : S.games || [];
    return list.filter(function (g) { return key(g.venue) === key(venue) && !isHQ(g) && !isCoachSlot(g); });
  }
  // One state per field from its next game, in the order the board would rank them.
  function mapStatus(fm, games) {
    var staff = (iCan('command_center') || iCan('scheduling')) && OPS.games, ins = staff ? inSet() : {}, now = Date.now(), by = {};
    games.forEach(function (g) { var id = fm.match(g.field); if (!id) return; (by[id] = by[id] || []).push(g); });
    var out = {};
    Object.keys(by).forEach(function (id) {
      var gs = by[id].sort(function (a, b) { return new Date(a.kickoff) - new Date(b.kickoff); });
      var next = gs.filter(function (g) { return gameState(g) !== 'done'; })[0];
      if (!next) { out[id] = { state: 'done' }; return; }
      var st = gameState(next), mins = Math.round((new Date(next.kickoff).getTime() - now) / 60000), state = st === 'live' ? 'live' : 'ok';
      var chip = st === 'live' ? t('mapLive') : (mins <= 90 ? t('mapIn').replace('{n}', mins) : clock(next.kickoff));
      if (staff) {
        var missing = 0, open = 0, late = 0;
        ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (x) { var n = next[x]; if (!n) return; if (/^(tbd|open|none)$/i.test(n)) open++; else if (!ins[key(n)]) { if (lateFor(n, next)) late++; else missing++; } });
        if (open) state = 'open'; else if (late) state = 'late'; else if (missing && (st === 'live' || mins <= ATTN_ALERT)) state = 'alert'; else if (missing && mins <= ATTN_WARN) state = 'warn';
      }
      out[id] = { state: state, chip: chip };
    });
    return out;
  }
  async function renderMap(venue, field) {
    MAPS.venue = venue; MAPS.field = field || '';
    var body = $('mapBody'), sheet = $('mapSheet');
    $('mapTitle').textContent = venue || t('map');
    await ensureMaps();
    if ((iCan('command_center') || iCan('scheduling')) && !OPS.games) { busy(true); try { await loadOps_(); } catch (e) {} busy(false); }
    var hit = mapLayoutFor(venue);
    var dirs = '<a class="btn outline small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(venue) + '">' + esc(t('directions')) + '</a>';
    if (!hit) { body.innerHTML = '<div class="card"><div class="hint">' + esc(t('mapNone')) + '</div><div class="actions" style="padding:8px 0 0">' + dirs + '</div></div>'; sheet.innerHTML = ''; return; }
    MAPS.slug = hit.slug;
    body.innerHTML = '<div class="fm-tools"><div class="go" style="flex:1;min-width:200px"><input id="mapQ" type="search" autocomplete="off" placeholder="' + esc(t('mapFind')) + '" value="' + esc(MAPS.q) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline small" id="mapGo">' + esc(t('go')) + '</button></div><button class="chip-btn" id="mapZin" aria-label="+">+</button><button class="chip-btn" id="mapZout" aria-label="-">&minus;</button>' + dirs + '</div>' +
      '<div id="mapCanvas"></div>' +
      '<div class="fm-tools"><div class="legend"><span><i style="border-color:var(--gold)"></i>' + esc(t('mapLegWarn')) + '</span><span><i style="border-color:var(--red)"></i>' + esc(t('mapLegAlert')) + '</span><span><i style="border-color:var(--red);border-style:dashed"></i>' + esc(t('mapLegOpen')) + '</span><span><i style="border-color:#fff;background:#2E7A40"></i>' + esc(t('mapLegLive')) + '</span><span><i style="border-color:#9DB89F;background:#9DB89F"></i>' + esc(t('mapLegDone')) + '</span></div></div>';
    var games = mapGames(venue);
    var fm = FieldMap.render($('mapCanvas'), hit.layout, { onSelect: function (id) { MAPS.field = id; mapSheet(fm, id, games); }, onHQ: function (h) { sheet.innerHTML = '<div class="card"><b>' + esc(h.label.replace(/\bREF HQ\b/i, 'Referee HQ').replace(/\bREFEREE HQ\b/, 'Referee HQ')) + '</b><div class="hint">' + esc(t('mapHqHint')) + '</div></div>'; } });
    MAPS.fm = fm;
    fm.setStatus(mapStatus(fm, games));
    var sel = MAPS.field ? fm.match(MAPS.field) : null;
    if (sel) { fm.select(sel); mapSheet(fm, sel, games); } else sheet.innerHTML = '<div class="pad hint">' + esc(t('mapTap')) + '</div>';
    var find = function () { MAPS.q = $('mapQ').value.trim(); var q = MAPS.q.toLowerCase(); if (!q) { fm.highlight([]); return; } var ids = fm.ids.filter(function (id) { return id.toLowerCase() === q || id.toLowerCase() === FieldMap.fieldKey(q).toLowerCase(); }); if (!ids.length) ids = fm.ids.filter(function (id) { return games.some(function (g) { return fm.match(g.field) === id && [g.home, g.away, g.cr, g.ar1, g.ar2, g.fourth, g.age_group, g.game_num].some(function (v) { return String(v || '').toLowerCase().indexOf(q) >= 0; }); }); }); fm.highlight(ids); if (ids.length === 1) { fm.select(ids[0]); mapSheet(fm, ids[0], games); } };
    $('mapGo').onclick = find; $('mapQ').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); find(); } }; $('mapQ').oninput = function () { if (!$('mapQ').value) { MAPS.q = ''; fm.highlight([]); } };
    $('mapZin').onclick = function () { fm.zoom(1.3); }; $('mapZout').onclick = function () { fm.zoom(1 / 1.3); };
  }
  function mapSheet(fm, id, games) {
    var staff = (iCan('command_center') || iCan('scheduling')) && OPS.games, ins = staff ? inSet() : {};
    var gs = games.filter(function (g) { return fm.match(g.field) === id; }).sort(function (a, b) { return new Date(a.kickoff) - new Date(b.kickoff); });
    var sizeWord = { '11v11': '11v11', '9v9': '9v9', '7v7': '7v7', '4v4': '4v4', turf: t('mapTurf'), lax: 'Lacrosse' }[fm.size(id)] || '';
    var html = '<div class="pad" style="padding-top:12px"><div class="disp" style="font-size:30px">' + esc(t('mapField').replace('{f}', id)) + '</div><div class="hint">' + esc(sizeWord) + (gs.length ? ', ' + gs.length + ' ' + esc(t('stGames')) : ', ' + esc(t('mapNoGames'))) + '</div></div>';
    html += gs.map(function (g) {
      var st = gameState(g), crew = ['cr', 'ar1', 'ar2', 'fourth'].map(function (x) { var n = g[x]; if (!n) return ''; var open = /^(tbd|open|none)$/i.test(n); return '<div style="display:flex;justify-content:space-between;gap:8px"><span>' + esc(t('role.' + x)) + ': ' + (open ? '<span class="pill">' + esc(t('attnOpen')) + '</span>' : (staff && canSeeRef() ? '<a class="refname" href="#ref/' + encodeURIComponent(n) + '">' + esc(n) + '</a>' : esc(n))) + '</span>' + (staff && !open ? '<span class="pill' + (ins[key(n)] ? ' ok' : '') + '">' + esc(ins[key(n)] ? t('checkedIn') : (lateFor(n, g) ? t('late') : t('notIn'))) + '</span>' : '') + '</div>'; }).join('');
      return '<a class="item" href="#game/' + esc(g.game_id) + '" style="display:block"><div><b>' + esc(clock(g.kickoff)) + (g.game_num ? ' · ' + esc(g.game_num) : '') + '</b> <span class="pill' + (st === 'live' ? ' ok' : '') + '">' + esc(st === 'live' ? t('mapLive') : st === 'done' ? t('finished') : t('upcoming')) + '</span><br>' + esc(g.home || '') + ' v ' + esc(g.away || '') + '<br><span class="hint">' + esc(g.age_group || '') + (g.competition ? ', ' + esc(g.competition) : '') + '</span>' + (crew ? '<div style="margin-top:6px;font-size:14px">' + crew + '</div>' : '') + '</div></a>';
    }).join('');
    $('mapSheet').innerHTML = gs.length ? '<div class="list">' + html + '</div>' : html;
  }
  // ── Your year: the wrap-up and the games leaderboard ─────────────
  // Shown from WRAP_FROM (month, day) through January of the next year. Everyone sees the
  // leaderboard; a club name filters it to games that club played, for club bonuses.
  var WRAP_FROM = [11, 15], WRAP = { me: null, board: null, club: '', year: null, open: false, pick: null };
  // The compact year-round version: three numbers, standing, and the next
  // milestone. The full wrap with the leaderboard still arrives Nov 15.
  var SEAS = { year: null, data: null, tried: false, months: null, mTried: false };
  // The season board: the ring is the C from the Colorado flag, filling
  // as the year's games count up toward the next milestone. Months come
  // from my_months (097); the board stands without them until it runs.
  async function renderSeason() {
    var el = $('seasonLine'); if (!el) return;
    var y = new Date().getFullYear();
    if (SEAS.year !== y) { SEAS.year = y; SEAS.data = null; SEAS.tried = false; SEAS.months = null; SEAS.mTried = false; }
    if (!SEAS.data && !SEAS.tried) {
      SEAS.tried = true;
      try { var r = await sb.rpc('my_season', { p_year: y }); SEAS.data = r.data || null; } catch (e) { SEAS.data = null; }
    }
    if (!SEAS.months && !SEAS.mTried) {
      SEAS.mTried = true;
      try { var r2 = await sb.rpc('my_months', { p_year: y }); SEAS.months = (r2.data && r2.data.length === 12) ? r2.data : null; } catch (e2) { SEAS.months = null; }
    }
    if (!SEAS.wall && !SEAS.wTried) {
      SEAS.wTried = true;
      try { var r3 = await sb.rpc('badge_wall'); SEAS.wall = r3.data || null; } catch (e3) { SEAS.wall = null; }
    }
    var m = SEAS.data;
    if (!m || !m.games) { el.innerHTML = ''; return; }
    var yr = await yearLoad(y);
    var stat = function (n, l) { return '<div class="stat"><b>' + esc(n == null ? '0' : String(n)) + '</b><i>' + esc(l) + '</i></div>'; };
    var games = Number(m.games), next = null;
    [10, 25, 50, 75, 100, 150, 200, 250, 300].some(function (ms) { if (ms > games) { next = ms; return true; } return false; });
    var hit = null;
    [300, 250, 200, 150, 100, 75, 50, 25, 10].some(function (ms) { if (games >= ms) { hit = ms; return true; } return false; });
    // The Colorado C: gold field, red arc opening to the right, filled
    // along its 300 degrees by this season's progress to the milestone.
    var SPAN = 289, Rr = 46, CIRC = 2 * Math.PI * Rr, frac = next ? Math.min(1, games / next) : 1;
    var ring = '<div class="ring"><svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">' +
      '<circle cx="52" cy="52" r="42" fill="var(--gold)" opacity=".14"></circle>' +
      '<circle cx="52" cy="52" r="46" fill="none" stroke="var(--line)" stroke-width="7" opacity=".45" stroke-linecap="round" stroke-dasharray="' + (CIRC * SPAN / 360).toFixed(1) + ' ' + CIRC.toFixed(1) + '" transform="rotate(28 52 52)"></circle>' +
      '<circle cx="52" cy="52" r="46" fill="none" stroke="#C8102E" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (CIRC * SPAN * frac / 360).toFixed(1) + ' ' + CIRC.toFixed(1) + '" transform="rotate(28 52 52)"></circle>' +
      '</svg><div class="mid"><div class="n">' + games + '</div><div class="l">' + esc(t('wrapGames')) + '</div></div></div>';
    var mileLine = next ? esc(t('seasonMile').replace('{d}', next - games).replace('{m}', next)) : '';
    var rankLine = m.place ? '<b>' + esc(t('seasonPlace').replace('{p}', m.place)) + '</b> ' : '';
    var spark = '';
    if (SEAS.months) {
      var mx = Math.max.apply(null, SEAS.months.concat([1]));
      var W = 320, H = 46, step = W / 11;
      var pts = SEAS.months.map(function (v, i) { return (i * step).toFixed(1) + ',' + (H - 6 - (H - 14) * v / mx).toFixed(1); });
      var peak = SEAS.months.indexOf(mx);
      var px = peak * step, py = H - 6 - (H - 14);
      var mon = function (i) { return new Date(y, i, 15).toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short' }); };
      spark = '<div class="spark"><svg viewBox="0 0 ' + W + ' ' + (H + 4) + '" aria-hidden="true">' +
        '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--gold)" stroke-width="2" stroke-linejoin="round"></polyline>' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3.4" fill="var(--gold)"></circle>' +
        '<text x="' + Math.min(W - 44, Math.max(2, px - 20)).toFixed(1) + '" y="' + Math.max(9, py - 7).toFixed(1) + '" font-size="10.5" font-weight="700" fill="var(--ink)">' + mx + ' · ' + esc(mon(peak)) + '</text>' +
        '</svg><div class="lbl"><span>' + esc(mon(0)) + '</span><span>' + esc(mon(11)) + '</span></div></div>';
    }
    var badges = (hit ? '<span class="badge"><span class="cardglyph"></span>' + esc(t('seasonBadgeGames').replace('{m}', hit)) + '</span>' : '') +
      (m.fitness_date ? '<span class="badge"><span class="cardglyph"></span>' + esc(t('seasonBadgeFit')) + '</span>' : '') +
      ((S.me && (S.me.titles || []).indexOf('RenRef') >= 0) ? '<span class="badge rrbadge"><span class="rrmark" aria-hidden="true">RR</span>' + esc(t('seasonBadgeRR')) + '</span>' : '') +
      ((S.me && (S.me.titles || []).indexOf(ACAD_LABEL) >= 0) ? '<div style="flex-basis:100%">' + sealHtml() + '</div>' : '');
    // On a game day the year waits behind one line; other days it is open.
    el.innerHTML = fold('season', t('seasonTitle').replace('{y}', y), games, '<div class="board gold" style="margin-top:10px"><div class="ringrow">' + ring +
      '<div class="ringtext">' + rankLine + (mileLine ? '<span>' + mileLine + '</span>' : '') +
      '<div class="rankbar"><i style="width:' + Math.round(frac * 100) + '%"></i></div></div></div>' + spark +
      (badges ? '<div class="badges">' + badges + '</div>' : '') + '</div>' +
      '<div class="stats" style="margin-top:10px">' + stat(m.games, t('wrapGames')) + stat(m.as_center, t('refCenter')) + stat(m.venues, t('wrapVenues')) + '</div>' +
      (yr && Number(yr.games) > 0 ? '<div class="pad" style="padding-top:10px"><a class="btn primary" href="#year/' + y + '">' + esc(t('yearOpen').replace('{y}', y)) + '</a></div>' : '') +
      medalRack(SEAS.wall), !S.games.length);
  }
  // ── The badge wall (116, grouped by 117): career, this season,
  // honors and coaching. Earned medals carry the date they were
  // earned; locked game medals show progress. Renders the flat 116
  // shape too, so paste and migration order never matters.
  function awLabel(a) { return a.code === 'custom' ? (a.label || t('aw.custom')) : t('aw.' + a.code); }
  function medalRack(w) {
    if (!w) return '';
    var icons = { first_game: '&#9917;', ten: '10', fifty: '50', century: '100', c250: '250', first_note: '&#128221;', first_eval: '&#128203;', fit: '&#127939;', sopen: '&#9654;', s10: '10', s25: '25', s50: '50', center_stage: 'CR', marathon_day: '4+', road_tripper: '&#129517;', streak: '&#128293;', comeback: '&#8634;', homegrown: '&#127793;', first_note_w: '&#128221;', notes50: '50', notes250: '250', first_eval_w: '&#128203;', evals10: '10' };
    var one = function (b) {
      var lbl = t('bg.' + b.code);
      var sub = b.earned ? (b.on ? dayShort(b.on) : '') : (b.need ? (b.n || 0) + ' / ' + b.need : t('bgLocked'));
      return '<div class="medal' + (b.earned ? ' earned' : '') + '"' + (b.earned && b.on ? ' title="' + esc(dayLong(b.on)) + '"' : '') + '><div class="disc">' + (icons[b.code] || '&#127942;') + '</div><div class="ml">' + esc(lbl) + '</div><div class="ms">' + esc(sub) + '</div></div>';
    };
    var grp = function (title, items) {
      if (!items || !items.length) return '';
      return '<div class="pad" style="padding-top:16px"><div class="slab"><span>' + esc(title) + '</span></div></div><div class="medals">' + items.map(one).join('') + '</div>';
    };
    if (w.badges) return grp(t('bgTitle'), w.badges);
    var honors = (w.honors || []).map(function (a) {
      return '<div class="medal earned honor" title="' + esc(String(a.season)) + '"><div class="disc">&#127942;</div><div class="ml">' + esc(awLabel(a)) + '</div><div class="ms">' + esc(String(a.season)) + '</div></div>';
    }).join('');
    return (honors ? '<div class="pad" style="padding-top:16px"><div class="slab"><span>' + esc(t('bgHonors')) + '</span></div></div><div class="medals">' + honors + '</div>' : '') +
      grp(t('bgTitle') + ' · ' + t('bgCareer'), w.career) +
      grp(t('bgTitle') + ' · ' + t('bgSeason') + (w.season && w.season.year ? ' ' + w.season.year : ''), w.season && w.season.badges) +
      grp(t('bgTitle') + ' · ' + t('bgCoaching'), w.coaching);
  }
  // Colorado, today: the statewide pulse. One program, one Sunday,
  // every field at once. Needs co_pulse (097); silent until it runs.
  var PULSE = { at: null, data: null };
  async function renderPulse() {
    var el = $('pulseLine'); if (!el) return;
    if (PULSE.at !== todayStr()) {
      PULSE.at = todayStr(); PULSE.data = null;
      try { var r = await sb.rpc('co_pulse', { p_date: todayStr() }); PULSE.data = r.data || null; } catch (e) { PULSE.data = null; }
    }
    var p = PULSE.data;
    // The pulse is a community stat: inspiring on a league Saturday,
    // noise on a quiet Tuesday. Below eight games statewide it stays off.
    if (!p || Number(p.games) < 8) { el.innerHTML = ''; return; }
    var cell = function (n, l) { return '<div class="cell"><div class="n">' + esc(String(n)) + '</div><div class="l">' + esc(l) + '</div></div>'; };
    el.innerHTML = '<div class="pulse"><div class="slab"><span>' + esc(t('pulseTitle')) + '</span></div>' +
      '<div class="nums">' + cell(p.refs, t(Number(p.refs) === 1 ? 'pulseRefs1' : 'pulseRefs')) + cell(p.games, t('pulseGames')) + (Number(p.first_whistles) ? cell(p.first_whistles, t(Number(p.first_whistles) === 1 ? 'pulseFirst1' : 'pulseFirst')) : '') + '</div>' +
      '<div class="line">' + esc(Number(p.first_whistles) ? t(Number(p.first_whistles) === 1 ? 'pulseLineFirst1' : 'pulseLineFirst').replace('{n}', p.first_whistles) : t('pulseLine')) + '</div></div>';
  }
  function wrapYear() { var d = new Date(), m = d.getMonth() + 1, day = d.getDate(); if (m === 1) return d.getFullYear() - 1; if (m > WRAP_FROM[0] || (m === WRAP_FROM[0] && day >= WRAP_FROM[1])) return d.getFullYear(); return null; }
  // ── Year in review (243): an official's own year, one read. ───────────
  // YEAR[y] is the answer for that year, or false when the read is not
  // there yet (243 not run) so the button stays hidden.
  var YEAR = {}, YEARP = {};
  function yearLoad(y) {
    if (YEAR[y] != null) return Promise.resolve(YEAR[y]);
    if (YEARP[y]) return YEARP[y];
    // Settled only by a clear answer: the year, or the database saying the
    // read does not exist. A dropped request is asked again next time.
    var mine = YEAR;
    YEARP[y] = (async function () {
      var out = false;
      try {
        var r = await sb.rpc('my_year', { p_year: y });
        if (mine !== YEAR) return false;   // another person signed in or is being viewed while this ran
        if (!r.error && r.data && r.data.year) { YEAR[y] = r.data; out = r.data; }
        else if (r.error && /PGRST202|42883|my_year/.test(String(r.error.code || '') + ' ' + String(r.error.message || ''))) YEAR[y] = false;
      } catch (e) {}
      delete YEARP[y];
      return out;
    })();
    return YEARP[y];
  }
  function areaName(a) { var w = t('areas.' + a); if (!w || w === 'areas.' + a) { w = t('co90Area.' + a); if (!w || w === 'co90Area.' + a) w = a; } return w; }
  async function renderYear(y) {
    var el = $('yearBody'); if (!el) return;
    var curY = new Date().getFullYear();
    y = parseInt(y, 10); if (!(y >= 2024 && y <= curY)) y = WRAP.year || wrapYear() || curY;
    renderYear.cur = y;
    $('yearTitle').textContent = t('wrapTitle').replace('{y}', y);
    if (YEAR[y] == null) { el.innerHTML = '<div class="pad hint" style="padding-top:16px">' + esc(t('yearLoading')) + '</div>'; renderYear.cur = y; await yearLoad(y); if (location.hash.indexOf('#year') !== 0 || renderYear.cur !== y || !$('yearBody')) return; }
    var d = YEAR[y];
    var chips = '<div class="pad" style="padding-top:10px;display:flex;gap:8px;flex-wrap:wrap">';
    for (var yy = curY; yy >= 2024; yy--) chips += '<a class="btn small ' + (yy === y ? 'primary' : 'outline') + '" href="#year/' + yy + '" style="flex-grow:0;min-height:36px">' + yy + '</a>';
    chips += '</div>';
    if (!d) { el.innerHTML = chips + '<div class="pad hint" style="padding-top:16px">' + esc(t('yearNotYet')) + '</div>'; return; }
    var G = Number(d.games) || 0;
    if (!G) { el.innerHTML = chips + '<div class="pad hint" style="padding-top:16px">' + esc(t('wrapNoGames')) + '</div>'; return; }
    var stat = function (n, l) { return '<div class="stat"><b>' + esc(n == null ? '0' : String(n)) + '</b><i>' + esc(l) + '</i></div>'; };
    var line = function (k, v) { return '<div class="card" style="gap:4px"><div class="hint" style="font-weight:700">' + esc(k) + '</div><div style="font-size:18px">' + v + '</div></div>'; };
    var n1 = function (n, one, many) { return String(n) + ' ' + t(Number(n) === 1 ? one : many); };
    // Games by month: twelve bars, the tallest full height.
    var ms = (d.months && d.months.length === 12) ? d.months : null, bars = '';
    if (ms) {
      var mx = Math.max.apply(null, ms) || 1, loc = S.lang === 'es' ? 'es-US' : 'en-US';
      bars = '<div class="card" style="gap:8px"><div class="hint" style="font-weight:700">' + esc(t('yearByMonth')) + '</div><svg viewBox="0 0 360 120" role="img" aria-label="' + esc(t('yearByMonth')) + '" style="width:100%;height:auto">' +
        ms.map(function (v, i) {
          var h = v ? Math.max(4, Math.round(v / mx * 78)) : 0, x = i * 30 + 4;
          return (v ? '<rect x="' + x + '" y="' + (92 - h) + '" width="22" height="' + h + '" rx="3" fill="var(--navy)"></rect><text x="' + (x + 11) + '" y="' + (88 - h) + '" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">' + v + '</text>' : '<rect x="' + x + '" y="90" width="22" height="2" fill="var(--line)"></rect>') +
            '<text x="' + (x + 11) + '" y="110" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">' + esc(new Date(2024, i, 1).toLocaleDateString(loc, { month: 'narrow' })) + '</text>';
        }).join('') + '</svg></div>';
    }
    var place = Number(d.place) || 0;
    el.innerHTML = chips +
      '<div class="pad" style="padding-top:14px"><div class="disp" style="font-size:96px;line-height:.9;color:var(--count)">' + G + '</div><div class="lead">' + esc(t(G === 1 ? 'yearGameIn' : 'yearGamesIn').replace('{y}', y)) + '</div></div>' +
      '<div class="stats">' + stat(d.as_center, t('yearAsRef')) + stat(d.as_ar, t('yearAsAr')) + stat(d.as_fourth, t('yearAsFourth')) + '</div>' +
      '<div class="stats">' + stat(d.days, t('yearDays')) + stat(d.weeks, t('yearWeeks')) + stat(d.venues, t('wrapVenues')) + '</div>' +
      bars +
      (d.busiest_day && Number(d.busiest_day.games) > 1 ? line(t('yearBusiest'), esc(dayLong(d.busiest_day.date)) + ', ' + esc(n1(d.busiest_day.games, 'yearGame', 'yearGames'))) : '') +
      (d.top_venue ? line(t('yearHome'), esc(d.top_venue.name) + ', ' + esc(n1(d.top_venue.games, 'yearGame', 'yearGames'))) : '') +
      ((d.competitions || []).length ? line(t('yearComps'), d.competitions.map(function (c) { return esc(c.name) + ' <b>' + esc(String(c.games)) + '</b>'; }).join(', ')) : '') +
      (Number(d.mates) ? line(t('yearCrew'), esc(t(Number(d.mates) === 1 ? 'yearCrewOne' : 'yearCrewN').replace('{n}', d.mates)) + (d.top_mate ? ' ' + esc(t('yearCrewTop').replace('{name}', d.top_mate.name).replace('{n}', d.top_mate.games)) : '')) : '') +
      (Number(d.notes) ? line(t('yearNotes'), esc(t(Number(d.notes) === 1 ? 'yearNotesOne' : 'yearNotesN').replace('{n}', d.notes)) + (Number(d.note_coaches) > 1 ? ' ' + esc(t('yearNotesFrom').replace('{c}', d.note_coaches)) : '') +
        ((d.note_areas || []).length ? ' ' + esc(t('yearNotesAbout')) + ' ' + d.note_areas.map(function (a) { return esc(areaName(a.area)); }).join(', ') + '.' : '') +
        ' <a href="#notes">' + esc(t('allNotes')) + '</a>') : '') +
      (d.fitness_date ? '<div class="pad" style="padding-top:12px">' + fitBadgeHtml({ date: d.fitness_date, standard: d.fitness_standard }) + '</div>' : '') +
      (place && place <= 100 ? line(t('yearPlace'), esc(t('yearPlaceLine').replace('{p}', place).replace('{n}', d.officials))) : '') +
      (d.first_game ? '<div class="pad hint" style="padding-top:12px">' + esc(t('refFirst')) + ' ' + esc(dayLong(d.first_game)) + ', ' + esc(t('refLast')) + ' ' + esc(dayLong(d.last_game)) + '.</div>' : '') +
      '<div class="pad hint" style="padding-top:8px;padding-bottom:8px">' + esc(t('yearSource')) + '</div>';
  }
  // ── Season in review, whole program (244). The database decides who may
  // read it; PROG.ok is its answer, asked once per sign-in. ─────────────
  var PROG = { ok: null, asked: false, y: {} };
  function progEntryHtml() {
    return PROG.ok ? '<a class="rowbtn" href="#program" style="margin-top:8px"><span><span class="t">' + esc(t('progEntry')) + '</span><br><span class="s">' + esc(t('progEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
  }
  function progEntry() {
    var el = $('progEntry'); if (!el) return;
    el.innerHTML = progEntryHtml();
    if (PROG.asked || !iCan('state_view')) return;
    PROG.asked = true;
    var mine = PROG;
    sb.rpc('program_view_ok').then(function (r) {
      if (mine !== PROG) return;
      if (r.error) { if (!/PGRST202|42883|program_view_ok/.test(String(r.error.code || '') + ' ' + String(r.error.message || ''))) PROG.asked = false; return; }
      PROG.ok = r.data === true;
      var e2 = $('progEntry'); if (e2) e2.innerHTML = progEntryHtml();
    }, function () { PROG.asked = false; });
  }
  async function renderProgram(y) {
    var el = $('programBody'); if (!el) return;
    var curY = new Date().getFullYear();
    y = parseInt(y, 10); if (!(y >= 2024 && y <= curY)) y = curY;
    renderProgram.cur = y;
    $('programTitle').textContent = t('progTitle').replace('{y}', y);
    var chips = '<div class="pad no-print" style="padding-top:10px;display:flex;gap:8px;flex-wrap:wrap">';
    for (var yy = curY; yy >= 2024; yy--) chips += '<a class="btn small ' + (yy === y ? 'primary' : 'outline') + '" href="#program/' + yy + '" style="flex-grow:0;min-height:36px">' + yy + '</a>';
    chips += '</div>';
    if (!PROG.y[y]) {
      el.innerHTML = chips + '<div class="pad hint" style="padding-top:16px">' + esc(t('yearLoading')) + '</div>';
      var mine = PROG, r = null;
      try { r = await sb.rpc('program_year', { p_year: y }); } catch (e) { r = { error: e }; }
      if (mine !== PROG || location.hash.indexOf('#program') !== 0 || renderProgram.cur !== y || !$('programBody')) return;
      if (r.error || !r.data) { el.innerHTML = chips + '<div class="pad hint" style="padding-top:16px">' + esc(t(r.error ? 'progFail' : 'progNotYours')) + '</div>'; return; }
      PROG.y[y] = r.data;
    }
    var d = PROG.y[y], N = function (v) { return Number(v) || 0; };
    var stat = function (n, l) { return '<div class="stat"><b>' + esc(n == null ? '0' : String(n)) + '</b><i>' + esc(l) + '</i></div>'; };
    var pct = function (a, b) { return N(b) ? Math.round(N(a) / N(b) * 100) + '%' : '0%'; };
    var ms = (d.months && d.months.length === 12) ? d.months : null, bars = '';
    if (ms) {
      var mx = Math.max.apply(null, ms) || 1, loc = S.lang === 'es' ? 'es-US' : 'en-US';
      bars = '<div class="card" style="gap:8px"><div class="hint" style="font-weight:700">' + esc(t('yearByMonth')) + '</div><svg viewBox="0 0 360 120" role="img" aria-label="' + esc(t('yearByMonth')) + '" style="width:100%;height:auto;max-width:720px">' +
        ms.map(function (v, i) {
          var h = v ? Math.max(4, Math.round(v / mx * 78)) : 0, x = i * 30 + 4;
          return (v ? '<rect x="' + x + '" y="' + (92 - h) + '" width="22" height="' + h + '" rx="3" fill="var(--navy)"></rect><text x="' + (x + 11) + '" y="' + (88 - h) + '" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">' + v + '</text>' : '<rect x="' + x + '" y="90" width="22" height="2" fill="var(--line)"></rect>') +
            '<text x="' + (x + 11) + '" y="110" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">' + esc(new Date(2024, i, 1).toLocaleDateString(loc, { month: 'narrow' })) + '</text>';
        }).join('') + '</svg></div>';
    }
    var tbl = function (heads, rows) { return '<table class="dt" style="margin:8px 20px 0;width:calc(100% - 40px)"><thead><tr>' + heads.map(function (h, i) { return '<th' + (i ? ' class="n"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table>'; };
    var coaches = d.coaches || [], evc = d.evals_by_coach || [], tops = d.top_refs || [], comps = d.competitions || [], areas = d.note_areas || [];
    el.innerHTML = chips +
      // What needs action comes first.
      (N(d.notes_waiting) ? '<div class="card" style="border-color:var(--red);gap:6px"><b>' + esc(t('progWaiting').replace('{n}', d.notes_waiting)) + '</b>' + (iCan('review') ? '<a href="#review">' + esc(t('progWaitingGo')) + '</a>' : '') + '</div>' : '') +
      '<div class="stats">' + stat(d.games, t('wrapGames')) + stat(d.officials, t('progOfficials')) + stat(d.venues, t('wrapVenues')) + '</div>' +
      // The record starts in 2024, so that year every official would count as new.
      (y > 2024 ? '<div class="stats">' + stat(d.assignments, t('progAssignments')) + stat(d.new_officials, t('progNew')) + stat(d.fitness_passed, t('progFitness')) + '</div>'
        : '<div class="stats two">' + stat(d.assignments, t('progAssignments')) + stat(d.fitness_passed, t('progFitness')) + '</div>') +
      bars +
      '<div class="disp h2">' + esc(t('progOfficialsHead')) + '</div>' +
      '<div class="stats">' + stat(d.one_game, t('progOneGame')) + stat(d.ten_plus, t('progTenPlus')) + stat(d.fifty_plus, t('progFiftyPlus')) + '</div>' +
      (tops.length ? fold('prog-top', t('progTop'), tops.length, tbl([t('fitName'), t('wrapGames'), t('refCenter')], tops.map(function (r) { return '<tr><td>' + refLink(r.name || '') + '</td><td class="n">' + esc(String(r.games)) + '</td><td class="n">' + esc(String(r.centers)) + '</td></tr>'; })), false) : '') +
      '<div class="disp h2">' + esc(t('progCoachHead')) + '</div>' +
      '<div class="stats">' + stat(d.notes_released, t('progReleased')) + stat(coaches.length, t('progCoaches')) + stat(pct(d.officials_with_feedback, d.officials), t('progCovered')) + '</div>' +
      '<div class="pad hint" style="padding-top:8px">' + esc(t('progCoveredLine').replace('{a}', N(d.officials_with_feedback)).replace('{b}', N(d.officials)).replace('{w}', N(d.notes_written))) + '</div>' +
      (coaches.length ? fold('prog-coaches', t('progByCoach'), coaches.length, tbl([t('progName'), t('progWritten'), t('progReleased'), t('progOfficials'), t('progLast')], coaches.map(function (c) { return '<tr><td>' + esc(c.name || '') + '</td><td class="n">' + esc(String(c.written)) + '</td><td class="n">' + esc(String(c.released)) + '</td><td class="n">' + esc(String(c.officials)) + '</td><td class="n">' + esc(c.last ? dayShort(c.last) : '') + '</td></tr>'; })), true) : '<div class="pad hint">' + esc(t('noneHere')) + '</div>') +
      (areas.length ? '<div class="pad" style="padding-top:10px"><span class="hint" style="font-weight:700">' + esc(t('progAbout')) + '</span> ' + areas.map(function (a) { return '<span class="pill">' + esc(areaName(a.area)) + ' ' + esc(String(a.n)) + '</span>'; }).join(' ') + '</div>' : '') +
      '<div class="disp h2">' + esc(t('progEvalHead')) + '</div>' +
      '<div class="stats">' + stat(d.evals, t('progEvalStarted')) + stat(d.evals_complete, t('progEvalDone')) + stat(d.evals_approved, t('progEvalApproved')) + '</div>' +
      (evc.length ? fold('prog-evals', t('progByCoach'), evc.length, tbl([t('progName'), t('progEvalStarted'), t('progEvalDone')], evc.map(function (c) { return '<tr><td>' + esc(c.name || '') + '</td><td class="n">' + esc(String(c.n)) + '</td><td class="n">' + esc(String(c.complete)) + '</td></tr>'; })), false) : '') +
      (comps.length ? '<div class="disp h2">' + esc(t('yearComps')) + '</div>' + tbl([t('yearComps'), t('wrapGames')], comps.map(function (c) { return '<tr><td>' + esc(c.name || '') + '</td><td class="n">' + esc(String(c.games)) + '</td></tr>'; })) : '') +
      '<div class="pad hint" style="padding-top:12px;padding-bottom:8px">' + esc(t('progSource')) + '</div>';
  }
  async function renderWrap() {
    var el = $('wrapLine'); if (!el) return;
    // The history backfill reaches 2024, so every year since is a wrap.
    // Default: the current year once its wrap window opens, last year before.
    var curY = new Date().getFullYear(), years = [];
    for (var yy = curY; yy >= 2024; yy--) years.push(yy);
    var y = WRAP.pick || wrapYear() || (curY - 1);
    // The full leaderboard list is staff work (referee of the year); every
    // referee keeps their own rank line. 163 gates the data the same way.
    var boardOk = iCan('people') || iCan('state_view') || iCan('command_center');
    if (WRAP.year !== y || !WRAP.me) {
      WRAP.year = y;
      // A year already read is shown at once; a new one shows the loader while it is fetched (17 Dec i).
      var ck = y + '|' + (WRAP.club || ''); WRAP.kept = WRAP.kept || {};
      if (WRAP.kept[ck]) { WRAP.me = WRAP.kept[ck].me; WRAP.board = WRAP.kept[ck].board; await yearLoad(y); }
      else {
        // The loader only for a year the person tapped, not for the first draw of the home screen.
        var tapped = !!WRAP.pick, kept0 = WRAP.kept; if (tapped) busy(true);
        try {
          var r = await Promise.all([sb.rpc('my_season', { p_year: y }), yearLoad(y)].concat(boardOk ? [sb.rpc('leaderboard', { p_year: y, p_club: WRAP.club || null, p_limit: 25 })] : []));
          // Another year was tapped, or the person changed, while this one was on its way: drop it.
          if (WRAP.year !== y || WRAP.kept !== kept0) return;
          WRAP.me = r[0].data || {}; WRAP.board = boardOk && r[2] ? (r[2].data || []) : [];
          if (r[0].data && !r[0].error && (!boardOk || (r[2] && !r[2].error))) WRAP.kept[ck] = { me: WRAP.me, board: WRAP.board };
        } finally { if (tapped) busy(false); }
      }
    }
    var m = WRAP.me, stat = function (n, l) { return '<div class="stat"><b>' + esc(n == null ? '0' : String(n)) + '</b><i>' + esc(l) + '</i></div>'; };
    var mine = '<div class="stats">' + stat(m.games, t('wrapGames')) + stat(m.as_center, t('refCenter')) + stat(m.venues, t('wrapVenues')) + '</div>' +
      '<div class="stats">' + stat(m.notes, t('wrapNotes')) + stat(m.place ? '#' + m.place : '', t('wrapPlace')) + stat(monthLocal(m.busiest_month), t('wrapBusiest')) + '</div>' +
      (m.fitness_date ? '<div class="pad" style="padding-top:6px">' + fitBadgeHtml({ date: m.fitness_date, standard: m.fitness_standard }) + '</div>' : '') +
      (m.first_game ? '<div class="pad hint" style="padding-top:6px">' + esc(t('refFirst')) + ' ' + esc(dayLong(m.first_game)) + ', ' + esc(t('refLast')) + ' ' + esc(dayLong(m.last_game)) + '.</div>' : '<div class="pad hint">' + esc(t('wrapNoGames')) + '</div>') +
      (YEAR[y] && Number(YEAR[y].games) > 0 ? '<div class="pad" style="padding-top:10px"><a class="btn primary" href="#year/' + y + '">' + esc(t('yearOpen').replace('{y}', y)) + '</a></div>' : '');
    var board = '<div class="pad" style="padding-top:10px"><div class="go"><input id="wrapClub" type="search" aria-label="' + esc(t('wrapClubPh')) + '" value="' + esc(WRAP.club) + '" placeholder="' + esc(t('wrapClubPh')) + '" autocomplete="off" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline small" id="wrapGo">' + esc(t('go')) + '</button></div></div>' +
      (WRAP.board.length ? '<table class="dt" style="margin:8px 20px 0;width:calc(100% - 40px)"><thead><tr><th class="n">#</th><th>' + esc(t('fitName')) + '</th><th class="n">' + esc(t('wrapGames')) + '</th><th class="n">' + esc(t('refCenter')) + '</th></tr></thead><tbody>' + WRAP.board.map(function (r, i) { return '<tr' + (r.is_me ? ' class="mine"' : '') + '><td class="n">' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td class="n">' + esc(String(r.games)) + '</td><td class="n">' + esc(String(r.as_center)) + '</td></tr>'; }).join('') + '</tbody></table>' : '<div class="pad hint">' + esc(t('wrapNobody')) + '</div>') +
      '<div class="pad hint" style="padding-top:8px">' + esc(t('wrapBoardHint')) + '</div>';
    var chips = '<div class="pad" style="padding-top:6px;display:flex;gap:8px;flex-wrap:wrap">' + years.map(function (yy2) { return '<button class="btn small ' + (yy2 === y ? 'primary' : 'outline') + '" data-wy="' + yy2 + '" style="flex-grow:0;min-height:36px;font-size:' + (yy2 === y ? '18px' : '14px') + '">' + yy2 + '</button>'; }).join('') + '</div>';
    el.innerHTML = fold('wrap', t('wrapFold').replace('{y}', y), m.games || '', chips + mine + (boardOk ? fold('wrapboard', t('wrapBoard').replace('{y}', y), WRAP.board.length || '', board, false) : ''), false);
    var go = async function () { WRAP.club = $('wrapClub').value.trim(); WRAP.open = true; busy(true); var r = await sb.rpc('leaderboard', { p_year: y, p_club: WRAP.club || null, p_limit: 25 }); busy(false); WRAP.board = r.data || []; renderWrap(); };
    var wg = $('wrapGo'); if (wg) { wg.onclick = go; $('wrapClub').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }; }
    el.querySelectorAll('[data-wy]').forEach(function (b) { b.onclick = function () { WRAP.pick = parseInt(b.getAttribute('data-wy'), 10); WRAP.me = null; WRAP.open = true; renderWrap(); }; });
  }
  function ago(ts) { var m = Math.round((Date.now() - Date.parse(ts)) / 60000); if (m < 2) return t('agoNow'); if (m < 60) return t('agoMin').replace('{n}', m); var h = Math.round(m / 60); if (h < 36) return t('agoHour').replace('{n}', h); return t('agoDay').replace('{n}', Math.round(h / 24)); }
  // ── Setup: the Learning Center import. The registration refresh, in app. ──
  // Drop the Learning Center export on this card and the Hub does what three
  // tools used to do: parse the CSV here in the browser, stage the rows in
  // lc_export, then two RPCs (112) run the same refresh the migrations ran.
  // No Table Editor, no SQL, nobody waiting on a developer.
  var LC = { rows: null, file: '', skipped: 0, msg: '', bad: false, report: null, busy: false };
  var LC_HEADERS = { 'ussf-id': 'ussf_id', 'first name': 'first_name', 'last name': 'last_name', 'dob': 'dob', 'is a minor': 'is_minor', 'gender': 'gender', 'ethnicity': 'ethnicity', 'email': 'email', 'secondary email': 'secondary_email', 'address': 'address', 'apt/suite/unit': 'apt', 'city': 'city', 'state': 'state', 'zip': 'zip', 'country': 'country', 'phone': 'phone', 'mobile phone': 'mobile_phone', 'license': 'license', 'status': 'status', 'issue date': 'issue_date', 'expiration date': 'expiration_date', 'issuer': 'issuer', 'curriculum': 'curriculum', 'background screening': 'background_screening', 'background screening expiration date': 'background_expires', 'safesport': 'safesport', 'safesport expiration date': 'safesport_expires', 'intro to player safety': 'player_safety', 'intro to player safety expiration date': 'player_safety_expires', 'safe soccer': 'safe_soccer', 'safe soccer expiration date': 'safe_soccer_expires', 'provisional status': 'provisional_status', 'referee years exp': 'years_exp' };
  var LC_DATES = { dob: 1, issue_date: 1, expiration_date: 1, background_expires: 1, safesport_expires: 1, player_safety_expires: 1, safe_soccer_expires: 1 };
  function lcParseCsv(text) { // quoted fields; commas and newlines inside quotes; CRLF; BOM; a sep= first line
    var rows = [], row = [], cur = '', q = false, i, c;
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    if (/^sep=/i.test(text)) text = text.slice(text.indexOf('\n') + 1);
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); if (row.length > 1 || row[0] !== '') rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); if (row.length > 1 || row[0] !== '') rows.push(row); }
    return rows;
  }
  function lcDate(v) { v = (v || '').trim(); if (!v) return null; var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v); if (m) return m[3] + '-' + ('0' + m[1]).slice(-2) + '-' + ('0' + m[2]).slice(-2); if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v; return null; }
  function lcMap(raw) {
    var head = raw[0].map(function (h) { return h.trim().toLowerCase(); });
    var cols = head.map(function (h) { return LC_HEADERS[h] || null; });
    var missing = ['ussf_id', 'first_name', 'last_name', 'license', 'expiration_date'].filter(function (k) { return cols.indexOf(k) < 0; });
    var out = [], skipped = 0, r, ci, k, v, rec;
    for (r = 1; r < raw.length; r++) {
      rec = { org_id: S.me.org_id };
      for (ci = 0; ci < cols.length; ci++) {
        k = cols[ci]; if (!k) continue;
        v = (raw[r][ci] == null ? '' : String(raw[r][ci])).trim();
        if (LC_DATES[k]) rec[k] = lcDate(v);
        else if (k === 'years_exp') rec[k] = v === '' ? null : (parseInt(v, 10) || 0);
        else rec[k] = v || null;
      }
      if (!rec.ussf_id || !rec.expiration_date) { skipped++; continue; }
      out.push(rec);
    }
    return { rows: out, skipped: skipped, missing: missing };
  }
  function lcReportLabel(what) {
    var k = { 'import rows': 'lcR_importrows', 'people in import': 'lcR_people_in_import', 'season': 'lcR_season', 'people': 'lcR_people', 'referees': 'lcR_referees', 'renewed': 'lcR_renewed', 'first year': 'lcR_firstyear', 'alumni registered': 'lcR_alumni' }[what];
    if (k) return t(k);
    if (/^licenses season /.test(what)) return t('lcR_licenses');
    return what;
  }
  function importSetupHtml() {
    var people = 0, seen = {};
    (LC.rows || []).forEach(function (x) { if (!seen[x.ussf_id]) { seen[x.ussf_id] = 1; people++; } });
    var inner = '<div class="hint">' + esc(t('lcImpHint')) + '</div>' +
      '<div style="margin-top:8px"><input type="file" id="lcFile" aria-label="' + esc(t('lcImpTitle')) + '" accept=".csv,text/csv" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div>' +
      (LC.rows ? '<div style="margin-top:8px"><b>' + esc(t('lcImpReady').replace('{n}', LC.rows.length).replace('{p}', people).replace('{f}', LC.file)) + '</b>' +
        (LC.skipped ? '<br><span class="hint">' + esc(t('lcImpSkipped').replace('{n}', LC.skipped)) + '</span>' : '') +
        '<br><span class="hint">' + esc(t('lcImpAgain')) + '</span></div>' +
        '<button class="btn primary" id="lcGo" style="width:100%;margin-top:10px"' + (LC.busy ? ' disabled' : '') + '>' + esc(t('lcImpGo')) + '</button>' : '') +
      (LC.msg ? '<div class="msg' + (LC.bad ? ' bad' : '') + '" style="margin-top:8px">' + esc(LC.msg) + '</div>' : '') +
      (LC.report && LC.report.length ? '<table class="dt" style="margin-top:8px;width:100%"><tbody>' + LC.report.map(function (r) { return '<tr><td>' + esc(lcReportLabel(r.what)) + '</td><td class="n"><b>' + esc(r.n == null ? '' : String(r.n)) + '</b></td></tr>'; }).join('') + '</tbody></table>' : '');
    return fold('lcimp', t('lcImpTitle'), LC.report ? t('lcImpDoneMsg') : '', inner, !!(LC.rows || LC.report || LC.msg));
  }
  function wireImport(root) {
    var f = $('lcFile'); if (!f) return;
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      var rd = new FileReader();
      rd.onload = function () {
        var raw = lcParseCsv(String(rd.result || ''));
        if (raw.length < 2) { LC.rows = null; LC.msg = t('lcImpEmpty'); LC.bad = true; renderSetup(); return; }
        var m = lcMap(raw);
        if (m.missing.length) { LC.rows = null; LC.msg = t('lcImpMissing') + ' ' + m.missing.join(', '); LC.bad = true; renderSetup(); return; }
        LC.rows = m.rows; LC.skipped = m.skipped; LC.file = file.name; LC.msg = ''; LC.bad = false; LC.report = null;
        renderSetup();
      };
      rd.readAsText(file);
    };
    var go = $('lcGo'); if (go) go.onclick = async function () {
      if (!LC.rows || LC.busy) return;
      LC.busy = true;
      var stamp = new Date().toISOString();
      var rows = LC.rows.map(function (x) { var y = Object.assign({}, x); y.loaded_at = stamp; return y; });
      var step = function (txt) { go.disabled = true; go.textContent = txt; };
      try {
        for (var i = 0; i < rows.length; i += 400) {
          step(t('lcImpUploading').replace('{a}', Math.min(i + 400, rows.length)).replace('{b}', rows.length));
          var r = await sb.from('lc_export').insert(rows.slice(i, i + 400));
          if (r.error) throw new Error(r.error.message);
        }
        step(t('lcImpRefreshing'));
        var rr = await sb.rpc('lc_refresh', { p_batch: stamp });
        if (rr.error) throw new Error(rr.error.message);
        LC.report = rr.data || [];
        // A person with two US Soccer ids is folded into one record (203); quiet when the database lacks it.
        await sb.rpc('merge_same_humans');
        step(t('lcImpLinking'));
        await sb.rpc('lc_link_names');
        LC.msg = t('lcImpDoneMsg'); LC.bad = false; LC.rows = null; LC.file = '';
      } catch (e) { LC.msg = t('lcImpFailed') + ' ' + (e && e.message || ''); LC.bad = true; }
      LC.busy = false;
      renderSetup();
    };
  }
  // ── Setup: the Assignr sync, read-only. One row per group-week; red when a unit failed. ──
  function syncSetupHtml() {
    var all = SU.sync || [], sites = {}; (SU.sites2 || []).forEach(function (x) { sites[String(x.site_id)] = x.name; });
    if (!all.length) return '';
    // History cursors (bf| keys) are the backfill, not the live window:
    // never stale, shown as their own rows at the bottom of the table.
    var rows = all.filter(function (r) { return !/^bf\|/.test(r.key || ''); });
    var hist = all.filter(function (r) { return /^bf\|/.test(r.key || ''); });
    var last = all.slice().sort(function (a, b) { return String(b.synced_at || '') < String(a.synced_at || '') ? -1 : 1; })[0];
    var bad = rows.filter(function (r) { return r.error; }).length + hist.filter(function (r) { return r.error; }).length;
    var stale = rows.filter(function (r) { return !r.synced_at || Date.now() - Date.parse(r.synced_at) > 14 * 3600000; }).length;
    var cell = function (r, wk) { return '<tr' + (r.error ? ' class="failed"' : '') + '><td>' + esc(sites[String(r.site_id)] || r.site_id) + '</td><td>' + wk + '</td><td class="n">' + esc(r.games == null ? '' : String(r.games)) + '</td><td>' + (r.error ? '<span style="color:var(--badtext)">' + esc(r.error.slice(0, 80)) + '</span>' : (r.synced_at ? esc(ago(r.synced_at)) : '')) + '</td></tr>'; };
    var inner = '<div class="hint">' + esc(t('syncHint')) + '</div><table class="dt" style="margin-top:8px;width:100%"><thead><tr><th>' + esc(t('syncGroup')) + '</th><th>' + esc(t('syncWeek')) + '</th><th class="n">' + esc(t('stGames')) + '</th><th>' + esc(t('syncWhen')) + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return cell(r, esc(String(r.from_date).slice(5)) + ' to ' + esc(String(r.to_date).slice(5))); }).join('') +
      hist.map(function (r) { return cell(r, esc(r.from_date == null ? t('syncHistDone') : t('syncHistTo').replace('{d}', String(r.from_date)))); }).join('') + '</tbody></table>';
    return fold('sync', t('syncTitle') + (last && last.synced_at ? ', ' + ago(last.synced_at) : ''), bad ? bad + ' ' + t('syncFailed') : (stale ? stale + ' ' + t('syncStale') : t('syncOk')), inner, !!bad);
  }
  // ── Setup: venues. Coordinates for the State map, a layout for the venue map. ──
  // The layout editor is a table of rectangles with a live drawing: enough to add a
  // venue from a sketch on the day, without a file or a deploy.
  var VE = { open: null, draft: null, sel: null, msg: '' };
  function venuesSetupHtml() {
    var rows = VEN.rows || [];
    return '<div class="disp h2">' + esc(t('venTitle')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('venLead')) + '</div><div class="pad" style="padding-top:12px"><button class="btn outline" id="venNew" style="width:100%">' + esc(t('venNew')) + '</button></div>' +
      (rows.length ? '<div class="pad" style="padding-top:8px"><select id="venPick" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('venOpen')) + '</option>' + rows.map(function (v) { return '<option value="' + v.id + '">' + esc(v.name) + ' (' + (v.layout ? (v.layout.fields || []).length + ' ' + esc(t('venFields')) : esc(t('venNoLayout'))) + (v.lat == null ? ', ' + esc(t('venNoCoords')) : '') + ')</option>'; }).join('') + '</select></div>' : '');
  }
  function wireVenuesSetup(root) {
    var nb = $('venNew'); if (nb) nb.onclick = function () { VE.open = 0; VE.draft = { name: '', slug: '', lat: '', lon: '', address: '', layout: null }; VE.sel = null; renderSetup(); };
    var vp = $('venPick'); if (vp) vp.onchange = function () { var v = VEN.rows.filter(function (x) { return String(x.id) === vp.value; })[0]; if (!v) return; VE.open = v.id; VE.draft = JSON.parse(JSON.stringify(v)); VE.draft.lat = v.lat == null ? '' : v.lat; VE.draft.lon = v.lon == null ? '' : v.lon; VE.sel = null; renderSetup(); };
    root.querySelectorAll('[data-ven]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var v = VEN.rows.filter(function (x) { return String(x.id) === a.getAttribute('data-ven'); })[0]; if (!v) return; VE.open = v.id; VE.draft = JSON.parse(JSON.stringify(v)); VE.draft.lat = v.lat == null ? '' : v.lat; VE.draft.lon = v.lon == null ? '' : v.lon; VE.sel = null; renderSetup(); }; });
  }
  function blankLayout(name) { return { name: name, viewBox: [0, 0, 1200, 800], fields: [], hq: [], roads: [], water: [], labels: [], zones: [] }; }
  function venueEditorHtml() {
    var d = VE.draft, inp = function (id, v, type, extra) { return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(v == null ? '' : v) + '" ' + (extra || '') + ' style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    var L = d.layout, fields = L ? L.fields || [] : [];
    var sizes = ['11v11', '9v9', '7v7', '4v4', 'turf', 'lax'];
    var row = function (f, i) { var n = function (k, w) { return '<input type="number" step="1" data-fx="' + i + '" data-k="' + k + '" value="' + esc(f[k]) + '" class="fit-t" style="width:' + (w || 64) + 'px">'; };
      return '<tr' + (VE.sel === i ? ' class="mine"' : '') + '><td><input type="text" data-fx="' + i + '" data-k="id" value="' + esc(f.id) + '" class="fit-t" style="width:58px;text-align:left"></td><td class="n">' + n('x') + '</td><td class="n">' + n('y') + '</td><td class="n">' + n('w') + '</td><td class="n">' + n('h') + '</td><td><select data-fx="' + i + '" data-k="size" class="fit-t" style="width:84px;text-align:left">' + sizes.map(function (sz) { return '<option' + (f.size === sz ? ' selected' : '') + '>' + sz + '</option>'; }).join('') + '</select></td><td class="no-print"><div class="chips" style="flex-wrap:nowrap"><button class="chip-btn small" data-fdup="' + i + '">' + esc(t('venDup')) + '</button><button class="chip-btn small" data-fdel="' + i + '">' + esc(t('remove')) + '</button></div></td></tr>'; };
    return '<div class="pad no-print" style="padding-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn outline small" id="venBack">' + esc(t('back')) + '</button>' + (VE.open ? '<button class="btn outline small" id="venDelete" style="margin-left:auto">' + esc(t('venDelete')) + '</button>' : '') + '</div>' +
      '<div class="card" style="gap:8px"><b>' + esc(VE.open ? t('venEdit') : t('venNew')) + '</b>' +
      '<label class="hint" for="venName">' + esc(t('venName')) + '</label>' + inp('venName', d.name) +
      '<label class="hint" for="venAddr">' + esc(t('sesAddress')) + '</label><div class="go">' + inp('venAddr', d.address) + '<button class="btn outline small" id="venGeo">' + esc(t('venLookup')) + '</button></div>' +
      '<div class="grid2"><div><label class="hint" for="venLat">' + esc(t('venLat')) + '</label>' + inp('venLat', d.lat, 'number', 'step="0.0001"') + '</div><div><label class="hint" for="venLon">' + esc(t('venLon')) + '</label>' + inp('venLon', d.lon, 'number', 'step="0.0001"') + '</div></div><div class="hint">' + esc(t('venCoordsHint')) + '</div>' +
      '<div class="actions" style="padding:0"><button class="btn primary" id="venSave">' + esc(t('save')) + '</button></div><div class="msg" id="venMsg" ' + (VE.msg ? '' : 'hidden') + '>' + esc(VE.msg) + '</div></div>' +
      '<div class="disp h2">' + esc(t('venLayout')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('venLayoutHint')) + '</div>' +
      (!L ? '<div class="pad" style="padding-top:12px"><button class="btn outline" id="venStartLayout" style="width:100%">' + esc(t('venStartLayout')) + '</button></div>' :
        '<div class="pad" style="padding-top:8px" id="venPreview"></div>' +
        '<div class="pad" style="padding-top:6px;overflow-x:auto"><table class="dt fit"><thead><tr><th>' + esc(t('venField')) + '</th><th class="n">x</th><th class="n">y</th><th class="n">' + esc(t('venW')) + '</th><th class="n">' + esc(t('venH')) + '</th><th>' + esc(t('fitStandard')) + '</th><th></th></tr></thead><tbody>' + fields.map(row).join('') + '</tbody></table></div>' +
        '<div class="actions no-print"><button class="btn outline small" id="venAddField">' + esc(t('venAddField')) + '</button><button class="btn outline small" id="venAddHq">' + esc(t('venAddHq')) + '</button><button class="btn outline small" id="venAddRoad">' + esc(t('venAddRoad')) + '</button></div>' +
        ((L.hq || []).length ? '<div class="pad hint">' + esc(t('venHqs')) + ' ' + L.hq.map(function (h, i) { return esc(h.label || 'Referee HQ') + ' (' + h.x + ', ' + h.y + ')'; }).join('; ') + '</div>' : '') +
        '<div class="pad hint">' + esc(t('venSaveHint')) + '</div>');
  }
  function wireVenueEditor(root) {
    var d = VE.draft;
    var read = function () { d.name = $('venName').value.trim(); d.address = $('venAddr').value.trim(); d.lat = $('venLat').value; d.lon = $('venLon').value; };
    $('venBack').onclick = function () { VE.open = null; VE.draft = null; VE.msg = ''; renderSetup(); };
    var del = $('venDelete'); if (del) del.onclick = async function () { if (!window.confirm(t('venDeleteConfirm').replace('{name}', d.name))) return; var r = await sb.from('venues').delete().eq('id', VE.open); if (r.error) { VE.msg = r.error.message; renderSetup(); return; } VE.open = null; VE.draft = null; VEN.rows = null; MAPS.all = null; await loadVenues_(); renderSetup(); };
    $('venGeo').onclick = async function () { read(); if (!d.address) return; busy(true); try { var r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(d.address + ', Colorado')).then(function (x) { return x.json(); }); if (r && r[0]) { $('venLat').value = Number(r[0].lat).toFixed(5); $('venLon').value = Number(r[0].lon).toFixed(5); } else { VE.msg = t('venNotFound'); } } catch (e) { VE.msg = t('venNotFound'); } busy(false); if (VE.msg) { say('venMsg', VE.msg, 'bad'); VE.msg = ''; } };
    $('venSave').onclick = async function () {
      read(); if (!d.name) { say('venMsg', t('venNeedName'), 'bad'); return; }
      var row = { org_id: S.me.org_id, name: d.name, slug: FieldMap.slug(d.name), address: d.address || null, lat: d.lat === '' ? null : Number(d.lat), lon: d.lon === '' ? null : Number(d.lon), layout: d.layout ? Object.assign({}, d.layout, { name: d.name }) : null, updated_at: new Date().toISOString() };
      var r = VE.open ? await sb.from('venues').update(row).eq('id', VE.open) : await sb.from('venues').insert(row).select('id').single();
      if (r.error) { say('venMsg', r.error.message, 'bad'); return; }
      if (!VE.open && r.data) VE.open = r.data.id;
      VEN.rows = null; MAPS.all = null; await loadVenues_(); say('venMsg', t('evSaved'), 'good');
    };
    var st = $('venStartLayout'); if (st) st.onclick = function () { read(); d.layout = blankLayout(d.name); d.layout.fields.push({ id: '1', x: 100, y: 100, w: 110, h: 160, size: '11v11' }); renderSetup(); };
    var L = d.layout; if (!L) return;
    var preview = function () { var pv = $('venPreview'); if (!pv) return; var fm = FieldMap.render(pv, L, { onSelect: function (id) { VE.sel = L.fields.map(function (f) { return f.id; }).indexOf(id); renderSetup(); } }); if (VE.sel != null && L.fields[VE.sel]) fm.select(L.fields[VE.sel].id); };
    preview();
    root.querySelectorAll('[data-fx]').forEach(function (i) { i.onchange = function () { read(); var f = L.fields[Number(i.getAttribute('data-fx'))], k = i.getAttribute('data-k'); if (!f) return; f[k] = (k === 'id' || k === 'size') ? i.value.trim() : Number(i.value); preview(); }; });
    root.querySelectorAll('[data-fdup]').forEach(function (b) { b.onclick = function () { read(); var f = L.fields[Number(b.getAttribute('data-fdup'))]; var c = JSON.parse(JSON.stringify(f)); c.x = f.x + f.w + 12; c.id = String(f.id).replace(/(\d+)/, function (m) { return String(Number(m) + 1); }); L.fields.splice(Number(b.getAttribute('data-fdup')) + 1, 0, c); renderSetup(); }; });
    root.querySelectorAll('[data-fdel]').forEach(function (b) { b.onclick = function () { read(); L.fields.splice(Number(b.getAttribute('data-fdel')), 1); VE.sel = null; renderSetup(); }; });
    $('venAddField').onclick = function () { read(); var last = L.fields[L.fields.length - 1]; L.fields.push(last ? { id: String(L.fields.length + 1), x: last.x, y: last.y + last.h + 12, w: last.w, h: last.h, size: last.size } : { id: '1', x: 100, y: 100, w: 110, h: 160, size: '11v11' }); renderSetup(); };
    $('venAddHq').onclick = function () { read(); var lbl = window.prompt(t('venHqLabel'), 'Referee HQ'); if (lbl == null) return; L.hq = L.hq || []; L.hq.push({ x: 520, y: 40, w: 120, h: 42, label: lbl }); renderSetup(); };
    $('venAddRoad').onclick = function () { read(); var lbl = window.prompt(t('venRoadLabel'), ''); if (lbl == null) return; L.roads = L.roads || []; L.roads.push({ x: 60, y: 12, w: 1080, h: 22 }); if (lbl) { L.labels = L.labels || []; L.labels.push({ x: 600, y: 28, t: lbl, k: 'parking' }); } renderSetup(); };
  }
  // ── Sessions: fitness tests, classes, clinics ────────────────────
  var SES = { list: [], past: [], mine: [], counts: {}, open: null, roster: [], form: null, badge: null, pacerRun: 0 };
  function runsSessions() { return iCan('setup') || iCan('setup_events') || iCan('review'); }
  // FIFA standards Colorado runs to. National = men's international, Regional = women's international,
  // Regional category 3 = women's category 3 for referees the Referee Department sets there.
  // CODA is the assistant referee change-of-direction test. Premium pay: sprints within PREMIUM_PLUS
  // of the standard and more than half the interval (PREMIUM_RUNS of 40). The Regional
  // rows are Colorado's results sheets of 20 October 2026: men 6.4 / 17 / 20, women 6.6 / 17 / 24.
  var FIT = { national: { rsa: 6.0, run: 15, walk: 18, coda: 10.0 }, regional: { rsa: 6.4, run: 17, walk: 20, coda: 11.0 }, regional3: { rsa: 6.6, run: 17, walk: 24, coda: 11.0 } };
  var PREMIUM_PLUS = 0.4, PREMIUM_RUNS = 21, INTERVAL_RUNS = 40;
  var FIT_WAIVER_URL = 'https://www.emailmeform.com/builder/form/93yTc7L8112iaafnM6';
  function stdKey(x) { return FIT[x && x.standard] ? x.standard : 'national'; }
  function fitStd(x) { return FIT[stdKey(x)]; }
  function stdLine(x) { var f = fitStd(x); return t('fitStd.' + stdKey(x)) + ': ' + t('fitStdLine').replace('{rsa}', f.rsa.toFixed(1)).replace('{run}', f.run).replace('{walk}', f.walk); }
  var SES_BASE = 'id,kind,title,date,start_time,end_time,venue,address,capacity,open_to,notes,active,standard,fee_cents,video_url';
  var SES_SEL = SES_BASE + ',checkin_open,earns_title';
  // sessions is read column by column (143 shields the join code), so a
  // column the database has not granted yet refuses the WHOLE read. When
  // that happens, read the long-standing columns instead: sign-up keeps
  // working and only the newest feature waits for its grant.
  function sesQuery(make) { return make(SES_SEL).then(function (r) { return r && r.error ? make(SES_BASE) : r; }); }
  // The Advanced Referee Academy seal (195): a title earned by attending a session that carries it.
  var ACAD_LABEL = 'Advanced Referee Academy';
  function sealHtml() { return '<span class="sealbadge"><img src="assets/academy-seal.png" alt="" width="56" height="56"><span><b>' + esc(t('sealTitle')) + '</b><br><span class="hint">' + esc(t('sealSub')) + '</span></span></span>'; }
  function titlePills(list) {
    var seal = (list || []).some(function (x) { return x.label === ACAD_LABEL; });
    return (seal ? '<div style="margin-top:8px">' + sealHtml() + '</div>' : '') + (list || []).filter(function (x) { return x.label !== ACAD_LABEL; }).map(function (x) { return '<span class="pill' + (x.source === 'manual' ? ' ok' : '') + '" style="margin:4px 4px 0 0">' + esc(x.label) + '</span>'; }).join('');
  }
  // ── Payments (Stripe collections; free stays free) ───────────────
  var FEES = { loaded: false, eval: {} };
  async function loadFees_() {
    if (FEES.loaded) return;
    try {
      var r = await sb.from('fees').select('kind,purpose,amount_cents,active').eq('active', true);
      FEES.eval = {};
      (r.data || []).forEach(function (f) { if (f.kind === 'evaluation' && f.amount_cents > 0) FEES.eval[f.purpose] = f.amount_cents; });
      FEES.loaded = true;
    } catch (e) {}
  }
  function money(c) { return '$' + (c % 100 === 0 ? String(c / 100) : (c / 100).toFixed(2)); }
  function evalFeeKey(p) {
    if (p === 'upgrade_regional') return 'regional';
    if (p === 'upgrade_national') return 'national';
    if (p === 'maintenance') {
      var nat = (S.me.titles || []).some(function (x) { return /^(national|fifa) referee$/i.test(String(x.label || '').trim()); });
      return nat ? 'national' : 'regional';
    }
    return p;
  }
  async function payStart(body, msgId) {
    try {
      var r = await sb.functions.invoke('stripe-checkout', { body: body });
      if (r.data && r.data.url) { location.href = r.data.url; return true; }
      var m = r.data && r.data.error;
      if (!m && r.error && r.error.context && r.error.context.json) { try { m = (await r.error.context.json()).error; } catch (e) {} }
      say(msgId, m || t('payFailed'), 'bad');
    } catch (e) { say(msgId, t('payFailed'), 'bad'); }
    return false;
  }
  async function loadSessions_() {
    var today = todayStr(), back = new Date(Date.now() - 120 * 86400000);
    var r = await Promise.all([
      sesQuery(function (sel) { return sb.from('sessions').select(sel).gte('date', today).eq('active', true).order('date').order('start_time'); }),
      sb.from('session_signups').select('id,session_id,status,result,checked_in_at').eq('person_id', S.me.person_id),
      sb.rpc('session_counts'),
      sb.from('session_signups').select('status,sessions!inner(kind,date,standard)').eq('person_id', S.me.person_id).eq('status', 'passed').eq('sessions.kind', 'fitness').gte('sessions.date', today.slice(0, 4) + '-01-01'),
      sb.from('licenses').select('license,season,expiration_date').eq('person_id', S.me.person_id).order('season', { ascending: false }),
      runsSessions() ? sesQuery(function (sel) { return sb.from('sessions').select(sel).lt('date', today).gte('date', todayStr(back)).order('date', { ascending: false }); }) : Promise.resolve({ data: [] }),
      sb.from('payments').select('id,kind,session_id,amount_cents,status,created_at').eq('person_id', S.me.person_id).eq('kind', 'session').in('status', ['paid', 'refunded']).order('created_at', { ascending: false }).limit(50),
      // Canceled and still ahead: only whoever runs sessions sees them, to reopen.
      runsSessions() ? sesQuery(function (sel) { return sb.from('sessions').select(sel).gte('date', today).eq('active', false).order('date'); }) : Promise.resolve({ data: [] })
    ]);
    SES.off = (r[7] && r[7].data) || [];
    REFS.myPays = (r[6] && r[6].data) || [];
    // Titles of paid sessions that are no longer in the list, for their refund lines.
    REFS.titles = {};
    var inList = {}; SES.list.forEach(function (x) { inList[String(x.id)] = 1; });
    var gone = REFS.myPays.map(function (p) { return p.session_id; }).filter(function (id, i, a) { return id && !inList[String(id)] && a.indexOf(id) === i; });
    if (gone.length) { try { var tq = await sb.from('sessions').select('id,title').in('id', gone); (tq.data || []).forEach(function (x) { REFS.titles[String(x.id)] = x.title; }); } catch (e) {} }
    if (REFS.myPays.length || ((iCan('setup') || iCan('payments')) && !financeOnly())) await loadRefunds();
    SES.list = r[0].data || []; SES.mine = r[1].data || []; SES.past = r[5].data || [];
    SES.lics = (r[4] && r[4].data) || [];
    SES.season = SES.lics[0] ? Number(SES.lics[0].season) : null;
    SES.counts = {}; (r[2].data || []).forEach(function (c) { SES.counts[String(c.session_id)] = Number(c.signed); });
    SES.badge = ((r[3] && r[3].data) || []).map(function (x) { return x.sessions; }).filter(Boolean).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0] || null;
  }
  function fitBadgeHtml(f) { return f ? '<span class="pill ok fitbadge">' + esc(t('fitBadge').replace('{std}', t('fitStd.' + stdKey(f))).replace('{date}', dayLong(f.date))) + '</span>' : ''; }
  function mySignup(sid) { return SES.mine.filter(function (x) { return String(x.session_id) === String(sid); })[0]; }
  function sessionLine(x) { return esc(dayLong(x.date)) + (x.start_time ? ', ' + esc(hhmm(x.start_time)) + (x.end_time ? ' ' + esc(t('timeTo')) + ' ' + esc(hhmm(x.end_time)) : '') : '') + (x.venue ? ', ' + esc(x.venue) : ''); }
  // The bulletin that announces a session is written from the session, so
  // each phone can show it in its own language and an edited session
  // never leaves an old date on Your day.
  function sesBulText(x, lang) {
    var keep = S.lang; S.lang = lang || keep;
    try {
      return { title: t('sesKind.' + x.kind) + ': ' + x.title,
        body: t('sesBulletinBody').replace('{when}', sessionLine(x).replace(/&#39;/g, "'").replace(/&amp;/g, '&')) + (x.kind === 'fitness' ? ' ' + stdLine(x) + '. ' + t('fitWaiverBulletin') : '') };
    } finally { S.lang = keep; }
  }
  function sesBulAuto(body) {
    var b = String(body || '');
    return ['en', 'es'].some(function (l) { var lead = String((L[l] || {}).sesBulletinBody || '').split('{when}')[0]; return !!lead && b.indexOf(lead) === 0; });
  }
  function monthLocal(name) {
    var i = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'].indexOf(String(name || '').toLowerCase());
    if (i < 0) return name || '';
    var m = new Date(2024, i, 15).toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'long' });
    return m.charAt(0).toUpperCase() + m.slice(1);
  }
  function sessionById(id) { return SES.list.concat(SES.past, SES.off || []).filter(function (y) { return y.id === id; })[0]; }
  // Take down the bulletin the Hub wrote for a session. False when one is
  // still up: some people who run sessions may not touch bulletins.
  async function sesBulClear(x) {
    var r = await sb.from('announcements').select('id,body').in('title', [sesBulText(x, 'en').title, sesBulText(x, 'es').title]).eq('active', true).eq('end_date', x.date);
    var own = ((r && r.data) || []).filter(function (b) { return sesBulAuto(b.body); });
    var ok = !!r && !r.error;
    for (var i = 0; i < own.length; i++) { var c = await sb.rpc('clear_bulletin', { p_id: own[i].id }); if (!c || c.error || !c.data || c.data.ok === false) ok = false; }
    return ok;
  }

  // ── Verdicts. The test is two parts (three for assistant referees); every part must pass.
  // Sprints: 'pass', 'fail', 'seventh' (one miss, 7th still to run) or '' (not finished).
  function rsaVerdict(times, std) {
    var six = (times || []).slice(0, 6), miss = 0, done = 0;
    six.forEach(function (v) { if (v != null && v !== '') { done++; if (Number(v) > std) miss++; } });
    if (miss >= 2) return 'fail';
    if (done < 6) return '';
    if (miss === 0) return 'pass';
    var s7 = (times || [])[6];
    if (s7 == null || s7 === '') return 'seventh';
    return Number(s7) > std ? 'fail' : 'pass';
  }
  // Interval: 'fail' once a run put them out, 'pass' once all runs are done, '' while running or not run.
  function intervalVerdict(r) { if (r.interval_fail_run) return 'fail'; if ((r.interval_runs || 0) >= INTERVAL_RUNS) return 'pass'; return ''; }
  // CODA: only counts when a time is entered. Two failed trials is a fail; one good trial passes.
  function codaVerdict(times, std) {
    var tr = (times || []).filter(function (v) { return v != null && v !== ''; });
    if (!tr.length) return 'none';
    if (tr.some(function (v) { return Number(v) <= std; })) return 'pass';
    return tr.length >= 2 ? 'fail' : '';
  }
  // Premium pay: every sprint within the extra margin and enough interval laps, when the full test was not passed.
  function premiumOk(r, std) {
    var six = (r.rsa || []).slice(0, 6); if (six.length < 6 || six.some(function (v) { return v == null || v === ''; })) return false;
    if (six.some(function (v) { return Number(v) > std.rsa + PREMIUM_PLUS; })) return false;
    var runs = r.interval_fail_run ? r.interval_fail_run - 1 : (r.interval_runs || 0);
    return runs >= PREMIUM_RUNS;
  }
  // Overall: passed | failed | premium | signed (incomplete) | no_show | waitlist | withdrawn
  function fitOverall(r, std) {
    if (r.status === 'no_show' || r.status === 'withdrawn' || r.status === 'waitlist') return r.status;
    var a = rsaVerdict(r.rsa, std.rsa), b = intervalVerdict(r), c = codaVerdict(r.coda, std.coda);
    if (a === 'fail' || b === 'fail' || c === 'fail') return premiumOk(r, std) ? 'premium' : 'failed';
    if (a === 'pass' && b === 'pass' && c !== '') return 'passed';
    return 'signed';
  }
  function fitWord(k) { return k === 'passed' ? t('sesPassed') : k === 'failed' ? t('sesFailed') : k === 'premium' ? t('fitPremium') : k === 'no_show' ? t('sesNoShow') : k === 'waitlist' ? t('sesWaitlisted') : k === 'signed' ? t('fitIncomplete') : ''; }

  // ── The sign-up card on Your day: upcoming sessions a referee may join. Fitness needs the waiver first.
  // Re-register: from September the coming year is the one that matters. Shown until a licence for it is on file.
  var LC_URL = 'https://learning.ussoccer.com/';
  // Every licence the person holds, from its newest record: registered
  // for the target year, still good but not yet renewed, or expired.
  function myLicenses() {
    var d = new Date(), target = d.getMonth() >= 8 ? d.getFullYear() + 1 : d.getFullYear(), today = todayStr(), seen = {}, out = [];
    (SES.lics || []).forEach(function (l) {
      var name = l.license || t('regLicense'), k = name.toLowerCase(); if (seen[k]) return; seen[k] = 1;
      var season = Number(l.season) || 0, exp = l.expiration_date || (season ? season + '-12-31' : '');
      out.push({ license: name, exp: exp, state: (season >= target || (exp && exp >= target + '-01-01')) ? 'ok' : (exp && exp >= today) ? 'due' : 'out' });
    });
    // A licence replaced by a higher one in the same track cannot be renewed
    // and is not asked for: a National Referee Coach is not told to renew
    // Referee Coach, a Regional Referee is not shown an old Grassroots one.
    var track = function (n) { n = n.toLowerCase(); return /futsal/.test(n) ? 'futsal' : /coach/.test(n) ? 'coach' : /assign/.test(n) ? 'assignor' : /mentor/.test(n) ? 'mentor' : /instructor|educator/.test(n) ? 'instructor' : /referee/.test(n) ? 'referee' : n; };
    var rank = function (n) { n = n.toLowerCase(); return /national|professional|\bpro\b|fifa/.test(n) ? 3 : /regional/.test(n) ? 2 : 1; };
    out = out.filter(function (l) {
      return l.state === 'ok' || !out.some(function (k) { return k !== l && k.state !== 'out' && track(k.license) === track(l.license) && rank(k.license) > rank(l.license); });
    });
    var ord = { due: 0, out: 1, ok: 2 };
    out.sort(function (a, b) { return ord[a.state] - ord[b.state] || (a.license < b.license ? -1 : 1); });
    return { target: target, list: out };
  }
  function reregisterHtml() {
    var m = myLicenses(), y = m.target; if (!m.list.length) return '';
    var due = m.list.filter(function (x) { return x.state === 'due'; }).length, ok = m.list.filter(function (x) { return x.state === 'ok'; }).length;
    var act = m.list.length - ok;
    var row = function (x) {
      var sub = x.state === 'ok' ? (x.exp ? t('certValidTo').replace('{d}', dayYear(x.exp)) : '') : x.state === 'due' ? t('regSubDue').replace('{d}', dayYear(x.exp)).replace('{y}', y) : (x.exp ? t('certLapsed').replace('{d}', dayYear(x.exp)) : '');
      return '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line)"><span>' + esc(x.license) + (sub ? '<br><span class="hint">' + esc(sub) + '</span>' : '') + '</span><span class="pill ' + (x.state === 'ok' ? 'ok' : x.state === 'due' ? 'due' : 'bad') + '" style="flex:none">' + esc(t('regSt.' + x.state).replace('{y}', y)) + '</span></div>';
    };
    if (!act) return fold('lic', t('regMineTitle').replace('{y}', y), '', '<div class="card" id="regCard" style="gap:6px">' + m.list.map(row).join('') + '<div class="hint">' + esc(t('regAsOf')) + '</div></div>', false);
    return '<div class="card" id="regCard" style="gap:6px' + (due || !ok ? ';border-color:var(--red)' : '') + '"><b>' + esc(t('regMineTitle').replace('{y}', y)) + '</b>' +
      '<div class="hint">' + esc(t(due ? 'regBody' : 'regBodyOut').replace('{y}', y).replace('{prev}', y - 1)) + '</div>' +
      m.list.map(row).join('') +
      '<a class="btn primary" style="margin-top:6px" href="' + LC_URL + '" target="_blank" rel="noopener">' + esc(t('regGo')) + '</a>' +
      '<div class="hint">' + esc(t('regAsOf')) + '</div></div>';
  }
  // Self check-in (194): when staff have opened check-in for a session,
  // each person types the code from the room on their own phone. The
  // database checks the code; it never reaches the phone.
  function sesCheckinHtml(x, me) {
    if (me && me.checked_in_at) return '<br><span class="pill ok" style="margin-top:6px">' + esc(t('sesCheckedIn')) + '</span>';
    if (!x.checkin_open) return '';
    return '<div class="no-print" style="margin-top:8px;display:flex;gap:6px;align-items:center"><label class="sr" for="sesCk' + x.id + '">' + esc(t('sesCheckinCode')) + '</label>' +
      '<input id="sesCk' + x.id + '" data-ses-code="' + x.id + '" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="' + esc(t('sesCheckinCode')) + '" style="font:inherit;flex:1;min-width:0;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
      '<button class="btn primary small" data-ses-checkin="' + x.id + '">' + esc(t('sesCheckin')) + '</button></div>';
  }
  function signupCardHtml() {
    var list = SES.list.filter(function (x) { return x.open_to !== 'invite' || mySignup(x.id) || myPayFor(x.id); });
    if (!list.length && refundOrphansHtml(list)) return fold('signup', t('sesTitle'), '', '<div class="pad" style="display:flex;flex-direction:column;gap:14px;padding-top:4px;padding-bottom:12px">' + fitBadgeHtml(SES.badge) + refundOrphansHtml(list) + '<div class="msg" id="sesMsg" hidden></div></div>', false);
    if (!list.length) return (SES.badge ? '<div class="card" style="gap:8px;border-color:var(--gold)">' + fitBadgeHtml(SES.badge) + '</div>' : '');
    // Compact like the premium fold: one line, closed until the referee taps it,
    // the whole sign-up flow inside. The passed badge rides along in the body.
    var inner = '<div class="pad" style="display:flex;flex-direction:column;gap:14px;padding-top:4px;padding-bottom:12px">' + fitBadgeHtml(SES.badge) + list.map(function (x) {
      var me = mySignup(x.id), n = SES.counts[String(x.id)] || 0, full = x.capacity && n >= x.capacity && !me, fit = x.kind === 'fitness';
      var payLbl = x.fee_cents > 0 ? t('sesPayJoin').replace('{amt}', money(x.fee_cents)) : t('sesSignUp');
      var state = me ? (me.status === 'passed' ? (fit ? t('sesPassed') : t('sesAttended')) : me.status === 'failed' ? t('sesFailed') : me.status === 'premium' ? t('fitPremium') : me.status === 'no_show' ? t('sesNoShow') : me.status === 'waitlist' ? t('sesWaitlisted') : t('sesIn')) : (full ? t('sesFull') : (x.capacity ? t('sesSpots').replace('{n}', x.capacity - n) : ''));
      var held = myPayFor(x.id), heldPaid = !!(held && held.status === 'paid');
      var join = !me && !full && !heldPaid ? (fit ? '<div class="no-print" style="margin-top:8px"><a class="chip-btn small" style="display:inline-block;text-decoration:none" href="' + FIT_WAIVER_URL + '" target="_blank" rel="noopener">' + esc(t('fitWaiverOpen')) + '</a><label style="display:flex;gap:10px;align-items:flex-start;min-height:44px;margin-top:6px"><input type="checkbox" data-waiver="' + x.id + '" style="width:22px;height:22px;flex:none;margin-top:2px"> <span class="hint">' + esc(t('fitWaiverConfirm')) + '</span></label><button class="btn primary small" data-ses-in="' + x.id + '" disabled>' + esc(payLbl) + '</button></div>' : '<div style="margin-top:8px"><button class="btn primary small" data-ses-in="' + x.id + '">' + esc(payLbl) + '</button></div>') : '';
      return '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div style="flex:1"><b>' + esc(t('sesKind.' + x.kind)) + ': ' + esc(x.title) + '</b><br><span class="hint">' + sessionLine(x) + (state ? '. ' + esc(state) : '') + '</span>' + (x.notes ? '<br><span class="hint">' + esc(x.notes) + '</span>' : '') +
        (x.video_url && (me || runsSessions()) ? '<br><a class="chip-btn small" style="display:inline-block;margin-top:6px;text-decoration:none" href="' + esc(x.video_url) + '" target="_blank" rel="noopener">' + esc(t('sesVideoOpen')) + '</a>' : '') +
        (fit ? '<br><span class="hint">' + esc(stdLine(x)) + '</span><br><a href="fitness.html" class="chip-btn small" style="display:inline-block;margin-top:6px;text-decoration:none">' + esc(t('fitOpen')) + '</a>' : '') + join + sesCheckinHtml(x, me) + refundLineHtml(x, me) + '</div>' +
        (me && ['signed', 'waitlist'].indexOf(me.status) >= 0 ? '<button class="btn outline small" data-ses-out="' + me.id + '"' + (x.fee_cents > 0 ? ' data-paid="1"' : '') + '>' + esc(t('sesWithdraw')) + '</button>' : '') + '</div>';
    }).join('') + refundOrphansHtml(list) + '<div class="msg" id="sesMsg" hidden></div></div>';
    return fold('signup', t('sesTitle'), list.length, inner, false);
  }
  function wireSignup(root) {
    root.querySelectorAll('[data-waiver]').forEach(function (c) { c.onchange = function () { var b = root.querySelector('[data-ses-in="' + c.getAttribute('data-waiver') + '"]'); if (b) b.disabled = !c.checked; }; });
    root.querySelectorAll('[data-ses-in]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true; var sid = parseInt(b.getAttribute('data-ses-in'), 10), x = SES.list.filter(function (y) { return y.id === sid; })[0];
      // A by-invitation session asks for its registration code; the code
      // never reaches the phone, the database checks it (143).
      if (x && x.open_to === 'code') {
        var code = window.prompt(t('sesCodeAsk'), '');
        if (code === null || !String(code).trim()) { b.disabled = false; return; }
        if (x.fee_cents > 0) {
          var ok0 = await sb.rpc('session_code_ok', { p_session: sid, p_code: String(code).trim() });
          if (ok0.error || !ok0.data) { b.disabled = false; say('sesMsg', t('sesCodeBad'), 'bad'); return; }
          var paid1 = await payStart({ kind: 'session', id: sid, waiver: x.kind === 'fitness', code: String(code).trim() }, 'sesMsg'); if (!paid1) b.disabled = false; return;
        }
        var rj = await sb.rpc('session_join', { p_session: sid, p_code: String(code).trim(), p_waiver: x.kind === 'fitness' });
        if (rj.error) { b.disabled = false; say('sesMsg', /wrong code/i.test(rj.error.message || '') ? t('sesCodeBad') : rj.error.message, 'bad'); return; }
        await loadSessions_(); renderDay(); return;
      }
      if (x && x.fee_cents > 0) { var paid = await payStart({ kind: 'session', id: sid, waiver: x.kind === 'fitness' }, 'sesMsg'); if (!paid) b.disabled = false; return; }
      var n = SES.counts[String(sid)] || 0, status = x && x.capacity && n >= x.capacity ? 'waitlist' : 'signed';
      var row = { org_id: S.me.org_id, session_id: sid, person_id: S.me.person_id, name: S.me.first_name + ' ' + S.me.last_name, status: status };
      if (x && x.kind === 'fitness') row.waiver_at = new Date().toISOString();
      var r = await sb.from('session_signups').insert(row);
      if (r.error) { b.disabled = false; say('sesMsg', r.error.message, 'bad'); return; }
      await loadSessions_(); renderDay();
    }; });
    root.querySelectorAll('[data-ses-checkin]').forEach(function (b) { b.onclick = async function () {
      var sid = parseInt(b.getAttribute('data-ses-checkin'), 10), inp = root.querySelector('[data-ses-code="' + sid + '"]'), code = inp ? inp.value.trim() : '';
      if (!code) { if (inp) inp.focus(); return; }
      b.disabled = true;
      var r = await sb.rpc('session_checkin', { p_session: sid, p_code: code });
      if (r.error) { b.disabled = false; say('sesMsg', /wrong code/i.test(r.error.message || '') ? t('sesCheckinBad') : /not open/i.test(r.error.message || '') ? t('sesCheckinClosed') : r.error.message, 'bad'); return; }
      await loadSessions_(); renderDay();
    }; });
    var redraw = function () { FOLD.signup = true; var sl = $('sessionsLine'); if (sl) { sl.innerHTML = signupCardHtml(); wireSignup(sl); } };
    root.querySelectorAll('[data-ref-ask]').forEach(function (b) { b.onclick = function () { REFS.ask = parseInt(b.getAttribute('data-ref-ask'), 10); redraw(); var ta = $('refReason'); if (ta) ta.focus(); }; });
    root.querySelectorAll('[data-ref-cancel]').forEach(function (b) { b.onclick = function () { REFS.ask = null; redraw(); }; });
    root.querySelectorAll('[data-ref-send]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var r = null; try { r = await sb.rpc('refund_request', { p_payment: parseInt(b.getAttribute('data-ref-send'), 10), p_reason: ($('refReason') || {}).value || '' }); } catch (e) { r = { error: e }; }
      if (r.error || !(r.data && r.data.ok)) { b.disabled = false; say('sesMsg', refErrWords(r), 'bad'); return; }
      REFS.ask = null; await loadRefunds(); redraw();
    }; });
    root.querySelectorAll('[data-ses-out]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t(b.getAttribute('data-paid') ? (REFS.on ? 'sesWithdrawPaidAsk' : 'sesWithdrawPaid') : 'sesWithdrawConfirm'))) return;
      b.disabled = true;
      var r = await sb.from('session_signups').delete().eq('id', parseInt(b.getAttribute('data-ses-out'), 10));
      if (r.error) { b.disabled = false; say('sesMsg', r.error.message, 'bad'); return; }
      await loadSessions_(); renderDay();
    }; });
  }

  // ── The results sheet for a fitness test: three parts on one page, one verdict per referee.
  function fitSheetHtml(x, roster) {
    var std = fitStd(x), live = roster.filter(function (r) { return r.status !== 'withdrawn'; });
    if (!live.length) return '<div class="card"><div class="hint">' + esc(t('sesNobody')) + '</div></div>';
    var num = function (cls, attrs, val, extra) { return '<input type="number" inputmode="decimal" class="fit-t' + (cls ? ' ' + cls : '') + '" ' + attrs + ' value="' + (val == null ? '' : esc(val)) + '"' + (extra || '') + '>'; };
    var th = function (l, n) { return '<th' + (n ? ' class="n"' : '') + '>' + esc(l) + '</th>'; };
    var rowHead = function (r) { return '<td class="n">' + num('', 'min="1" max="999" step="1" data-fit-bib="' + r.id + '" aria-label="' + esc(t('fitBib')) + '"', r.bib) + '</td><td><b>' + refLink(r.name) + '</b>' + (r.waiver_at ? '' : '<div class="hint" style="color:var(--badtext)">' + esc(t('fitNoWaiver')) + '</div>') + '</td>'; };
    // Part 1: sprints
    var rows1 = live.map(function (r) {
      var times = r.rsa || [], v = rsaVerdict(times, std.rsa), off = r.status === 'no_show';
      var cell = function (i) { var val = times[i], bad = val != null && val !== '' && Number(val) > std.rsa; return '<td class="n">' + num(bad ? 'bad' : '', 'step="0.01" min="3" max="20" data-fit-rsa="' + r.id + '" data-i="' + i + '" aria-label="' + esc(t('fitSprint')) + ' ' + (i + 1) + '"', val, off ? ' disabled' : '') + '</td>'; };
      var seventh = v === 'seventh' || (times[6] != null && times[6] !== '') ? cell(6) : '<td class="n hint">' + (v === 'fail' ? esc(t('fitTwoMisses')) : '') + '</td>';
      return '<tr>' + rowHead(r) + [0, 1, 2, 3, 4, 5].map(cell).join('') + seventh + '<td class="n ' + (v === 'pass' ? 'good' : v === 'fail' ? 'bad' : '') + '"><b>' + esc(v === 'pass' ? t('fitPass') : v === 'fail' ? t('fitFail') : v === 'seventh' ? t('fitSeventh') : '') + '</b></td></tr>';
    }).join('');
    var part1 = '<div class="disp h2 print-keep">' + esc(t('fitPart1')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('fitPart1Hint').replace('{rsa}', std.rsa.toFixed(1))) + '</div>' +
      '<div class="pad" style="padding-top:6px;overflow-x:auto"><table class="dt fit"><thead><tr>' + th(t('fitBib'), 1) + th(t('fitName')) + [1, 2, 3, 4, 5, 6].map(function (i) { return th(t('fitSprint') + ' ' + i, 1); }).join('') + th(t('fitSeventhCol'), 1) + th(t('fitRsa'), 1) + '</tr></thead><tbody>' + rows1 + '</tbody></table></div>';
    // Part 2: interval, run by run, with the pacer on this phone
    var P = window.Pacer ? Pacer.state : { on: false, run: 0, phase: 'rest', left: 0 };
    var cur = P.on ? P.run : SES.pacerRun;
    var pacer = '<div class="card no-print pacer" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:8px"><div><b>' + esc(t('fitPacer')) + '</b><div class="hint">' + esc(t('fitPacerHint').replace('{run}', std.run).replace('{walk}', std.walk)) + '</div><div class="phase ' + (P.phase === 'run' ? 'run' : P.phase === 'walk' ? 'walk' : 'rest') + '" id="pcPhase">' + esc(P.on ? (P.phase === 'ready' ? t('fitReady') + ' ' + P.left : P.phase === 'run' ? t('fitRun') + ' ' + P.left : t('fitWalk') + ' ' + P.left) : t('fitRunNow')) + '</div></div><div style="text-align:right"><div class="big" id="pcCount">' + cur + '</div><div class="hint">' + esc(t('fitOfRuns').replace('{n}', INTERVAL_RUNS)) + '</div></div></div>' +
      '<div class="actions" style="padding:0">' + (P.on ? '<button class="btn outline" id="pcStop">' + esc(t('fitStop')) + '</button>' : '<button class="btn primary" id="pcStart">' + esc(t('fitStart')) + '</button><button class="chip-btn" id="pcMinus" aria-label="-">&minus;</button><button class="chip-btn" id="pcPlus" aria-label="+">+</button>') + '</div>' +
      '<div class="hint">' + esc(t('fitPacerHow')) + '</div></div>';
    var rows2 = live.map(function (r) {
      var off = r.status === 'no_show', v = intervalVerdict(r), out = !!r.interval_fail_run;
      return '<tr>' + rowHead(r) +
        '<td class="n">' + num(r.interval_warn_run ? 'warnd' : '', 'step="1" min="1" max="' + INTERVAL_RUNS + '" data-fit-warn-run="' + r.id + '" aria-label="' + esc(t('fitWarnRun')) + '"', r.interval_warn_run, off ? ' disabled' : '') + '</td>' +
        '<td class="n">' + num(out ? 'bad' : '', 'step="1" min="1" max="' + INTERVAL_RUNS + '" data-fit-fail-run="' + r.id + '" aria-label="' + esc(t('fitOutRun')) + '"', r.interval_fail_run, off ? ' disabled' : '') + '</td>' +
        '<td class="n">' + num('', 'step="1" min="0" max="' + INTERVAL_RUNS + '" data-fit-runs="' + r.id + '" aria-label="' + esc(t('fitRunsDone')) + '"', r.interval_runs, off || out ? ' disabled' : '') + '</td>' +
        '<td class="no-print"><div class="chips" style="flex-wrap:nowrap">' + (off || out ? '' : '<button class="chip-btn small warn" data-fit-warn="' + r.id + '">' + esc(t('fitWarn')) + '</button><button class="chip-btn small" data-fit-out="' + r.id + '">' + esc(t('fitOut')) + '</button>' + (v === 'pass' ? '' : '<button class="chip-btn small" data-fit-done="' + r.id + '">' + esc(t('fitFinished')) + '</button>')) + '</div></td>' +
        '<td class="n ' + (v === 'pass' ? 'good' : v === 'fail' ? 'bad' : '') + '"><b>' + esc(v === 'pass' ? t('fitPass') : v === 'fail' ? t('fitFail') : '') + '</b></td></tr>';
    }).join('');
    var part2 = '<div class="disp h2 print-keep">' + esc(t('fitPart2')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('fitPart2Hint')) + '</div>' + pacer +
      '<div class="pad" style="padding-top:6px;overflow-x:auto"><table class="dt fit"><thead><tr>' + th(t('fitBib'), 1) + th(t('fitName')) + th(t('fitWarnRun'), 1) + th(t('fitOutRun'), 1) + th(t('fitRunsDone'), 1) + '<th class="no-print"></th>' + th(t('fitInterval'), 1) + '</tr></thead><tbody>' + rows2 + '</tbody></table></div>' +
      '<div class="actions no-print"><button class="btn outline small" id="fitAllDone">' + esc(t('fitAllDone')) + '</button></div>';
    // Part 3: CODA for assistant referees, only when used
    var anyCoda = live.some(function (r) { return (r.coda || []).some(function (v) { return v != null && v !== ''; }); });
    var rows3 = live.map(function (r) {
      var times = r.coda || [], v = codaVerdict(times, std.coda), off = r.status === 'no_show';
      var cell = function (i) { var val = times[i], bad = val != null && val !== '' && Number(val) > std.coda; return '<td class="n">' + num(bad ? 'bad' : '', 'step="0.01" min="5" max="30" data-fit-coda="' + r.id + '" data-i="' + i + '" aria-label="' + esc(t('fitTrial')) + ' ' + (i + 1) + '"', val, off ? ' disabled' : '') + '</td>'; };
      return '<tr>' + rowHead(r) + cell(0) + cell(1) + '<td class="n ' + (v === 'pass' ? 'good' : v === 'fail' ? 'bad' : '') + '"><b>' + esc(v === 'pass' ? t('fitPass') : v === 'fail' ? t('fitFail') : '') + '</b></td></tr>';
    }).join('');
    var part3 = fold('fitcoda', t('fitPart3'), anyCoda ? live.filter(function (r) { return codaVerdict(r.coda, std.coda) !== 'none'; }).length : '', '<div class="pad hint" style="padding-top:0">' + esc(t('fitPart3Hint').replace('{coda}', std.coda.toFixed(1))) + '</div><div class="pad" style="padding-top:6px;overflow-x:auto"><table class="dt fit"><thead><tr>' + th(t('fitBib'), 1) + th(t('fitName')) + th(t('fitTrial') + ' 1', 1) + th(t('fitTrial') + ' 2', 1) + th(t('fitCoda'), 1) + '</tr></thead><tbody>' + rows3 + '</tbody></table></div>', anyCoda);
    // Results
    var rows4 = live.map(function (r) {
      var ov = fitOverall(r, std), off = r.status === 'no_show', a = rsaVerdict(r.rsa, std.rsa), b = intervalVerdict(r), c = codaVerdict(r.coda, std.coda);
      var pf = function (v) { return v === 'pass' ? t('fitPass') : v === 'fail' ? t('fitFail') : v === 'none' ? '' : t('fitIncomplete'); };
      return '<tr class="' + esc(ov) + '"><td class="n">' + (r.bib == null ? '' : r.bib) + '</td><td><b>' + esc(r.name) + '</b></td><td class="n">' + esc(pf(a)) + '</td><td class="n">' + esc(pf(b)) + '</td><td class="n">' + esc(pf(c)) + '</td><td class="n"><b>' + esc(fitWord(ov)) + '</b></td>' +
        '<td class="no-print"><div class="chips" style="flex-wrap:nowrap"><button class="chip-btn small' + (off ? ' on' : '') + '" data-fit-ns="' + r.id + '">' + esc(t('sesMarkNoShow')) + '</button><button class="chip-btn small" data-fit-drop="' + r.id + '">' + esc(t('fitRemove')) + '</button></div></td></tr>';
    }).join('');
    var counts = {}; live.forEach(function (r) { var k = fitOverall(r, std); counts[k] = (counts[k] || 0) + 1; });
    var part4 = '<div class="disp h2 print-keep">' + esc(t('fitResults')) + '</div><div class="pad" style="padding-top:6px;overflow-x:auto"><table class="dt fit"><thead><tr>' + th(t('fitBib'), 1) + th(t('fitName')) + th(t('fitRsa'), 1) + th(t('fitInterval'), 1) + th(t('fitCoda'), 1) + th(t('fitResult'), 1) + '<th class="no-print"></th></tr></thead><tbody>' + rows4 + '</tbody></table></div>' +
      '<div class="pad hint" style="padding-top:6px">' + ['passed', 'premium', 'failed', 'signed', 'no_show'].filter(function (k) { return counts[k]; }).map(function (k) { return counts[k] + ' ' + fitWord(k).toLowerCase(); }).join(', ') + '</div>';
    return '<div class="pad hint" style="padding-top:0">' + esc(stdLine(x)) + '. ' + esc(t('fitSheetHint')) + '</div>' + part1 + part2 + part3 + part4 +
      '<div class="actions no-print"><button class="btn primary small" id="fitPrint">' + esc(t('fitPrint')) + '</button><a class="btn outline small" href="fitness.html">' + esc(t('fitOpen')) + '</a></div><div class="msg" id="fitMsg" hidden></div>';
  }

  // ── Setup side: list, create, roster and results.
  // Fees: evaluation purposes org-wide; session fees sit on each session.
  function feesSetupHtml() {
    // Priced by the LEVEL of the evaluation, not the purpose: a Regional
    // evaluation costs the same for upgrade and maintenance (the referee
    // is charged exactly what the coach is paid).
    var evp = ['developmental', 'regional', 'national'];
    var val = function (p) { var r = (SU.fees || []).filter(function (x) { return x.kind === 'evaluation' && x.purpose === p; })[0]; return r && r.active && r.amount_cents > 0 ? String(r.amount_cents % 100 === 0 ? r.amount_cents / 100 : (r.amount_cents / 100).toFixed(2)) : ''; };
    var inp = function (id, v) { return '<input id="' + id + '" type="number" min="0" step="1" inputmode="decimal" value="' + esc(v) + '" placeholder="0" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    var rows = evp.map(function (p) { return '<div class="grid2" style="align-items:center"><label class="hint" for="fee_' + p + '">' + esc(t('evalPurpose.' + p)) + '</label>' + inp('fee_' + p, val(p)) + '</div>'; }).join('');
    var nSet = (SU.fees || []).filter(function (f) { return f.active && f.amount_cents > 0; }).length;
    return fold('fees', t('feesTitle'), nSet || '', '<div class="hint">' + esc(t('feesHint')) + '</div>' + rows +
      '<div class="actions" style="padding:8px 0 0"><button class="btn primary small" id="feesSave">' + esc(t('feesSave')) + '</button></div><div class="msg" id="feesMsg" hidden></div>', false);
  }
  // Payments report (2026.12.17-c): paid and refunded between two dates, with a spreadsheet.
  // Shown inside Fees to people with 'setup', and on its own to people who hold
  // only the 'payments' key (the Finance title, 258).
  var PAY_INP = function (id, v) { return '<input id="' + id + '" type="date" value="' + esc(v) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
  function payRecentHtml() {
    var payRow = function (p) { return '<div class="rowline"><div><b>' + esc(p.name || '') + '</b><br><span class="hint">' + esc(payForWords(p)) + ', ' + esc(dayShort(todayStr(new Date(p.created_at)))) + '</span></div><span class="pill' + (p.status === 'paid' ? ' ok' : p.status === 'refunded' || p.status === 'expired' ? ' bad' : '') + '">' + money(p.amount_cents || 0) + ' · ' + esc(t('payStatus.' + p.status)) + '</span></div>'; };
    return (SU.pays || []).length ? '<b style="display:block;padding-top:10px">' + esc(t('paysTitle')) + '</b>' + SU.pays.map(payRow).join('') : '';
  }
  function payForWords(p) { if (p.kind !== 'evaluation') return t('paySession'); var k = 'evalPurpose.' + p.purpose, w = t(k); return w === k ? (p.purpose || '') : w; }
  function payReportHtml() {
    return '<b style="display:block;padding-top:14px">' + esc(t('payRepTitle')) + '</b><div class="hint">' + esc(t('payRepHint')) + '</div>' +
      '<div class="grid2"><div><label class="hint" for="payRepFrom">' + esc(t('payRepFrom')) + '</label>' + PAY_INP('payRepFrom', todayStr().slice(0, 8) + '01') + '</div><div><label class="hint" for="payRepTo">' + esc(t('payRepTo')) + '</label>' + PAY_INP('payRepTo', todayStr()) + '</div></div>' +
      '<div class="actions" style="padding:8px 0 0"><button class="btn outline small" type="button" id="payRepShow">' + esc(t('payRepShow')) + '</button><button class="btn outline small" type="button" id="payRepCsv" style="display:none">' + esc(t('payRepCsv')) + '</button></div>' +
      '<div class="msg" id="payRepMsg" hidden></div><div id="payRepOut"></div>';
  }
  // ── Finance home (2026.12.17-e) ──────────────────────────────────
  // A person who holds the payments key and nothing else beyond what
  // everyone has (the Finance title) gets a home of their own: the
  // payments report and staff hours, and none of the referee's day.
  // A report shows its totals and short breakdowns; long lists stay folded (17 Dec f).
  function repLine(name, sub, right) { return '<div class="rowline"><div><b>' + esc(name) + '</b> <span class="hint">' + esc(sub) + '</span></div><span class="pill">' + esc(right) + '</span></div>'; }
  function repFold(k, title, n, inner) { FOLD[k] = false; return fold(k, title, n, inner, false).replace('<details class="fold"', '<details class="fold repfold"'); }
  function financeOnly() { var u = (S.me && S.me.unlocks) || []; return u.indexOf('payments') >= 0 && u.every(function (k) { return k === 'hub' || k === 'library' || k === 'payments'; }); }
  var FIN = { loaded: false, loading: false, hours: null };
  function hoursHtml() {
    return '<b style="display:block;padding-top:14px">' + esc(t('finHoursTitle')) + '</b><div class="hint">' + esc(t('finHoursHint')) + '</div>' +
      '<div class="grid2"><div><label class="hint" for="finFrom">' + esc(t('payRepFrom')) + '</label>' + PAY_INP('finFrom', shiftDate(todayStr(), -13)) + '</div><div><label class="hint" for="finTo">' + esc(t('payRepTo')) + '</label>' + PAY_INP('finTo', todayStr()) + '</div></div>' +
      '<div class="actions" style="padding:8px 0 0"><button class="btn outline small" type="button" id="finHoursShow">' + esc(t('finHoursShow')) + '</button><button class="btn outline small" type="button" id="finHoursCsv" style="display:none">' + esc(t('payRepCsv')) + '</button></div>' +
      '<div class="msg" id="finHoursMsg" hidden></div><div id="finHoursOut"></div>';
  }
  function wireHours() {
    var hs = $('finHoursShow'), hc = $('finHoursCsv');
    if (!hs || !hc) return;
    hs.onclick = async function () {
      var from = $('finFrom').value, to = $('finTo').value;
      $('finHoursMsg').hidden = true; $('finHoursOut').innerHTML = ''; hc.style.display = 'none'; FIN.hours = null;
      if (!from || !to || from > to) { say('finHoursMsg', t('payRepBad'), 'bad'); return; }
      hs.disabled = true;
      var r = await sb.rpc('finance_hours', { p_from: from, p_to: to });
      hs.disabled = false;
      if (r.error) { say('finHoursMsg', r.error.code === 'PGRST202' ? t('finHoursNotYet') : (r.error.message || String(r.error)), 'bad'); return; }
      var rows = r.data || [];
      if (!rows.length) { say('finHoursMsg', t('finHoursNone'), 'ok'); return; }
      var hours = rows.reduce(function (n, x) { return n + Number(x.hours || 0); }, 0), open = rows.filter(function (x) { return !x.approved_at; }).length;
      FIN.hours = { rows: rows, from: from, to: to };
      var grp = function (keyOf) { var m = {}; rows.forEach(function (x) { var label = String(keyOf(x) || '').replace(/\s+/g, ' ').trim() || t('finNotSet'), k = label.toLowerCase(), g = m[k] || (m[k] = { label: label, n: 0, h: 0 }); g.n++; g.h += Number(x.hours || 0); }); return Object.keys(m).sort(function (a, b) { return m[b].h - m[a].h || a.localeCompare(b); }).map(function (k) { return repLine(m[k].label, m[k].n === 1 ? t('finHoursCountOne') : t('finHoursCount').replace('{n}', m[k].n), m[k].h.toFixed(2)); }); };
      var byPayer = grp(function (x) { return x.payer || x.venue; }), byPerson = grp(function (x) { return x.staff_name; });
      $('finHoursOut').innerHTML = '<div style="font-weight:700;padding:8px 0 2px">' + esc(t('finHoursTotals').replace('{n}', rows.length).replace('{h}', hours.toFixed(2)).replace('{u}', open)) + '</div>' +
        repFold('finpayer', t('finByPayer'), byPayer.length, byPayer.join('')) + repFold('finperson', t('finByPerson'), byPerson.length, byPerson.join('')) +
        repFold('finall', t('finHoursEvery'), rows.length, rows.map(function (x) { return '<div class="rowline"><div><b>' + esc(x.staff_name || '') + '</b> <span class="hint">' + esc(roleLabel(x.role)) + '</span><br><span class="hint">' + esc(dayShort(String(x.date))) + ', ' + esc(x.payer || x.venue || '') + '</span></div><span class="pill' + (x.approved_at ? ' ok' : '') + '">' + esc(Number(x.hours || 0).toFixed(2)) + '</span></div>'; }).join(''));
      hc.style.display = '';
    };
    hc.onclick = function () {
      if (!FIN.hours) return;
      var q = function (x) { x = String(x == null ? '' : x); if (/^\s*[=+\-@]/.test(x)) x = "'" + x; return /[",\r\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      var csv = 'Date,Name,Role,Payer,Venue,In,Out,Hours,Approved by\n' + FIN.hours.rows.map(function (x) {
        return [x.date, x.staff_name || '', String(x.role || '').toUpperCase(), x.payer || '', x.venue || '', hhmm(x.time_in), hhmm(x.time_out), x.hours != null ? Number(x.hours).toFixed(2) : '', x.approved_by || ''].map(q).join(',');
      }).join('\n') + '\n';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
      aEl.download = 'hours-' + FIN.hours.from + (FIN.hours.to !== FIN.hours.from ? '-to-' + FIN.hours.to : '') + '.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 1000);
    };
  }
  // ── Refunds (266, 2026.12.18-g). A referee asks for a refund of a
  // payment of their own; a holder of Setup approves or declines, or
  // sends a payment for refund without a request; Finance sees what is
  // approved and refunds it in Stripe, and the payment turns to refunded
  // by itself. The Hub never moves money.
  var REFS = { rows: [], pay: {}, myPays: [], on: false, ask: null, at: 0, loading: false };
  async function loadRefunds() {
    try {
      var r = await sb.from('refund_requests').select('id,payment_id,person_id,name,what,amount_cents,reason,status,requested_by,requested_at,decided_by,decided_at,decide_note').order('requested_at', { ascending: false }).limit(200);
      if (r.error) { REFS.on = false; REFS.rows = []; return; }
      REFS.on = true; REFS.rows = r.data || []; REFS.pay = {}; REFS.at = Date.now();
      var ids = REFS.rows.map(function (x) { return x.payment_id; });
      if (ids.length) { var pq = await sb.from('payments').select('id,status,stripe_payment_intent').in('id', ids); (pq.data || []).forEach(function (x) { REFS.pay[String(x.id)] = x; }); }
    } catch (e) { REFS.on = false; REFS.rows = []; }
  }
  function refundsFresh() {
    if (REFS.loading || Date.now() - REFS.at < 60000) return;
    REFS.loading = true; REFS.at = Date.now();
    loadRefunds().then(function () { REFS.loading = false; refPaint(); }, function () { REFS.loading = false; });
  }
  function refPayStatus(r) { return (REFS.pay[String(r.payment_id)] || {}).status || 'paid'; }
  function refWaiting() { return REFS.rows.filter(function (r) { return r.status === 'requested' && refPayStatus(r) === 'paid'; }); }
  function refundsHtml() {
    if (!REFS.on) return '<div id="refBox"></div>';
    var can = iCan('setup') && !S.me.previewing;
    var wait = refWaiting(), appr = REFS.rows.filter(function (r) { return r.status === 'approved' && refPayStatus(r) === 'paid'; });
    var done = REFS.rows.filter(function (r) { return r.status === 'approved' && refPayStatus(r) === 'refunded'; }).slice(0, 5);
    var when = function (ts) { return ts ? dayShort(todayStr(new Date(ts))) : ''; };
    var head = function (r) { return '<b>' + esc(r.name || '') + '</b> <span class="pill">' + money(r.amount_cents || 0) + '</span><br><span class="hint">' + esc(r.what || '') + ', ' + esc(when(r.requested_at)) + '</span>'; };
    var row = function (inner) { return '<div class="rowline" style="align-items:flex-start"><div style="flex:1;min-width:0">' + inner + '</div></div>'; };
    return '<div id="refBox"><b style="display:block">' + esc(t('refTitle')) + '</b><div class="hint">' + esc(t(can ? 'refOpsHint' : 'refFinHint')) + '</div>' +
      (wait.length ? '<div style="font-weight:700;padding-top:10px">' + esc(t('refWaitTitle')) + ' (' + wait.length + ')</div>' + wait.map(function (r) {
        return row(head(r) + (r.reason ? '<br><span class="hint">' + esc(t('refReasonWas')) + ' ' + esc(r.reason) + '</span>' : '') +
          (can ? '<div class="actions no-print" style="padding:8px 0 0"><button class="btn primary small" data-ref-ok="' + r.payment_id + '">' + esc(t('refOk')) + '</button><button class="btn outline small" data-ref-no="' + r.payment_id + '">' + esc(t('refNo')) + '</button></div>' : '<br><span class="hint">' + esc(t('refWaitOps')) + '</span>'));
      }).join('') : '') +
      (appr.length ? '<div style="font-weight:700;padding-top:10px">' + esc(t('refApprTitle')) + ' (' + appr.length + ')</div>' + appr.map(function (r) {
        var pi = (REFS.pay[String(r.payment_id)] || {}).stripe_payment_intent;
        return row(head(r) + '<br><span class="hint">' + esc(t('refApprBy').replace('{who}', r.decided_by || '').replace('{when}', when(r.decided_at))) + '</span>' +
          (pi ? '<br><span class="hint">' + esc(t('refStripe')) + ' <span style="user-select:all;-webkit-user-select:all;overflow-wrap:anywhere">' + esc(pi) + '</span></span>' : ''));
      }).join('') : '') +
      (done.length ? '<div style="font-weight:700;padding-top:10px">' + esc(t('refDoneTitle')) + '</div>' + done.map(function (r) { return row(head(r)); }).join('') : '') +
      (!wait.length && !appr.length && !done.length ? '<div class="hint" style="padding-top:6px">' + esc(t('refNone')) + '</div>' : '') +
      '<div class="msg" id="refMsg" hidden></div></div>';
  }
  function refPaint() { var bx = $('refBox'); if (!bx) return; bx.outerHTML = refundsHtml(); wireRefunds(document); refBadge(); }
  function refErrWords(r) { var j = (r && r.data) || {}; if (j.err === 'own_payment') return t('refErrOwn'); if (j.err === 'already') return t('refErrAlready'); return t('refErr') + (r && r.error ? ' (' + String(r.error.message || '').slice(0, 120) + ')' : j.err ? ' (' + j.err + ')' : ''); }
  function wireRefunds(root) {
    root.querySelectorAll('[data-ref-ok],[data-ref-no]').forEach(function (b) { b.onclick = async function () {
      var ok = b.hasAttribute('data-ref-ok'), id = parseInt(b.getAttribute(ok ? 'data-ref-ok' : 'data-ref-no'), 10);
      if (!window.confirm(t(ok ? 'refOkConfirm' : 'refNoConfirm'))) return;
      b.disabled = true;
      var r = null; try { r = await sb.rpc('refund_decide', { p_payment: id, p_approve: ok, p_note: null }); } catch (e) { r = { error: e }; }
      if (r.error || !(r.data && r.data.ok)) { b.disabled = false; say('refMsg', refErrWords(r), 'bad'); return; }
      await loadRefunds(); refPaint();
    }; });
  }
  // On a paid payment in the report: send it for refund with no request (a no-show, a cancelled test).
  function refPayBtn(p) {
    if (!REFS.on || !iCan('setup') || S.me.previewing || p.status !== 'paid') return '';
    var rr = REFS.rows.filter(function (r) { return r.payment_id === p.id; })[0];
    if (rr && rr.status !== 'declined') return '<br><span class="hint">' + esc(t(rr.status === 'approved' ? 'refSent' : 'refAskedStaff')) + '</span>';
    return '<br><button class="chip-btn small no-print" type="button" data-ref-pay="' + p.id + '" style="margin-top:6px">' + esc(t('refStart')) + '</button>';
  }
  function wireRefPay(root) {
    root.querySelectorAll('[data-ref-pay]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t('refStartConfirm'))) return;
      b.disabled = true;
      var r = null; try { r = await sb.rpc('refund_decide', { p_payment: parseInt(b.getAttribute('data-ref-pay'), 10), p_approve: true, p_note: null }); } catch (e) { r = { error: e }; }
      if (r.error || !(r.data && r.data.ok)) { b.disabled = false; say('payRepMsg', refErrWords(r), 'bad'); return; }
      var sp = document.createElement('span'); sp.className = 'hint'; sp.textContent = t('refSent'); b.replaceWith(sp);
      await loadRefunds(); refPaint();
    }; });
  }
  // The referee's side, under a session they paid for and are no longer on.
  function myPayFor(sid) { var mine = (REFS.myPays || []).filter(function (p) { return String(p.session_id) === String(sid); }); return mine.filter(function (p) { return p.status === 'paid'; })[0] || mine[0]; }
  function refundLineHtml(x, me) {
    var pay = myPayFor(x.id); if (!pay || !REFS.on) return '';
    var rr = REFS.rows.filter(function (r) { return r.payment_id === pay.id; })[0], amt = money(pay.amount_cents || 0);
    var line = function (k) { return '<div class="hint" style="margin-top:8px">' + esc(t(k).replace('{amt}', amt)) + '</div>'; };
    if (pay.status === 'refunded') return line('refMineDone');
    if (rr && rr.status === 'requested') return line('refMineAsked');
    if (rr && rr.status === 'approved') return line('refMineApproved');
    if (me && me.status !== 'no_show') return '';     // still on the list, or the session was attended
    if (S.me.previewing) return line('refMinePaid');
    if (REFS.ask === pay.id) return '<div class="no-print" style="margin-top:8px"><label class="hint" for="refReason">' + esc(t('refWhy')) + '</label><textarea id="refReason" maxlength="500" style="min-height:60px"></textarea><div class="actions" style="padding:6px 0 0"><button class="btn primary small" data-ref-send="' + pay.id + '">' + esc(t('refSend')) + '</button><button class="btn outline small" data-ref-cancel="1">' + esc(t('neverMind')) + '</button></div></div>';
    var declined = rr && rr.status === 'declined';
    return line(declined ? 'refMineDeclined' : 'refMinePaid') + '<div class="no-print" style="margin-top:6px"><button class="btn outline small" data-ref-ask="' + pay.id + '">' + esc(t(declined ? 'refAskAgain' : 'refAsk')) + '</button></div>';
  }
  function refundOrphansHtml(list) {
    if (!REFS.on) return '';
    var shown = {}; (list || []).forEach(function (x) { shown[String(x.id)] = 1; });
    var seen = {}, cut = Date.now() - 90 * 86400000;
    return (REFS.myPays || []).filter(function (p) {
      var k = String(p.session_id); if (!p.session_id || shown[k] || seen[k] || new Date(p.created_at).getTime() < cut) return false;
      seen[k] = 1; return true;
    }).map(function (p0) {
      var x = { id: p0.session_id }, me = mySignup(x.id), pay = myPayFor(x.id);
      if (me && ['signed', 'waitlist'].indexOf(me.status) >= 0) me = null;      // the session is over or cancelled: being on its list no longer holds the refund back
      var body = refundLineHtml(x, me); if (!body) return '';
      var rr = REFS.rows.filter(function (r) { return r.payment_id === pay.id; })[0], ttl = (REFS.titles || {})[String(x.id)] || (rr && rr.what) || t('paySession');
      return '<div><b>' + esc(ttl) + '</b>' + body + '</div>';
    }).join('');
  }
  function refBadge() {
    var el = $('finEntry'); if (!el) return;
    var n = refWaiting().length, pl = el.querySelector('.pill');
    if (pl) pl.remove();
    if (n) el.querySelector('.t').insertAdjacentHTML('afterend', ' <span class="pill bad">' + n + '</span>');
  }
  function financeFoldHtml() {
    var n = refWaiting().length;
    return fold('finance', t('finFoldTitle'), n || '', '<div class="pad" style="padding-top:8px;padding-bottom:12px">' + refundsHtml() + payRecentHtml() + payReportHtml() + (iCan('payments') ? hoursHtml() : '') + '</div>', n > 0);
  }
  function renderFinance() {
    var host = $('finHome');
    if (!host) { host = document.createElement('div'); host.id = 'finHome'; $('dayHero').insertAdjacentElement('afterend', host); }
    host.innerHTML = '<div class="card" style="gap:6px">' + refundsHtml() + payRecentHtml() + payReportHtml() + '</div>' +
      '<div class="card" style="gap:6px">' + hoursHtml() + '</div>';
    wireFees(host); wireHours(); wireRefunds(host);
    refundsFresh();
    // The recent list is read again on a fresh draw, at most once a minute.
    if (!FIN.loading && (!FIN.loaded || Date.now() - (FIN.at || 0) > 60000)) {
      FIN.loading = true; FIN.at = Date.now();
      sb.from('payments').select('id,name,kind,purpose,amount_cents,status,created_at').order('created_at', { ascending: false }).limit(30).then(function (r) {
        FIN.loading = false; FIN.loaded = true; SU.pays = (r && r.data) || [];
        if (financeOnly() && $('finHome') && !typing() && !$('payRepOut').innerHTML && !$('finHoursOut').innerHTML) renderFinance();
      }, function () { FIN.loading = false; FIN.loaded = true; });
    }
  }
  function wireFees(root) {
    var ps = $('payRepShow'), pc = $('payRepCsv'), rep = null;
    var payFor = payForWords;
    // The spreadsheet is English throughout, whatever the screen's language.
    var payForEn = function (p) { return p.kind !== 'evaluation' ? 'Session' : ({ maintenance: 'Evaluation: maintenance', upgrade_regional: 'Evaluation: upgrade to Regional', upgrade_national: 'Evaluation: upgrade to National' }[p.purpose] || 'Evaluation'); };
    if (ps) ps.onclick = async function () {
      var from = $('payRepFrom').value, to = $('payRepTo').value;
      $('payRepMsg').hidden = true; $('payRepOut').innerHTML = ''; pc.style.display = 'none'; rep = null;
      if (!from || !to || from > to) { say('payRepMsg', t('payRepBad'), 'bad'); return; }
      ps.disabled = true;
      // The dates are days on this device's clock; the database keeps UTC.
      var a = new Date(from + 'T00:00:00').toISOString(), z = new Date(shiftDate(to, 1) + 'T00:00:00').toISOString();
      var r = await fetchAll(function () { return sb.from('payments').select('id,name,email,kind,purpose,amount_cents,status,created_at,paid_at,stripe_payment_intent').in('status', ['paid', 'refunded']).gte('created_at', a).lt('created_at', z).order('created_at').order('id'); });
      ps.disabled = false;
      if (r.error) { say('payRepMsg', r.error.message || String(r.error), 'bad'); return; }
      var rows = r.data || [];
      if (!rows.length) { say('payRepMsg', t('payRepNone'), 'ok'); return; }
      var sum = function (st) { return rows.filter(function (p) { return p.status === st; }).reduce(function (n, p) { return n + (p.amount_cents || 0); }, 0); };
      var cnt = function (st) { return rows.filter(function (p) { return p.status === st; }).length; };
      rep = { rows: rows, from: from, to: to };
      // Totals and a short breakdown first; every payment sits in a fold (17 Dec f).
      var byFor = {}; rows.forEach(function (p) { var k = payFor(p), g = byFor[k] || (byFor[k] = { n: 0, c: 0 }); if (p.status === 'paid') { g.n++; g.c += (p.amount_cents || 0); } });
      var forRows = Object.keys(byFor).sort().filter(function (k) { return byFor[k].n; }).map(function (k) { return repLine(k, t('payRepCount').replace('{n}', byFor[k].n), money(byFor[k].c)); }).join('');
      $('payRepOut').innerHTML = '<div style="font-weight:700;padding:8px 0 2px">' + esc(t('payRepTotals').replace('{n}', cnt('paid')).replace('{a}', money(sum('paid'))).replace('{m}', cnt('refunded')).replace('{b}', money(sum('refunded')))) + '</div>' + forRows +
        repFold('payall', t('payRepEvery'), rows.length, rows.map(function (p) { return '<div class="rowline"><div><b>' + esc(p.name || '') + '</b><br><span class="hint">' + esc(payFor(p)) + ', ' + esc(dayShort(todayStr(new Date(p.created_at)))) + '</span>' + refPayBtn(p) + '</div><span class="pill' + (p.status === 'paid' ? ' ok' : ' bad') + '">' + money(p.amount_cents || 0) + ' · ' + esc(t('payStatus.' + p.status)) + '</span></div>'; }).join(''));
      wireRefPay($('payRepOut'));
      pc.style.display = '';
    };
    if (pc) pc.onclick = function () {
      if (!rep) return;
      var q = function (x) { x = String(x == null ? '' : x); if (/^\s*[=+\-@]/.test(x)) x = "'" + x; return /[",\r\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      var csv = 'Payment number,Date,Time,Name,Email,For,Amount,Status,Stripe payment\n' + rep.rows.map(function (p) {
        var d = new Date(p.created_at);
        return [p.id, todayStr(d), String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), p.name || '', p.email || '', payForEn(p), ((p.amount_cents || 0) / 100).toFixed(2), p.status, p.stripe_payment_intent || ''].map(q).join(',');
      }).join('\n') + '\n';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
      aEl.download = 'payments-' + rep.from + (rep.to !== rep.from ? '-to-' + rep.to : '') + '.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 1000);
    };
    var b = $('feesSave'); if (!b) return;
    b.onclick = async function () {
      b.disabled = true;
      var rows = ['developmental', 'regional', 'national'].map(function (p) { var v = parseFloat($('fee_' + p).value || '0'), c = isNaN(v) ? 0 : Math.round(v * 100); return { org_id: S.me.org_id, kind: 'evaluation', purpose: p, amount_cents: c, active: c > 0, updated_at: new Date().toISOString() }; });
      var r = await sb.from('fees').upsert(rows, { onConflict: 'org_id,kind,purpose' });
      b.disabled = false;
      if (r.error) { say('feesMsg', r.error.message, 'bad'); return; }
      SU.fees = rows; FEES.loaded = false; FEES.eval = {}; say('feesMsg', t('feesSaved'), 'ok');
    };
  }
  // Staff tools on an open session (194): self check-in and a pasted list.
  // A pasted list or a spreadsheet becomes one name (or email) per line.
  // A header row is used when there is one; otherwise each row gives up
  // its name cells. An email in the same row is kept as a second try.
  function rowsToLines(rows) {
    rows = (rows || []).map(function (r) { return (r || []).map(function (c) { return String(c == null ? '' : c).trim().replace(/^\d+[.)]\s+/, ''); }); }).filter(function (r) { return r.some(Boolean); });
    if (!rows.length) return { lines: [], alt: {} };
    var head = rows[0].map(function (c) { return c.toLowerCase(); });
    var find = function (re) { for (var i = 0; i < head.length; i++) if (re.test(head[i])) return i; return -1; };
    var ie = find(/e-?mail|correo/), ifn = find(/first|given|nombre/), iln = find(/last|surname|family|apellido/), inm = find(/^(full ?)?name$|^referee|^student|^participant|^attendee/);
    var hasHead = (ie >= 0 || ifn >= 0 || iln >= 0 || inm >= 0) && !head.some(function (c) { return c.indexOf('@') >= 0; });
    var isMail = function (c) { return /^\S+@\S+\.\S+$/.test(c); }, alt = {}, lines = [];
    (hasHead ? rows.slice(1) : rows).forEach(function (r) {
      var em = (hasHead && ie >= 0 && isMail(r[ie] || '')) ? r[ie] : r.filter(isMail)[0], nm = '';
      if (hasHead && ifn >= 0 && iln >= 0) nm = ((r[ifn] || '') + ' ' + (r[iln] || '')).trim();
      if (!nm && hasHead && inm >= 0) nm = r[inm] || '';
      if (!nm) {
        var w = r.filter(function (c) { return c && !/@/.test(c) && /[A-Za-zÀ-ɏ]/.test(c) && !/^\d/.test(c); });
        nm = !w.length ? '' : (w.length >= 2 && w[0].indexOf(' ') < 0 && w[0].indexOf(',') < 0 && w[1].indexOf(' ') < 0) ? w[0] + ' ' + w[1] : w[0];
      }
      var line = nm || em || ''; if (!line) return;
      lines.push(line); if (nm && em) alt[line] = em;
    });
    return { lines: lines, alt: alt };
  }
  function sesToolsHtml(x, roster) {
    var cin = roster.filter(function (r) { return r.checked_in_at; }).length;
    var ck = '<div class="card no-print" style="gap:8px"><b>' + esc(t('sesCkTitle')) + '</b><div class="hint">' + esc(t('sesCkHint')) + '</div>' +
      (x.checkin_open ? '<div class="hint">' + esc(t('sesCkCode')) + '</div><div class="disp" id="sesCkCodeBig" style="font-size:64px;letter-spacing:6px;line-height:1">' + esc(SES.ckCode || '····') + '</div><div class="hint">' + cin + ' ' + esc(t('sesCkCount')) + '</div>' : '') +
      '<button class="btn ' + (x.checkin_open ? 'outline' : 'primary') + ' small" id="sesCkToggle">' + esc(t(x.checkin_open ? 'sesCkClose' : 'sesCkOpen')) + '</button><div class="msg" id="sesCkMsg" hidden></div></div>';
    var past = x.date < todayStr(), im = SES.imp;
    var lst = function (label, arr, bad) { return arr && arr.length ? '<div class="' + (bad ? 'msg bad' : 'hint') + '"><b>' + esc(label) + ' (' + arr.length + ')</b>: ' + esc(arr.join(', ')) + '</div>' : ''; };
    var imp = '<div class="card no-print" style="gap:8px"><b>' + esc(t('sesImpTitle')) + '</b><div class="hint">' + esc(t('sesImpHint')) + '</div>' +
      '<label class="sr" for="sesImpText">' + esc(t('sesImpTitle')) + '</label><textarea id="sesImpText" rows="6" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></textarea>' +
      '<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" id="sesImpAtt"' + (past ? ' checked' : '') + ' style="width:22px;height:22px;flex:none"> <span>' + esc(t('sesImpAttended')) + '</span></label>' +
      '<label class="hint" for="sesImpFile">' + esc(t('sesImpFile')) + '</label><input type="file" id="sesImpFile" accept=".xlsx,.xls,.csv,.tsv,.txt,text/csv,text/plain" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
      '<button class="btn primary small" id="sesImpGo">' + esc(t('sesImpGo')) + '</button><div class="msg" id="sesImpMsg" hidden></div>' +
      (im ? lst(t('sesImpAdded'), im.added) + lst(t('sesImpAlready'), im.already) + lst(t('sesImpMissing'), im.not_found, true) + lst(t('sesImpMany'), im.ambiguous, true) : '') + '</div>';
    var seal = x.kind === 'fitness' ? '' : '<div class="card no-print" style="gap:8px"><label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" id="sesSeal"' + (x.earns_title ? ' checked' : '') + ' style="width:22px;height:22px;flex:none"> <span><b>' + esc(t('sesSeal')) + '</b><br><span class="hint">' + esc(t('sesSealHint')) + '</span></span></label><div class="msg" id="sesSealMsg" hidden></div></div>';
    return ck + imp + seal;
  }
  // ── What changed (279): who changed what in the Hub, for ADMIN holders.
  // The list is asked for only when the fold is opened.
  var CHG = { rows: null, q: '', msg: '' };
  function chgWord(ns, k) { var w = (L[S.lang] || {})[ns] || {}, e = (L.en || {})[ns] || {}; return w[k] || e[k] || String(k || '').replace(/_/g, ' '); }
  function chgVal(v) {
    if (v == null || v === '') return t('chgNone');
    if (v === true) return t('chgYes'); if (v === false) return t('chgNo');
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return dayYear(v);
    if (typeof v === 'object') return JSON.stringify(v).slice(0, 120);
    return String(v).slice(0, 160);
  }
  function chgLine(r) {
    var c = r.changes || {}, act;
    if (r.tbl === 'audit') return { act: chgWord('chgAct', r.op), what: r.label || '', more: Object.keys(c).filter(function (k) { return c[k] != null && c[k] !== ''; }).map(function (k) { return chgWord('chgField', k) + ': ' + chgVal(c[k]); }) };
    var on = c.active;
    act = r.op === 'update' && on ? (on[1] === false ? 'off' : 'on') : r.op;
    var more = r.op === 'insert' ? [] : Object.keys(c).filter(function (k) { return !(k === 'active' && r.op === 'update'); }).map(function (k) {
      var a = c[k][0], b = c[k][1], nm = chgWord('chgField', k);
      if (k === 'signed_up') return nm + ': ' + ((a || []).length ? a.length + ' (' + a.map(function (x) { return x.name; }).join(', ') + ')' : 0);
      if (r.op !== 'delete' && a != null && JSON.stringify(a) === JSON.stringify(b)) return nm + ': ' + t('chgNew');
      if (r.op === 'delete') return a == null || a === '' ? '' : nm + ': ' + chgVal(a);
      if (Array.isArray(a) || Array.isArray(b)) { a = Array.isArray(a) ? a : []; b = Array.isArray(b) ? b : []; var add = b.filter(function (x) { return a.indexOf(x) < 0; }), out = a.filter(function (x) { return b.indexOf(x) < 0; }); return nm + ': ' + (add.length ? '+ ' + add.join(', ') : '') + (add.length && out.length ? ' ' : '') + (out.length ? '- ' + out.join(', ') : ''); }
      if (k === 'amount_cents' || k === 'fee_cents') return nm + ': ' + (a == null ? t('chgNone') : money(a)) + ' \u2192 ' + (b == null ? t('chgNone') : money(b));
      return nm + ': ' + chgVal(a) + ' \u2192 ' + chgVal(b);
    }).filter(Boolean);
    return { act: chgWord('chgOp', act), what: chgWord('chgTbl', r.tbl) + (r.label ? ': ' + r.label : ''), more: more };
  }
  function chgListHtml() {
    if (CHG.msg) return '<div class="hint">' + esc(CHG.msg) + '</div>';
    if (!CHG.rows) return '<div class="hint">' + esc(t('loadingReview')) + '</div>';
    var q = CHG.q.trim().toLowerCase(), rows = CHG.rows.map(function (r) { var l = chgLine(r), d = new Date(r.at); l.who = r.who || t(r.via === 'server' ? 'chgServer' : 'chgDatabase'); l.when = d.toLocaleString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Denver' }); return l; })
      .filter(function (l) { return !q || (l.who + ' ' + l.act + ' ' + l.what + ' ' + l.more.join(' ')).toLowerCase().indexOf(q) >= 0; });
    if (!rows.length) return '<div class="hint">' + esc(t(q ? 'chgNoMatch' : 'chgEmpty')) + '</div>';
    return rows.slice(0, 200).map(function (l) { return '<div style="padding:10px 0;border-top:1px solid var(--line)"><b>' + esc(l.act) + '</b> ' + esc(l.what) + '<br><span class="hint">' + esc(l.when + ', ' + l.who) + '</span>' + (l.more.length ? '<br><span class="hint">' + l.more.map(esc).join('<br>') + '</span>' : '') + '</div>'; }).join('') +
      (rows.length > 200 ? '<div class="hint" style="padding-top:8px">' + esc(t('chgMore').replace('{n}', rows.length - 200)) + '</div>' : '');
  }
  function changesSetupHtml() {
    if (!S.me.real_admin || S.me.previewing) return '';
    return fold('chg', t('chgTitle'), '', '<div class="card" style="display:block"><div class="hint">' + esc(t('chgHint')) + '</div>' +
      '<input id="chgQ" type="search" aria-label="' + esc(t('chgFind')) + '" placeholder="' + esc(t('chgFind')) + '" value="' + esc(CHG.q) + '" style="font:inherit;width:100%;margin:10px 0;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
      '<div id="chgOut">' + chgListHtml() + '</div></div>', false);
  }
  function wireChanges() {
    var q = $('chgQ'); if (!q) return;
    var d = q.closest('details'), paint = function () { var o = $('chgOut'); if (o) o.innerHTML = chgListHtml(); };
    q.oninput = function () { CHG.q = q.value; paint(); };
    var load = async function () {
      var me = S.me.person_id, r = null; try { r = await sb.rpc('change_log_list', { p_days: 90 }); } catch (e) {}
      if (!S.me || S.me.person_id !== me) return;
      CHG.msg = !r || r.error ? t(r && r.error && /PGRST202|42883/.test(r.error.code || '') ? 'chgOff' : 'chgFail') : '';
      CHG.rows = (r && r.data) || []; paint();
    };
    d.addEventListener('toggle', function () { if (d.open) load(); });
    if (d.open) load();
  }
  function sessionsSetupHtml() {
    if (SES.open) {
      var x = sessionById(SES.open);
      if (!x) { SES.open = null; return sessionsSetupHtml(); }
      var roster = SES.roster || [], n = roster.filter(function (r) { return r.status !== 'withdrawn' && r.status !== 'waitlist'; }).length;
      var res = function (r, k, label) { return '<button class="chip-btn small' + (r.status === k ? ' on' : '') + '" data-ses-res="' + r.id + '" data-res="' + k + '">' + esc(label) + '</button>'; };
      return '<div class="pad no-print" style="padding-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn outline small" id="sesBack">' + esc(t('back')) + '</button><button class="btn outline small" id="sesPrint">' + esc(t('print')) + '</button><button class="btn outline small" id="sesEdit">' + esc(t('sesEdit')) + '</button><button class="btn outline small" id="sesClose" style="margin-left:auto">' + esc(x.active ? t('sesCancel') : t('sesReopen')) + '</button><button class="btn outline small" id="sesDelete">' + esc(t('sesDelete')) + '</button></div>' +
        '<div class="pad" style="padding-top:12px"><div class="disp" style="font-size:30px">' + esc(x.title) + '</div><div class="hint">' + esc(t('sesKind.' + x.kind)) + '. ' + sessionLine(x) + (x.address ? '. ' + esc(x.address) : '') + '</div><div class="hint">' + n + (x.capacity ? ' / ' + x.capacity : '') + ' ' + esc(t('sesSignedUp')) + '</div></div>' +
        '<div class="card no-print" style="gap:8px"><label class="hint" for="sesVideoUrl">' + esc(t('sesVideoField')) + '</label><input id="sesVideoUrl" type="url" value="' + esc(x.video_url || '') + '" placeholder="https://" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><div class="hint">' + esc(t('sesVideoHint')) + '</div><button class="btn outline small" id="sesVideoSave">' + esc(t('save')) + '</button><div class="msg" id="sesVideoMsg" hidden></div></div>' +
        sesToolsHtml(x, roster) +
        (x.kind === 'fitness' ? fitSheetHtml(x, roster) :
        (roster.length ? roster.map(function (r) { return '<div class="card" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + refLink(r.name) + '</b><span class="hint">' + esc(r.status === 'waitlist' ? t('sesWaitlisted') : r.checked_in_at ? t('sesCkAt') + ' ' + clock(r.checked_in_at) : '') + '</span></div><div class="chips no-print">' + res(r, 'passed', t('sesMarkAttended')) + res(r, 'failed', t('sesMarkFailed')) + res(r, 'no_show', t('sesMarkNoShow')) + res(r, 'signed', t('sesMarkClear')) + '</div></div>'; }).join('') : '<div class="card"><div class="hint">' + esc(t('sesNobody')) + '</div></div>'));
    }
    var f = SES.form;
    var inp = function (id, v, type, extra) { return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(v == null ? '' : v) + '" ' + (extra || '') + ' style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    var form = !f ? '<div class="pad" style="padding-top:12px"><button class="btn primary" id="sesNew" style="width:100%">' + esc(t('sesNew')) + '</button></div>' :
      '<div class="card" style="gap:8px"><b>' + esc(t(f.id ? 'sesEditTitle' : 'sesNew')) + '</b>' + (f.id ? '<div class="hint">' + esc(t('sesKind.' + f.kind)) + '. ' + esc(t('sesEditHint')) + '</div>' : '<div class="chips">' + ['fitness', 'class', 'clinic'].map(function (k) { return '<button class="chip-btn small' + (f.kind === k ? ' on' : '') + '" data-ses-kind="' + k + '">' + esc(t('sesKind.' + k)) + '</button>'; }).join('') + '</div>') +
      (f.kind === 'fitness' && !f.id ? '<label class="hint">' + esc(t('fitStandard')) + '</label><div class="chips">' + Object.keys(FIT).map(function (k) { return '<button class="chip-btn small' + (f.standard === k ? ' on' : '') + '" data-ses-std="' + k + '">' + esc(t('fitStd.' + k)) + '</button>'; }).join('') + '</div><div class="hint">' + esc(stdLine({ standard: f.standard })) + '</div>' : '') +
      '<label class="hint" for="sesTitle">' + esc(t('sesFieldTitle')) + '</label>' + inp('sesTitle', f.title) +
      '<div class="grid2"><div><label class="hint" for="sesDate">' + esc(t('eodDate')) + '</label>' + inp('sesDate', f.date, 'date') + '</div><div><label class="hint" for="sesCap">' + esc(t('sesCapacity')) + '</label>' + inp('sesCap', f.capacity, 'number', 'min="1"') + '</div></div>' +
      '<div class="grid2"><div><label class="hint" for="sesStart">' + esc(t('sesStart')) + '</label>' + inp('sesStart', f.start_time, 'time') + '</div><div><label class="hint" for="sesEnd">' + esc(t('sesEnd')) + '</label>' + inp('sesEnd', f.end_time, 'time') + '</div></div>' +
      '<label class="hint" for="sesVenue">' + esc(t('eodVenue')) + '</label>' + inp('sesVenue', f.venue) +
      '<label class="hint" for="sesAddr">' + esc(t('sesAddress')) + '</label>' + inp('sesAddr', f.address) +
      '<label class="hint" for="sesFee">' + esc(t('sesFee')) + '</label>' + inp('sesFee', f.fee, 'number', 'min="0" step="1" inputmode="decimal"') +
      '<label class="hint" for="sesOpen">' + esc(t('sesOpenTo')) + '</label><select id="sesOpen" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' + ['all', 'regional', 'code', 'invite'].map(function (k) { return '<option value="' + k + '"' + (f.open_to === k ? ' selected' : '') + '>' + esc(t('sesOpen.' + k)) + '</option>'; }).join('') + '</select>' +
      '<label class="hint" for="sesCode">' + esc(t('sesCodeField')) + '</label>' + inp('sesCode', f.join_code) + '<div class="hint">' + esc(t('sesCodeHint')) + (f.id ? ' ' + esc(t('sesCodeKeep')) : '') + '</div>' +
      '<label class="hint" for="sesNotes">' + esc(t('sesNotes')) + '</label><textarea id="sesNotes" style="min-height:70px">' + esc(f.notes || '') + '</textarea>' +
      (f.id ? '' : '<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" id="sesBul"' + (f.bulletin ? ' checked' : '') + ' style="width:22px;height:22px"> ' + esc(t('sesBulletin')) + '</label><div class="hint">' + esc(t('sesInviteNoBul')) + '</div>') +
      '<div class="actions" style="padding:0"><button class="btn primary" id="sesSave">' + esc(t(f.id ? 'save' : 'sesSave')) + '</button><button class="btn outline" id="sesCancelForm">' + esc(t('neverMind')) + '</button></div><div class="msg" id="sesFormMsg" hidden></div></div>';
    var item = function (x) { var n = SES.counts[String(x.id)] || 0; return '<a class="item" href="#" data-ses-open="' + x.id + '"><div><b>' + esc(t('sesKind.' + x.kind)) + ': ' + esc(x.title) + '</b>' + (x.active ? '' : ' <span class="pill bad">' + esc(t('sesOff')) + '</span>') + '<br><span class="hint">' + sessionLine(x) + '. ' + n + (x.capacity ? ' / ' + x.capacity : '') + ' ' + esc(t('sesSignedUp')) + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>'; };
    return '<div class="disp h2">' + esc(t('sesSetupTitle')) + '</div>' + form + (SES.list.length ? '<div class="list">' + SES.list.map(item).join('') + '</div>' : '<div class="pad hint">' + esc(t('sesNone')) + '</div>') +
      ((SES.off || []).length ? '<div class="pad hint" style="padding-top:12px">' + esc(t('sesOffHint')) + '</div><div class="list">' + SES.off.map(item).join('') + '</div>' : '') +
      (SES.past.length ? fold('sespast', t('sesPast'), SES.past.length, '<div class="list">' + SES.past.map(item).join('') + '</div>', false) : '') +
      '<div class="pad" style="padding-top:10px"><button class="btn outline small" id="sesExport">' + esc(t('fitExport')) + '</button><div class="hint" style="padding-top:6px">' + esc(t('fitExportHint')) + '</div><div class="msg" id="sesExpMsg" hidden></div></div>';
  }
  // The US Soccer State Fitness Test Submission workbook, straight from
  // the program's own fitness records. One component row per test, in
  // the December 2024 workbook's exact column order. Recording rules
  // from the protocol guide: record the protocol actually run (the
  // Colorado Regional test IS the Women's Category 1 protocol, whoever
  // ran it; the women's Regional test is Women's Lower categories);
  // never invent a missing sprint, attempt or interval; a finished
  // interval test is 40; a historical Pass or Fail stands as recorded.
  var FIT_PROTO = {
    national:  { g: "Men's",   c: 'Category 1',       purpose: 'National preparation' },
    regional:  { g: "Women's", c: 'Category 1',       purpose: 'Regional evaluation' },
    regional3: { g: "Women's", c: 'Lower categories', purpose: 'Regional evaluation' }
  };
  var FIT_SUBMIT_HEAD = ['ussf_id', 'first_name', 'last_name', 'official_gender', 'role', 'test_date', 'test_purpose', 'protocol_gender', 'protocol_category', 'test_type', 'standard_version', 'sprint_1_seconds', 'sprint_2_seconds', 'sprint_3_seconds', 'sprint_4_seconds', 'sprint_5_seconds', 'sprint_6_seconds', 'sprint_7_seconds', 'attempt_1_seconds', 'attempt_2_seconds', 'run_time_seconds', 'walk_time_seconds', 'intervals_completed', 'recorded_result', 'source_verified', 'notes', 'submission_status'];
  async function exportFitnessSubmission() {
    busy(true);
    try {
      await loadXlsxLib();
      var ses = await fetchAll(function () { return sb.from('sessions').select('id,date,standard').eq('kind', 'fitness').order('date'); });
      var list = ses.data || [];
      var byId = {}; list.forEach(function (x) { byId[String(x.id)] = x; });
      var ids = list.map(function (x) { return x.id; });
      var signs = [];
      for (var i = 0; i < ids.length; i += 50) {
        var chunk = ids.slice(i, i + 50);
        var r = await fetchAll(function () { return sb.from('session_signups').select('session_id,person_id,status,rsa,coda,interval_fail_run,interval_runs').in('session_id', chunk); });
        signs = signs.concat(r.data || []);
      }
      signs = signs.filter(function (s) { return ['no_show', 'withdrawn', 'waitlist'].indexOf(s.status) < 0; });
      var pids = {}; signs.forEach(function (s) { if (s.person_id) pids[s.person_id] = 1; });
      var plist = Object.keys(pids), peeps = {};
      for (var j = 0; j < plist.length; j += 200) {
        var pchunk = plist.slice(j, j + 200);
        var pr = await fetchAll(function () { return sb.from('people').select('id,ussf_id,first_name,last_name,gender').in('id', pchunk); });
        (pr.data || []).forEach(function (p) { peeps[String(p.id)] = p; });
      }
      var rows = [];
      signs.forEach(function (s) {
        var x = byId[String(s.session_id)], p = peeps[String(s.person_id)];
        if (!x || !p) return;
        var kind = stdKey(x), std = FIT[kind], pro = FIT_PROTO[kind];
        var g = p.gender === 'male' ? 'Male' : p.gender === 'female' ? 'Female' : '';
        var ussf = String(p.ussf_id || ''); if (/^manual-/i.test(ussf)) ussf = '';
        var base = function () { return [ussf, p.first_name || '', p.last_name || '', g, 'Referee', x.date, pro.purpose, pro.g, pro.c, '', 'December 2024', '', '', '', '', '', '', '', '', '', '', '', '', '', 'Yes', '', '']; };
        var a = rsaVerdict(s.rsa, std.rsa);
        if (a === 'pass' || a === 'fail') {
          var row = base(); row[9] = 'Repeated Sprint Ability 40m';
          for (var k = 0; k < 7; k++) { var v = (s.rsa || [])[k]; if (v != null && v !== '') row[11 + k] = Number(v); }
          row[23] = a === 'pass' ? 'Pass' : 'Fail';
          rows.push(row);
        }
        var b = intervalVerdict(s);
        if (b === 'pass' || b === 'fail') {
          var row2 = base(); row2[9] = 'Interval Test 75m / 25m';
          row2[20] = std.run; row2[21] = std.walk;
          row2[22] = b === 'fail' ? Math.max(0, (s.interval_fail_run || 1) - 1) : (s.interval_runs || INTERVAL_RUNS);
          row2[23] = b === 'pass' ? 'Pass' : 'Fail';
          rows.push(row2);
        }
        var c = codaVerdict(s.coda, std.coda);
        if (c === 'pass' || c === 'fail') {
          var row3 = base(); row3[4] = 'Assistant Referee'; row3[8] = 'Category 1'; row3[9] = 'CODA';
          var tr = (s.coda || []).filter(function (v) { return v != null && v !== ''; });
          if (tr[0] != null) row3[18] = Number(tr[0]);
          if (tr[1] != null) row3[19] = Number(tr[1]);
          row3[23] = c === 'pass' ? 'Pass' : 'Fail';
          row3[25] = 'CODA run during a referee fitness session';
          rows.push(row3);
        }
      });
      var m = $('sesExpMsg');
      if (!rows.length) { if (m) { m.hidden = false; m.className = 'msg'; m.textContent = t('fitExportNone'); } return; }
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([FIT_SUBMIT_HEAD].concat(rows)), 'State Submission');
      XLSX.writeFile(wb, 'CO-State-Fitness-Submission-' + todayStr() + '.xlsx');
      if (m) { m.hidden = false; m.className = 'msg good'; m.textContent = t('fitExportDone').replace('{n}', rows.length); }
    } catch (e) {
      var m2 = $('sesExpMsg'); if (m2) { m2.hidden = false; m2.className = 'msg bad'; m2.textContent = String(e && e.message || e); }
    } finally { busy(false); }
  }
  async function openSession(id) {
    SES.open = id; busy(true);
    SES.ckCode = null; SES.imp = null;
    var xo = sessionById(id); if (xo && xo.checkin_open) { var ck = await sb.rpc('session_checkin_code', { p_session: id }); SES.ckCode = ck.error ? null : ck.data; }
    var r = await sb.from('session_signups').select('id,person_id,name,status,result,bib,rsa,interval_warn_run,interval_fail_run,interval_runs,coda,waiver_at,created_at,checked_in_at').eq('session_id', id).order('bib', { nullsFirst: false }).order('created_at');
    busy(false); SES.roster = r.data || []; renderSetup();
  }
  function wireSessionsSetup(root) {
    var nb = $('sesNew'); if (nb) nb.onclick = function () { SES.form = { kind: 'fitness', standard: 'national', bulletin: true, title: '', date: todayStr(), capacity: '', start_time: '', end_time: '', venue: '', address: '', open_to: 'all', notes: '', fee: '' }; renderSetup(); };
    var cf = $('sesCancelForm'); if (cf) cf.onclick = function () { SES.form = null; renderSetup(); };
    root.querySelectorAll('[data-ses-kind]').forEach(function (b) { b.onclick = function () { SES.form.kind = b.getAttribute('data-ses-kind'); SES.form.title = $('sesTitle').value; renderSetup(); }; });
    root.querySelectorAll('[data-ses-std]').forEach(function (b) { b.onclick = function () { SES.form.standard = b.getAttribute('data-ses-std'); SES.form.title = $('sesTitle').value; renderSetup(); }; });
    var sv = $('sesSave'); if (sv) sv.onclick = async function () {
      var f = SES.form; f.title = $('sesTitle').value.trim(); f.date = $('sesDate').value; f.capacity = $('sesCap').value ? parseInt($('sesCap').value, 10) : null; f.start_time = $('sesStart').value || null; f.end_time = $('sesEnd').value || null; f.venue = $('sesVenue').value.trim(); f.address = $('sesAddr').value.trim(); f.open_to = $('sesOpen').value; f.join_code = $('sesCode').value.trim(); f.notes = $('sesNotes').value.trim(); f.bulletin = !!($('sesBul') && $('sesBul').checked); f.fee = $('sesFee').value;
      if (!f.title || !f.date) { say('sesFormMsg', t('sesNeedTitleDate'), 'bad'); return; }
      sv.disabled = true;
      if (f.id) {
        // Changing a session that exists: the sign-ups stay with it.
        var was = sessionById(f.id);
        var upd = { title: f.title, date: f.date, start_time: f.start_time, end_time: f.end_time, venue: f.venue, address: f.address, capacity: f.capacity, open_to: f.open_to, notes: f.notes, fee_cents: f.fee && parseFloat(f.fee) > 0 ? Math.round(parseFloat(f.fee) * 100) : null };
        if (f.open_to !== 'code') upd.join_code = null; else if (f.join_code) upd.join_code = f.join_code;
        var ru = await sb.from('sessions').update(upd).eq('id', f.id).select('id');
        if (ru.error || !(ru.data || []).length) { sv.disabled = false; say('sesFormMsg', (ru.error && ru.error.message) || t('sesEditFailed'), 'bad'); return; }
        // Its bulletin, when it has one, follows the new title and date.
        // Bulletins are written only through their own functions, so the old
        // one is cleared and a new one posted. Only this session's own
        // bulletin (same title, ending on its old date, words the Hub wrote).
        if (was) { try {
          var olds = [sesBulText(was, 'en').title, sesBulText(was, 'es').title];
          var ob = await sb.from('announcements').select('id,body,end_date').in('title', olds).eq('active', true).eq('end_date', was.date);
          var mineB = ((ob && ob.data) || []).filter(function (b) { return sesBulAuto(b.body); });
          for (var bi = 0; bi < mineB.length; bi++) await sb.rpc('clear_bulletin', { p_id: mineB[bi].id });
          if (mineB.length && f.open_to !== 'invite') { var nw = sesBulText(f); await sb.rpc('post_bulletin', { p_title: nw.title, p_body: nw.body, p_start: todayStr(), p_end: f.date, p_severity: 'info' }); }
        } catch (e) {} }
        SES.form = null; await loadSessions_(); await openSession(f.id); return;
      }
      var r = await sb.from('sessions').insert({ org_id: S.me.org_id, kind: f.kind, title: f.title, date: f.date, start_time: f.start_time, end_time: f.end_time, venue: f.venue, address: f.address, capacity: f.capacity, open_to: f.open_to, join_code: f.open_to === 'code' && f.join_code ? f.join_code : null, notes: f.notes, standard: f.kind === 'fitness' ? f.standard : null, fee_cents: f.fee && parseFloat(f.fee) > 0 ? Math.round(parseFloat(f.fee) * 100) : null, created_by: S.me.first_name + ' ' + S.me.last_name });
      if (r.error) { sv.disabled = false; say('sesFormMsg', r.error.message, 'bad'); return; }
      // A bulletin so referees hear about it on Your day without anyone sending an email.
      if (f.bulletin && f.open_to !== 'invite') { try { var nb2 = sesBulText(f); await sb.rpc('post_bulletin', { p_title: nb2.title, p_body: nb2.body, p_start: todayStr(), p_end: f.date, p_severity: 'info' }); } catch (e) {} }
      SES.form = null; await loadSessions_();
      var made = SES.list.concat(SES.past).filter(function (y) { return y.title === f.title && y.date === f.date; }).sort(function (a, b) { return b.id - a.id; })[0];
      if (made) await openSession(made.id); else renderSetup();
    };
    root.querySelectorAll('[data-ses-open]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); openSession(parseInt(a.getAttribute('data-ses-open'), 10)); }; });
    var vs = $('sesVideoSave'); if (vs) vs.onclick = async function () {
      vs.disabled = true;
      var u = $('sesVideoUrl').value.trim();
      var r = await sb.from('sessions').update({ video_url: u || null }).eq('id', SES.open);
      vs.disabled = false;
      if (r.error) { say('sesVideoMsg', r.error.message, 'bad'); return; }
      var vx = sessionById(SES.open); if (vx) vx.video_url = u || null;
      say('sesVideoMsg', t('sesVideoSaved'), 'ok');
    };
    var bk = $('sesBack'); if (bk) bk.onclick = function () { SES.open = null; renderSetup(); };
    var ckt = $('sesCkToggle'); if (ckt) ckt.onclick = async function () {
      var x = sessionById(SES.open); if (!x) return; ckt.disabled = true;
      var r = await sb.rpc('session_checkin_set', { p_session: x.id, p_open: !x.checkin_open });
      if (r.error) { ckt.disabled = false; say('sesCkMsg', r.error.message, 'bad'); return; }
      x.checkin_open = !x.checkin_open; await openSession(x.id);
    };
    var sl = $('sesSeal'); if (sl) sl.onchange = async function () {
      var v = sl.checked ? 'crest_academy' : null, r = await sb.from('sessions').update({ earns_title: v }).eq('id', SES.open);
      if (r.error) { sl.checked = !sl.checked; say('sesSealMsg', r.error.message, 'bad'); return; }
      var x = sessionById(SES.open); if (x) x.earns_title = v; say('sesSealMsg', t(v ? 'sesSealOn' : 'sesSealOff'), 'ok');
    };
    var ifl = $('sesImpFile'); if (ifl) ifl.onchange = async function () {
      var f = ifl.files && ifl.files[0]; if (!f) return;
      try {
        await loadXlsxLib();
        var wb = XLSX.read(await f.arrayBuffer(), { type: 'array' });
        var got = rowsToLines(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' }));
        SES.impAlt = got.alt; $('sesImpText').value = got.lines.join('\n');
        say('sesImpMsg', t('sesImpRead').replace('{n}', got.lines.length), got.lines.length ? 'ok' : 'bad');
      } catch (e) { say('sesImpMsg', t('sesImpFileBad'), 'bad'); }
    };
    var ig = $('sesImpGo'); if (ig) ig.onclick = async function () {
      var got = rowsToLines(String($('sesImpText').value || '').split(/\r?\n/).map(function (v) { return v.split('\t'); }));
      var lines = got.lines, alt = Object.assign({}, SES.impAlt || {}, got.alt);
      if (!lines.length) { say('sesImpMsg', t('sesImpEmpty'), 'bad'); return; }
      ig.disabled = true;
      var att = !!$('sesImpAtt').checked;
      var r = await sb.rpc('session_import', { p_session: SES.open, p_lines: lines, p_attended: att });
      if (r.error) { ig.disabled = false; say('sesImpMsg', r.error.message, 'bad'); return; }
      var keep = r.data || {};
      // A name that matched nobody, or two people, gets a second try by the email from the same row.
      var again = (keep.not_found || []).concat(keep.ambiguous || []).filter(function (l) { return alt[l]; });
      if (again.length) {
        var r2 = await sb.rpc('session_import', { p_session: SES.open, p_lines: again.map(function (l) { return alt[l]; }), p_attended: att });
        if (!r2.error && r2.data) {
          var miss = {}; (r2.data.not_found || []).concat(r2.data.ambiguous || []).forEach(function (e) { miss[e] = 1; });
          var fixed = {}; again.forEach(function (l) { if (!miss[alt[l]]) fixed[l] = 1; });
          keep.not_found = (keep.not_found || []).filter(function (l) { return !fixed[l]; });
          keep.ambiguous = (keep.ambiguous || []).filter(function (l) { return !fixed[l]; });
          keep.added = (keep.added || []).concat(r2.data.added || []); keep.already = (keep.already || []).concat(r2.data.already || []);
        }
      }
      SES.impAlt = null; await openSession(SES.open); SES.imp = keep; renderSetup();
    };
    var pr = $('sesPrint'); if (pr) pr.onclick = function () { window.print(); };
    var ex = $('sesExport'); if (ex) ex.onclick = function () { ex.disabled = true; exportFitnessSubmission().then(function () { ex.disabled = false; }); };
    var cl = $('sesClose'); if (cl) cl.onclick = async function () {
      var x = sessionById(SES.open); if (!x) return;
      var n = (SES.roster || []).filter(function (r0) { return r0.status !== 'withdrawn' && r0.status !== 'waitlist'; }).length, off = x.active;
      if (!window.confirm(t(off ? 'sesCancelConfirm' : 'sesReopenConfirm').replace('{title}', function () { return x.title; }).replace('{n}', n))) return;
      cl.disabled = true;
      var r = await sb.from('sessions').update({ active: !off }).eq('id', x.id).select('id');
      if (r.error || !(r.data || []).length) { cl.disabled = false; window.alert((r.error && r.error.message) || t('sesEditFailed')); return; }
      // Its bulletin goes with it, so nobody reads about a session that is not there.
      if (off) { var down = false; try { down = await sesBulClear(x); } catch (e) {} if (!down) window.alert(t('sesBulStuck')); }
      else if (x.open_to !== 'invite' && x.date >= todayStr() && window.confirm(t('sesReopenBul'))) {
        try { await sesBulClear(x); var nb3 = sesBulText(x); var pb = await sb.rpc('post_bulletin', { p_title: nb3.title, p_body: nb3.body, p_start: todayStr(), p_end: x.date, p_severity: 'info' }); if (pb.error || !pb.data || pb.data.ok === false) throw 0; } catch (e) { window.alert(t('sesBulNot')); }
      }
      SES.open = null; await loadSessions_(); renderSetup();
    };
    var sed = $('sesEdit'); if (sed) sed.onclick = function () {
      var x = sessionById(SES.open); if (!x) return;
      SES.form = { id: x.id, kind: x.kind, standard: x.standard, bulletin: false, title: x.title || '', date: x.date, capacity: x.capacity || '', start_time: hhmm(x.start_time), end_time: hhmm(x.end_time), venue: x.venue || '', address: x.address || '', open_to: x.open_to || 'all', notes: x.notes || '', fee: x.fee_cents ? String(x.fee_cents / 100) : '', join_code: '' };
      SES.open = null; renderSetup(); var st0 = $('sesTitle'); if (st0) st0.scrollIntoView({ block: 'center' });
    };
    var dl = $('sesDelete'); if (dl) dl.onclick = async function () { var x = sessionById(SES.open); if (!x || !window.confirm(t('sesDeleteConfirm').replace('{title}', x.title))) return; var r = await sb.from('sessions').delete().eq('id', x.id); if (r.error) { say('fitMsg', r.error.message, 'bad'); return; } var gone = false; try { gone = await sesBulClear(x); } catch (e) {} if (!gone) window.alert(t('sesBulStuck')); SES.open = null; await loadSessions_(); renderSetup(); };
    root.querySelectorAll('[data-ses-res]').forEach(function (b) { b.onclick = async function () {
      var id = parseInt(b.getAttribute('data-ses-res'), 10), st = b.getAttribute('data-res');
      var r = await sb.from('session_signups').update({ status: st, updated_at: new Date().toISOString() }).eq('id', id);
      if (r.error) return;
      SES.roster.forEach(function (x) { if (x.id === id) x.status = st; }); renderSetup();
    }; });
    // ── Fitness sheet. Each cell saves on its own; the verdict is recomputed and written to status.
    var ses = sessionById(SES.open), std = ses ? fitStd(ses) : FIT.national;
    var rowOf = function (id) { return SES.roster.filter(function (y) { return y.id === id; })[0]; };
    var saveRow = async function (r, patch) {
      Object.keys(patch).forEach(function (k) { r[k] = patch[k]; });
      var ov = fitOverall(r, std), stored = ['passed', 'failed', 'premium'];
      if (ov !== r.status && (stored.indexOf(ov) >= 0 || (ov === 'signed' && stored.indexOf(r.status) >= 0))) { patch.status = ov; r.status = ov; }
      patch.updated_at = new Date().toISOString();
      var res = await sb.from('session_signups').update(patch).eq('id', r.id);
      if (res.error) { say('fitMsg', res.error.message, 'bad'); return false; }
      return true;
    };
    var numOrNull = function (v) { return v === '' ? null : Math.round(Number(v) * 100) / 100; };
    var onNum = function (sel, fn) { root.querySelectorAll(sel).forEach(function (i) { i.onchange = async function () { var r = rowOf(parseInt(i.getAttribute(sel.slice(1, -1)), 10)); if (!r) return; if (await saveRow(r, fn(r, i))) renderSetup(); }; }); };
    root.querySelectorAll('[data-fit-bib]').forEach(function (i) { i.onchange = function () { var r = rowOf(parseInt(i.getAttribute('data-fit-bib'), 10)); if (r) saveRow(r, { bib: i.value ? parseInt(i.value, 10) : null }); }; });
    onNum('[data-fit-rsa]', function (r, i) { var k = parseInt(i.getAttribute('data-i'), 10), times = (r.rsa || []).slice(); while (times.length < 7) times.push(null); times[k] = numOrNull(i.value); return { rsa: times }; });
    onNum('[data-fit-coda]', function (r, i) { var k = parseInt(i.getAttribute('data-i'), 10), times = (r.coda || []).slice(); while (times.length < 2) times.push(null); times[k] = numOrNull(i.value); return { coda: times }; });
    onNum('[data-fit-warn-run]', function (r, i) { return { interval_warn_run: i.value ? parseInt(i.value, 10) : null }; });
    onNum('[data-fit-fail-run]', function (r, i) { var n = i.value ? parseInt(i.value, 10) : null; return { interval_fail_run: n, interval_runs: n ? n - 1 : r.interval_runs }; });
    onNum('[data-fit-runs]', function (r, i) { return { interval_runs: i.value ? parseInt(i.value, 10) : null }; });
    var curRun = function () { return window.Pacer && Pacer.state.on ? Pacer.state.run : SES.pacerRun; };
    // Warning at the current run. A second late foot is Out at the current run.
    root.querySelectorAll('[data-fit-warn]').forEach(function (b) { b.onclick = async function () { var r = rowOf(parseInt(b.getAttribute('data-fit-warn'), 10)); if (!r) return; var n = curRun() || 1; var patch = r.interval_warn_run ? { interval_fail_run: n, interval_runs: n - 1 } : { interval_warn_run: n }; if (await saveRow(r, patch)) renderSetup(); }; });
    root.querySelectorAll('[data-fit-out]').forEach(function (b) { b.onclick = async function () { var r = rowOf(parseInt(b.getAttribute('data-fit-out'), 10)); if (!r) return; var n = curRun() || 1; if (await saveRow(r, { interval_fail_run: n, interval_runs: n - 1 })) renderSetup(); }; });
    root.querySelectorAll('[data-fit-done]').forEach(function (b) { b.onclick = async function () { var r = rowOf(parseInt(b.getAttribute('data-fit-done'), 10)); if (!r) return; if (await saveRow(r, { interval_runs: INTERVAL_RUNS })) renderSetup(); }; });
    var ad = $('fitAllDone'); if (ad) ad.onclick = async function () { if (!window.confirm(t('fitAllDoneConfirm'))) return; for (var i = 0; i < SES.roster.length; i++) { var r = SES.roster[i]; if (r.status === 'no_show' || r.status === 'withdrawn' || r.interval_fail_run || (r.interval_runs || 0) >= INTERVAL_RUNS) continue; await saveRow(r, { interval_runs: INTERVAL_RUNS }); } renderSetup(); };
    root.querySelectorAll('[data-fit-ns]').forEach(function (b) { b.onclick = async function () { var r = rowOf(parseInt(b.getAttribute('data-fit-ns'), 10)); if (!r) return; var st = r.status === 'no_show' ? 'signed' : 'no_show'; r.status = st; var res = await sb.from('session_signups').update({ status: st, updated_at: new Date().toISOString() }).eq('id', r.id); if (res.error) { say('fitMsg', res.error.message, 'bad'); return; } renderSetup(); }; });
    root.querySelectorAll('[data-fit-drop]').forEach(function (b) { b.onclick = async function () { var r = rowOf(parseInt(b.getAttribute('data-fit-drop'), 10)); if (!r || !window.confirm(t('fitRemoveConfirm').replace('{name}', r.name))) return; var res = await sb.from('session_signups').delete().eq('id', r.id); if (res.error) { say('fitMsg', res.error.message, 'bad'); return; } SES.roster = SES.roster.filter(function (y) { return y.id !== r.id; }); renderSetup(); }; });
    // The pacer: audio from this phone, run counter drives Warning and Out. Re-rendering never restarts it.
    if (window.Pacer) {
      Pacer.state.onTick = function (P) { var c = $('pcCount'), ph = $('pcPhase'); if (c) c.textContent = String(P.run); if (ph) { ph.className = 'phase ' + (P.phase === 'run' ? 'run' : P.phase === 'walk' ? 'walk' : 'rest'); ph.textContent = P.phase === 'ready' ? t('fitReady') + ' ' + P.left : P.phase === 'run' ? t('fitRun') + ' ' + P.left : P.phase === 'walk' ? t('fitWalk') + ' ' + P.left : t('fitRunNow'); } if (!P.on) { SES.pacerRun = P.run; if (SES.open) renderSetup(); } };
      var ps = $('pcStart'); if (ps) ps.onclick = function () { Pacer.start(std.run, std.walk, INTERVAL_RUNS); renderSetup(); };
      var pq = $('pcStop'); if (pq) pq.onclick = function () { Pacer.stop(); };
    }
    var pm = $('pcMinus'); if (pm) pm.onclick = function () { SES.pacerRun = Math.max(0, SES.pacerRun - 1); $('pcCount').textContent = String(SES.pacerRun); };
    var pp = $('pcPlus'); if (pp) pp.onclick = function () { SES.pacerRun = Math.min(INTERVAL_RUNS, SES.pacerRun + 1); $('pcCount').textContent = String(SES.pacerRun); };
    var fp = $('fitPrint'); if (fp) fp.onclick = function () { window.print(); };
  }

  // ── Your day ─────────────────────────────────────────────────────
  function nextGame() {
    var now = Date.now();
    var upcoming = S.games.filter(function (g) { return new Date(g.kickoff).getTime() > now - 100 * 60000; });
    return upcoming[0] || null;
  }
  // The big number only. Runs once a minute without touching the rest of
  // the screen or the network, so a phone on a field all day does no work.
  function tickCountdown() {
    var g = nextGame(); if (!g) return;
    var mins = Math.round((new Date(g.kickoff).getTime() - Date.now()) / 60000);
    if (isHQ(g)) { $('countN').textContent = clock(g.kickoff).replace(/\s?[AP]M/i, ''); $('countW').innerHTML = t('siteOpens'); }
    else if (mins >= 0 && mins < 120) { $('countN').textContent = mins; $('countW').innerHTML = t('minutesToKickoff'); }
    else if (mins >= 120) { $('countN').textContent = Math.floor(mins / 60); $('countW').innerHTML = t('hoursToKickoff'); }
    else { $('countN').textContent = Math.abs(mins); $('countW').innerHTML = t('kickedOff') + '<br>' + t('minAgo'); }
  }
  // ── Assigning: the quiet build. Referee side renders only for the demo
  //    roster; the assignor board only behind the assigning unlock. ─────
  var ASG = { board: null, from: null, to: null, form: null, pick: null, q: '', cand: null, sel: null, warns: null, roster: null, rq: '', rcand: null, edit: null, filt: {}, draftMode: false, brQ: '', brCand: null, brSel: null, br: null, brPick: null };
  function asgSlotWord(s) { return s === 'cr' ? 'CR' : s === 'ar1' ? 'AR1' : s === 'ar2' ? 'AR2' : s === 'coach' ? t('asgCoachWord') : '4TH'; }
  function asgGameLine(o) { return dayShort(o.date) + ', ' + clock(o.kickoff) + ', ' + (o.venue || '') + (o.field ? ', ' + fieldShort(o.field) : ''); }
  var AV = { day: null, from: '', to: '' };
  // Grade shorthand beside a picker name. The codes read the same in both languages.
  function licTag(x) {
    var L = String(x.license || '');
    var s = L === 'International' ? 'INT' : L === 'Pro' ? 'PRO' : L === 'National' ? 'NAT'
          : L === 'Regional' ? 'REG' : L === 'Digital' ? 'DRL' : L === 'Grassroots' ? 'GR' : '';
    return (s ? ' · ' + s : '') + (x.drl && s !== 'DRL' ? ' · DRL' : '');
  }
  function minClock(m) { if (m === 1440) return t('avMidnight'); var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function dayWins(ds) { return ((S.asg && S.asg.availability) || []).filter(function (x) { return x.date === ds; }).sort(function (a, b) { return a.from_min - b.from_min; }); }
  function asgAvailHtml() {
    var a = S.asg, today = todayStr();
    var start = new Date(today + 'T12:00:00'); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    var weeks = [], d = new Date(start), end = shiftDate(today, 27);
    for (var w = 0; w < 5; w++) { var row = []; for (var i = 0; i < 7; i++) { row.push(iso(d)); d.setDate(d.getDate() + 1); } weeks.push(row); if (row[6] >= end) break; }
    var dows = S.lang === 'es' ? ['L', 'M', 'X', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    var monthOf = function (ds) { return new Date(ds + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short' }); };
    var short = function (m) { var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + (h < 12 ? 'a' : 'p'); };
    var cells = weeks.map(function (row) {
      return '<div class="avweek">' + row.map(function (ds) {
        var past = ds < today, dt = new Date(ds + 'T12:00:00');
        if (past) return '<div class="avday past"><span class="n">' + dt.getDate() + '</span></div>';
        var ws = dayWins(ds);
        // Marked days draw their windows as a 24-hour rail: the day at a
        // glance, like a broadcast schedule.
        var lbl;
        if (!ws.length) lbl = '+';
        else {
          var segs = ws.map(function (x) { return '<i style="left:' + (100 * x.from_min / 1440).toFixed(1) + '%;width:' + (100 * (x.to_min - x.from_min) / 1440).toFixed(1) + '%"></i>'; }).join('');
          var wtxt = (ws.length === 1 && ws[0].from_min === 0 && ws[0].to_min === 1440) ? esc(t('avAllShort')) : short(ws[0].from_min) + '-' + (ws[0].to_min === 1440 ? '12a' : short(ws[0].to_min)) + (ws.length > 1 ? ' +' + (ws.length - 1) : '');
          lbl = '<span class="avtl">' + segs + '</span><span class="avtlbl">' + wtxt + '</span>';
        }
        return '<div class="avday' + (ds === AV.day ? ' games' : '') + (ds === today ? ' today' : '') + '"><span class="n">' + (dt.getDate() === 1 || ds === today ? monthOf(ds) + ' ' : '') + dt.getDate() + '</span><button class="avh' + (ws.length ? ' on' : '') + '" data-avday="' + ds + '" aria-label="' + esc(dayLong(ds)) + '" style="font-size:10px;line-height:1.25;min-height:34px;padding:2px 1px">' + lbl + '</button></div>';
      }).join('') + '</div>';
    }).join('');
    var ed = '';
    if (AV.day && AV.day >= today) {
      var ws2 = dayWins(AV.day);
      var dowName = new Date(AV.day + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'long' });
      ed = '<div class="card" style="gap:8px;margin-top:10px"><b>' + esc(dayLong(AV.day)) + '</b>' +
        (ws2.length ? ws2.map(function (x) { return '<div class="rowline"><div>' + esc(minClock(x.from_min) + ' · ' + t('avDoneBy').replace('{t}', minClock(x.to_min))) + '</div><button class="chip-btn small" data-avdel="' + x.id + '" aria-label="' + esc(t('avRemove')) + '">✕</button></div>'; }).join('') : '<div class="hint">' + esc(t('avNoneDay')) + '</div>') +
        '<div class="chips"><button class="chip-btn small" data-avpre="0|1440">' + esc(t('avAllDay')) + '</button><button class="chip-btn small" data-avpre="0|720">' + esc(t('avMorning')) + '</button><button class="chip-btn small" data-avpre="720|1440">' + esc(t('avAfternoon')) + '</button></div>' +
        '<div class="grid2"><div><label class="hint" for="avFrom">' + esc(t('avFrom')) + '</label><input id="avFrom" type="time" value="' + esc(AV.from) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div><div><label class="hint" for="avTo">' + esc(t('avTo')) + '</label><input id="avTo" type="time" value="' + esc(AV.to) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div></div>' +
        '<div class="actions" style="padding:0"><button class="btn primary small" id="avAddW">' + esc(t('avAdd')) + '</button>' + (ws2.length ? '<button class="btn outline small" id="avCopyW">' + esc(t('avCopyDow').replace('{dow}', dowName)) + '</button>' : '') + '</div>' +
        '<label class="hint" for="avNote" style="display:block;margin-top:2px">' + esc(t('avNoteLbl')) + '</label>' +
        '<input id="avNote" maxlength="140" value="' + esc((ws2.filter(function (x) { return x.note; })[0] || {}).note || '') + '" placeholder="' + esc(t('avNotePh')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
        (ws2.length ? '<div class="actions" style="padding:0"><button class="btn outline small" id="avNoteSave">' + esc(t('avNoteSave')) + '</button></div>' : '<div class="hint">' + esc(t('avNoteRides')) + '</div>') +
        '<div class="msg" id="avWMsg" hidden></div></div>';
    }
    var n = ((a && a.availability) || []).length;
    var mFmt = function (ds) { return new Date(ds + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'long' }); };
    var m1 = mFmt(weeks[0][0]), m2 = mFmt(weeks[weeks.length - 1][6]);
    var caption = '<div class="avmonth">' + esc(m1 === m2 ? m1 : m1 + ' · ' + m2) + '</div>';
    return fold('asgavail', t('asgAvailTitle'), n, caption + '<div class="avcal"><div class="avweek head">' + dows.map(function (x) { return '<div class="avdow">' + x + '</div>'; }).join('') + '</div>' + cells + '</div><div class="hint">' + esc(t('avPick')) + '</div>' + ed + '<div class="hint">' + esc(t('asgAvailHint')) + '</div>', n === 0);
  }
  function asgDayHtml() {
    var a = S.asg;
    if (!a || !a.demo) return '';
    var offered = (a.offers || []).filter(function (o) { return o.status === 'offered'; });
    var accepted = (a.offers || []).filter(function (o) { return o.status === 'accepted'; });
    var expWhen = function (o) {
      var off = new Date(o.offered_at).getTime(), ko = new Date(o.kickoff).getTime();
      var e = Math.min(isNaN(off) ? Infinity : off + 48 * 3600000, isNaN(ko) ? Infinity : ko);
      if (!isFinite(e)) return '';
      return new Date(e).toLocaleString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    };
    var offCards = offered.map(function (o) {
      var ew = expWhen(o);
      return '<div class="card" style="border-color:var(--gold);gap:6px"><b>' + esc(t('asgOfferTitle')) + '</b><div>' + esc(asgGameLine(o)) + '. ' + esc(o.competition || '') + (o.age_group ? ', ' + esc(o.age_group) : '') + '. <b>' + asgSlotWord(o.slot) + '</b></div>' + (o.note ? '<div class="hint">' + esc(o.note) + '</div>' : '') + (ew ? '<div class="hint">' + esc(t('asgExpires').replace('{t}', ew)) + '</div>' : '') +
        '<div class="actions" style="padding:0"><button class="btn primary" data-asg-resp="accept" data-oid="' + o.id + '">' + esc(t('asgAccept')) + '</button><button class="btn outline" data-asg-resp="decline" data-oid="' + o.id + '">' + esc(t('asgDecline')) + '</button></div></div>';
    }).join('');
    var accList = accepted.length ? fold('asgacc', t('asgAccepted'), accepted.length, accepted.map(function (o) {
      return '<div class="rowline"><div><b>' + esc(asgGameLine(o)) + '</b><br><span class="hint">' + esc(o.competition || '') + ', ' + asgSlotWord(o.slot) + '</span></div><button class="chip-btn small" data-asg-resp="turn_back" data-oid="' + o.id + '">' + esc(t('asgTurnBack')) + '</button></div>';
    }).join(''), false) : '';
    return offCards + accList + asgAvailHtml() + '<div class="msg" id="asgMsg" hidden></div>';
  }
  function wireAsgDay(root) {
    root.querySelectorAll('[data-asg-resp]').forEach(function (b) { b.onclick = async function () {
      var act = b.getAttribute('data-asg-resp'), reason = null;
      if (act === 'turn_back') {
        reason = window.prompt(t('asgTurnWhy'));
        if (reason === null) return;
        if (!reason.trim()) { say('asgMsg', t('asgTurnNeedsWhy'), 'bad'); return; }
      }
      b.disabled = true;
      var r = await sb.rpc('asg_respond', { p_offer: parseInt(b.getAttribute('data-oid'), 10), p_action: act, p_reason: reason });
      if (r.error || !r.data) { b.disabled = false; say('asgMsg', r.error ? r.error.message : t('reviewFailed'), 'bad'); return; }
      var my = await sb.rpc('asg_my'); S.asg = my.data || S.asg;
      await loadDay(); renderAll();
    }; });
    var redraw = async function (refetch) {
      if (refetch) { var m = await sb.rpc('asg_my'); if (m.data) S.asg = m.data; }
      $('asgLine').innerHTML = asgDayHtml(); wireAsgDay($('asgLine'));
    };
    var addWins = async function (dates, from, to) {
      var have = {};
      (S.asg.availability || []).forEach(function (x) { have[x.date + '|' + x.from_min + '|' + x.to_min] = 1; });
      var nv = null; var ni = $('avNote'); if (ni && ni.value.trim()) nv = ni.value.trim();
      var rows = dates.filter(function (ds) { return !have[ds + '|' + from + '|' + to]; })
        .map(function (ds) { return { org_id: S.me.org_id, person_id: S.me.person_id, date: ds, from_min: from, to_min: to, note: nv }; });
      if (!rows.length) return null;
      return await sb.from('ref_availability').insert(rows);
    };
    root.querySelectorAll('[data-avday]').forEach(function (c) { c.onclick = function () { var iv = $('avFrom'); if (iv) AV.from = iv.value; var it = $('avTo'); if (it) AV.to = it.value; AV.day = c.getAttribute('data-avday'); redraw(false); }; });
    root.querySelectorAll('[data-avpre]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var p = b.getAttribute('data-avpre').split('|');
      var r = await addWins([AV.day], parseInt(p[0], 10), parseInt(p[1], 10));
      if (r && r.error) { b.disabled = false; say('avWMsg', r.error.message, 'bad'); return; }
      redraw(true);
    }; });
    var aw = $('avAddW'); if (aw) aw.onclick = async function () {
      var f = $('avFrom').value, to = $('avTo').value;
      if (!f || !to) { say('avWMsg', t('avNeedTimes'), 'bad'); return; }
      var fm = parseInt(f.slice(0, 2), 10) * 60 + parseInt(f.slice(3, 5), 10);
      var tm = parseInt(to.slice(0, 2), 10) * 60 + parseInt(to.slice(3, 5), 10);
      if (tm === 0) tm = 1440;
      if (tm <= fm) { say('avWMsg', t('avBadOrder'), 'bad'); return; }
      aw.disabled = true;
      var r = await addWins([AV.day], fm, tm);
      if (r && r.error) { aw.disabled = false; say('avWMsg', r.error.message, 'bad'); return; }
      AV.from = ''; AV.to = '';
      redraw(true);
    };
    root.querySelectorAll('[data-avdel]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var r = await sb.from('ref_availability').delete().eq('person_id', S.me.person_id).eq('id', parseInt(b.getAttribute('data-avdel'), 10));
      if (r.error) { b.disabled = false; say('avWMsg', r.error.message, 'bad'); return; }
      redraw(true);
    }; });
    var ns = $('avNoteSave'); if (ns) ns.onclick = async function () {
      var v = $('avNote').value.trim() || null;
      ns.disabled = true;
      var r = await sb.from('ref_availability').update({ note: v }).eq('person_id', S.me.person_id).eq('date', AV.day);
      if (r.error) { ns.disabled = false; say('avWMsg', r.error.message, 'bad'); return; }
      redraw(true);
    };
    var cp = $('avCopyW'); if (cp) cp.onclick = async function () {
      cp.disabled = true;
      var today = todayStr(), targets = [];
      for (var k = 1; k <= 4; k++) { var dsk = shiftDate(AV.day, k * 7); if (dsk <= shiftDate(today, 27) && dsk >= today) targets.push(dsk); }
      var wins = dayWins(AV.day), err = null;
      for (var w = 0; w < wins.length; w++) { var r = await addWins(targets, wins[w].from_min, wins[w].to_min); if (r && r.error) err = r.error; }
      if (err) { cp.disabled = false; say('avWMsg', err.message, 'bad'); return; }
      redraw(true);
    };
  }
  async function loadAssign() {
    ASG.from = todayStr(); ASG.to = shiftDate(ASG.from, 20);
    var r = await Promise.all([
      sb.rpc('asg_board', { p_from: ASG.from, p_to: ASG.to }),
      sb.from('asg_demo').select('person_id')
    ]);
    ASG.board = r[0].data || [];
    var ids = (r[1].data || []).map(function (x) { return x.person_id; });
    ASG.roster = [];
    if (ids.length) { var p = await sb.from('people').select('id,first_name,last_name,zip').in('id', ids).order('last_name'); ASG.roster = p.data || []; }
  }
  function asgSlotChip(g, slot) {
    var off = (g.offers || []).filter(function (o) { return o.slot === slot && (o.status === 'draft' || o.status === 'offered' || o.status === 'accepted'); })[0];
    var filled = slot === 'coach' ? (off && off.status === 'accepted' ? off.name : '') : g[slot];
    if (filled) return '<span class="chip-btn small on" style="pointer-events:none">' + asgSlotWord(slot) + ' ' + esc(filled) + '</span>';
    if (off && off.status === 'draft') return '<button class="chip-btn small" style="border-style:dashed;color:var(--muted)" data-asg-wd="' + off.id + '">' + asgSlotWord(slot) + ' ' + esc(off.name || '') + ' · ' + esc(t('asgDraftWord')) + ' ✕</button>';
    if (off && off.status === 'offered') return '<button class="chip-btn small" style="border-color:var(--gold)" data-asg-wd="' + off.id + '">' + asgSlotWord(slot) + ' ' + esc(off.name || '') + ' · ' + esc(t('asgOfferedChip')) + ' ✕</button>';
    var picking = ASG.pick && ASG.pick.game_id === g.game_id && ASG.pick.slot === slot;
    return '<button class="chip-btn small' + (picking ? ' on' : '') + '" data-asg-slot="' + g.game_id + '|' + slot + '">' + asgSlotWord(slot) + ' · ' + esc(t('asgOpen')) + '</button>';
  }
  function assignHtml() {
    var inp = function (id, v, type, ph) { return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(v == null ? '' : v) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + ' style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    var f = ASG.form;
    var form = !f ? '<div class="pad" style="padding-top:12px"><button class="btn outline" id="asgNew" style="width:100%">' + esc(t('asgNewGame')) + '</button></div>' :
      '<div class="card" style="gap:8px"><b>' + esc(t('asgNewGame')) + '</b>' +
      '<div class="grid2"><div><label class="hint">' + esc(t('eodDate')) + '</label>' + inp('agDate', f.date, 'date') + '</div><div><label class="hint">' + esc(t('asgKick')) + '</label>' + inp('agTime', f.time, 'time') + '</div></div>' +
      '<label class="hint">' + esc(t('eodVenue')) + '</label>' + inp('agVenue', f.venue) +
      '<div class="grid2"><div><label class="hint">' + esc(t('asgFieldL')) + '</label>' + inp('agField', f.field) + '</div><div><label class="hint">' + esc(t('asgAge')) + '</label>' + inp('agAge', f.age, 'text', 'U12') + '</div></div>' +
      '<label class="hint">' + esc(t('asgComp')) + '</label>' + inp('agComp', f.comp) +
      '<div class="grid2"><div><label class="hint">' + esc(t('asgHome')) + '</label>' + inp('agHome', f.home) + '</div><div><label class="hint">' + esc(t('asgAway')) + '</label>' + inp('agAway', f.away) + '</div></div>' +
      '<div class="actions" style="padding:0"><button class="btn primary" id="asgCreate">' + esc(t('asgCreate')) + '</button><button class="btn outline" id="asgCancel">' + esc(t('neverMind')) + '</button></div><div class="msg" id="agMsg" hidden></div></div>';
    var pickBox = function (g) {
      if (!ASG.pick || ASG.pick.game_id !== g.game_id) return '';
      var warns = ASG.warns ? (ASG.warns.warnings || []) : null;
      // Who is already working this venue today, on any system. The cheapest
      // fill is standing right there, so they are tagged and float first.
      if (!ASG.atv || ASG.atv.game_id !== g.game_id) {
        ASG.atv = { game_id: g.game_id, ids: null };
        sb.rpc('asg_at_venue', { p_game: g.game_id }).then(function (r) {
          if (ASG.atv && ASG.atv.game_id === g.game_id) {
            ASG.atv.ids = {};
            (r.data || []).forEach(function (id) { ASG.atv.ids[id] = 1; });
            renderAssign();
          }
        });
      }
      var atv = ASG.atv && ASG.atv.game_id === g.game_id ? ASG.atv.ids : null;
      var here = function (id) { return atv && atv[id] ? ' · ' + t('asgAtVenue') : ''; };
      // Distance from each person's home zip to this venue, computed on the
      // phone from zips.json and the venues table. A Hub game whose venue is
      // not in the venues table simply shows no distances.
      if (!ASG.geo) {
        ASG.geo = { zips: null, ven: null };
        Promise.all([
          fetch('zips.json?v=' + VERSION).then(function (x) { return x.json(); }).catch(function () { return {}; }),
          loadVenues_()
        ]).then(function (rr) {
          ASG.geo.zips = rr[0] || {};
          ASG.geo.ven = {};
          (rr[1] || []).forEach(function (v) { if (v.lat != null && v.lon != null) ASG.geo.ven[String(v.name || '').trim().toLowerCase()] = [v.lat, v.lon]; });
          renderAssign();
        });
      }
      var vxy = ASG.geo && ASG.geo.ven ? ASG.geo.ven[String(g.venue || '').trim().toLowerCase()] : null;
      var milesTo = function (zip) {
        if (!vxy || !ASG.geo || !ASG.geo.zips || !zip) return null;
        var z = ASG.geo.zips[String(zip).slice(0, 5)];
        if (!z) return null;
        var dLat = (z[0] - vxy[0]) * 69, dLon = (z[1] - vxy[1]) * 69 * Math.cos(z[0] * Math.PI / 180);
        return Math.round(Math.sqrt(dLat * dLat + dLon * dLon));
      };
      var far = function (zip) { var m = milesTo(zip); return m == null ? '' : ' · ' + m + ' mi'; };
      // The demo group first: most offers go to them, one tap, no typing.
      var quick = (ASG.roster || []).map(function (p) { return '<button class="chip-btn small' + (ASG.sel && ASG.sel.person_id === p.id ? ' on' : '') + '" data-asg-cand="' + p.id + '" data-asg-nm="' + esc(p.first_name + ' ' + p.last_name) + '">' + esc(p.first_name + ' ' + p.last_name) + esc(here(p.id) || far(p.zip)) + '</button>'; }).join('');
      return '<div style="padding-top:8px"><div class="hint">' + esc(t('asgPickWho').replace('{slot}', asgSlotWord(ASG.pick.slot))) + '</div>' +
        (quick ? '<div class="chips" style="padding-top:8px">' + quick + '</div>' : '') +
        '<input id="asgQ" value="' + esc(ASG.q) + '" placeholder="' + esc(t('asgPickOther')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink);margin-top:6px">' +
        '<div class="chips" style="padding-top:8px">' + (ASG.cand || []).slice().sort(function (a, b) {
          var av = ((atv && atv[b.person_id]) ? 1 : 0) - ((atv && atv[a.person_id]) ? 1 : 0);
          if (av) return av;
          var ma = milesTo(a.zip), mb = milesTo(b.zip);
          return (ma == null ? 9999 : ma) - (mb == null ? 9999 : mb);
        }).map(function (x) { return '<button class="chip-btn small' + (ASG.sel && ASG.sel.person_id === x.person_id ? ' on' : '') + '" data-asg-cand="' + x.person_id + '" data-asg-nm="' + esc(x.name) + '">' + esc(x.name) + (x.minor ? ' ●' : '') + esc(licTag(x)) + esc(here(x.person_id) || far(x.zip)) + (x.cleared === false ? ' ⚠' : '') + '</button>'; }).join('') + '</div>' +
        (ASG.sel ? '<div style="padding-top:6px">' + (warns && warns.length ? warns.map(function (w) { return '<div class="hint" style="color:var(--goldtext)">⚠ ' + esc(t('asgWarn.' + w)) + '</div>'; }).join('') : '<div class="hint" style="color:var(--green, #3DBA63)">' + esc(t('asgNoWarn')) + '</div>') +
          '<div class="actions" style="padding:8px 0 0;flex-wrap:wrap"><button class="btn primary small" id="asgSend">' + esc(t(ASG.draftMode ? 'asgHold' : 'asgSend').replace('{name}', ASG.sel.name)) + '</button><button class="chip-btn small' + (ASG.draftMode ? ' on' : '') + '" id="asgDraftTog">' + esc(t('asgDraftMode')) + '</button></div></div>' : '') +
        '<div class="msg" id="asgPickMsg" hidden></div></div>';
    };
    var crewOf = function (g) {
      var out = [];
      ['cr', 'ar1', 'ar2', 'fourth', 'coach'].forEach(function (s) {
        var o = (g.offers || []).filter(function (x) { return x.slot === s && (x.status === 'offered' || x.status === 'accepted'); })[0];
        if (o) out.push({ slot: s, person_id: o.person_id, name: o.name });
      });
      return out;
    };
    var slotOpen = function (g, s) {
      var active = (g.offers || []).some(function (o) { return o.slot === s && (o.status === 'offered' || o.status === 'accepted'); });
      return !active && (s === 'coach' || !g[s]);
    };
    var nextGameFor = function (g) {
      return (ASG.board || []).filter(function (x) {
        return x.game_id !== g.game_id && x.status !== 'C' && x.venue === g.venue && new Date(x.kickoff) > new Date(g.kickoff);
      }).sort(function (x, y) { return new Date(x.kickoff) - new Date(y.kickoff); })[0] || null;
    };
  function avReadCal(avail) {
    var today = todayStr();
    var start = new Date(today + 'T12:00:00'); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    var weeks = [], d = new Date(start), end = shiftDate(today, 27);
    for (var w = 0; w < 5; w++) { var row = []; for (var i = 0; i < 7; i++) { row.push(iso(d)); d.setDate(d.getDate() + 1); } weeks.push(row); if (row[6] >= end) break; }
    var byDate = {}; (avail || []).forEach(function (x) { (byDate[x.date] = byDate[x.date] || []).push(x); });
    var dows = S.lang === 'es' ? ['L', 'M', 'X', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    var short = function (m) { var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + (h < 12 ? 'a' : 'p'); };
    var cells = weeks.map(function (row) {
      return '<div class="avweek">' + row.map(function (ds) {
        var past = ds < today, dt = new Date(ds + 'T12:00:00');
        var ws = (byDate[ds] || []).sort(function (x, y) { return x.from_min - y.from_min; });
        var inner = '';
        if (!past && ws.length) {
          var segs = ws.map(function (x) { return '<i style="left:' + (100 * x.from_min / 1440).toFixed(1) + '%;width:' + (100 * (x.to_min - x.from_min) / 1440).toFixed(1) + '%"></i>'; }).join('');
          var wtxt = (ws.length === 1 && ws[0].from_min === 0 && ws[0].to_min === 1440) ? esc(t('avAllShort')) : short(ws[0].from_min) + '-' + (ws[0].to_min === 1440 ? '12a' : short(ws[0].to_min)) + (ws.length > 1 ? ' +' + (ws.length - 1) : '');
          inner = '<div class="avh on"><span class="avtl">' + segs + '</span><span class="avtlbl">' + wtxt + '</span></div>';
        } else if (!past) inner = '<div class="avh"></div>';
        return '<div class="avday' + (past ? ' past' : '') + (ds === today ? ' today' : '') + '"><span class="n">' + dt.getDate() + '</span>' + inner + '</div>';
      }).join('') + '</div>';
    }).join('');
    var mFmt = function (ds) { return new Date(ds + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'long' }); };
    var m1 = mFmt(weeks[0][0]), m2 = mFmt(weeks[weeks.length - 1][6]);
    return '<div class="avmonth">' + esc(m1 === m2 ? m1 : m1 + ' · ' + m2) + '</div><div class="avcal"><div class="avweek head">' + dows.map(function (x) { return '<div class="avdow">' + x + '</div>'; }).join('') + '</div>' + cells + '</div>';
  }
    var brFold = function () {
      var inner = '<div class="hint">' + esc(t('asgByRefHint')) + '</div>' +
        '<input id="asgBrQ" value="' + esc(ASG.brQ) + '" placeholder="' + esc(t('coachSearch')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink);margin-top:8px">' +
        '<div class="chips" style="padding-top:8px">' + (ASG.brCand || []).map(function (x) { return '<button class="chip-btn small' + (ASG.brSel && ASG.brSel.person_id === x.person_id ? ' on' : '') + '" data-asg-brsel="' + x.person_id + '" data-asg-nm="' + esc(x.name) + '">' + esc(x.name) + (x.minor ? ' ●' : '') + esc(licTag(x)) + '</button>'; }).join('') + '</div>';
      if (ASG.brSel && ASG.br) {
        var br = ASG.br;
        inner += avReadCal(br.availability);
        var byDay = {};
        (br.availability || []).forEach(function (w) { (byDay[w.date] = byDay[w.date] || { w: [], g: [], o: [] }).w.push(w); });
        (br.games || []).forEach(function (g) { (byDay[g.date] = byDay[g.date] || { w: [], g: [], o: [] }).g.push(g); });
        (br.offers || []).forEach(function (o) { (byDay[o.date] = byDay[o.date] || { w: [], g: [], o: [] }).o.push(o); });
        // Open hub slots by day, from the board already in hand.
        var openBy = {};
        (ASG.board || []).forEach(function (g) {
          if (g.status === 'C') return;
          ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (s) {
            if (!slotOpen(g, s)) return;
            (openBy[g.date] = openBy[g.date] || []).push({ g: g, s: s });
          });
        });
        Object.keys(openBy).forEach(function (d) { byDay[d] = byDay[d] || { w: [], g: [], o: [] }; });
        var days = Object.keys(byDay).sort();
        inner += days.map(function (d) {
          var x = byDay[d];
          var h = '<div style="padding-top:10px"><b>' + esc(dayLong(d)) + '</b>';
          var wnotes = []; x.w.forEach(function (w) { if (w.note && wnotes.indexOf(w.note) < 0) wnotes.push(w.note); });
          h += '<div class="hint">' + (x.w.length ? x.w.map(function (w) { return esc(minClock(w.from_min) + ' · ' + t('avDoneBy').replace('{t}', minClock(w.to_min))); }).join(', ') + (wnotes.length ? ' · <b>' + esc(wnotes.join(' · ')) + '</b>' : '') : esc(t('asgNoAvail'))) + '</div>';
          x.g.forEach(function (g) { h += '<div class="hint">' + esc(clock(g.kickoff)) + ' <b>' + esc(g.role) + '</b> · ' + esc(g.competition || '') + ' · ' + esc(g.venue || '') + (g.hub ? ' · Hub' : '') + '</div>'; });
          x.o.forEach(function (o) { h += '<div class="hint">' + esc(clock(o.kickoff)) + ' ' + asgSlotWord(o.slot) + ' · ' + esc(t('brSt.' + o.status)) + ' · ' + esc(o.venue || '') + '</div>'; });
          var opens = openBy[d] || [];
          if (opens.length) {
            h += '<div class="chips" style="padding-top:6px">' + opens.map(function (p) {
              var on = ASG.brPick && ASG.brPick.game_id === p.g.game_id && ASG.brPick.slot === p.s;
              return '<button class="chip-btn small' + (on ? ' on' : '') + '" data-asg-bro="' + p.g.game_id + '|' + p.s + '">' + esc(clock(p.g.kickoff)) + ' ' + asgSlotWord(p.s) + ' · ' + esc(p.g.venue || '') + '</button>';
            }).join('') + '</div>';
            if (ASG.brPick && opens.some(function (p) { return p.g.game_id === ASG.brPick.game_id && p.s === ASG.brPick.slot; })) {
              var warns = (ASG.brPick.warns && ASG.brPick.warns.warnings) || [];
              h += '<div style="padding-top:6px">' + (warns.length ? warns.map(function (w) { return '<div class="hint" style="color:var(--goldtext)">⚠ ' + esc(t('asgWarn.' + w)) + '</div>'; }).join('') : '<div class="hint" style="color:var(--green, #3DBA63)">' + esc(t('asgNoWarn')) + '</div>') +
                '<div class="actions" style="padding:6px 0 0"><button class="btn primary small" id="asgBrOffer">' + esc(t('asgBrOffer')) + '</button><button class="btn outline small" id="asgBrDraft">' + esc(t('asgBrDraft')) + '</button></div></div>';
            }
          }
          return h + '</div>';
        }).join('');
        inner += '<div class="msg" id="asgBrMsg" hidden></div>';
      }
      return fold('asgbyref', t('asgByRef'), ASG.brSel ? '' : '', inner, false);
    };
    var bcFold = function () {
      var dates = [], seenD = {};
      (ASG.board || []).forEach(function (g) { if (g.status !== 'C' && !seenD[g.date]) { seenD[g.date] = 1; dates.push(g.date); } });
      if (!dates.length) return '';
      var bc = ASG.bc || (ASG.bc = { date: dates[0], venue: '', why: '' });
      if (dates.indexOf(bc.date) < 0) bc.date = dates[0];
      var vens = [], seenV = {};
      (ASG.board || []).forEach(function (g) { if (g.status !== 'C' && g.date === bc.date && g.venue && !seenV[g.venue]) { seenV[g.venue] = 1; vens.push(g.venue); } });
      var n = (ASG.board || []).filter(function (g) { return g.status !== 'C' && g.date === bc.date && (!bc.venue || g.venue === bc.venue); }).length;
      var sel = function (id, opts, cur, allWord) {
        return '<select id="' + id + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
          (allWord != null ? '<option value=""' + (cur ? '' : ' selected') + '>' + esc(allWord) + '</option>' : '') +
          opts.map(function (o) { return '<option value="' + esc(o) + '"' + (o === cur ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
      };
      var inner = '<div class="hint">' + esc(t('asgBatchHint')) + '</div>' +
        '<div class="grid2" style="padding-top:8px"><div><label class="hint">' + esc(t('eodDate')) + '</label>' + sel('bcDate', dates, bc.date, null) + '</div>' +
        '<div><label class="hint">' + esc(t('eodVenue')) + '</label>' + sel('bcVenue', vens, bc.venue, t('asgFiltAll')) + '</div></div>' +
        '<label class="hint" for="bcWhy" style="display:block;padding-top:8px">' + esc(t('asgBatchWhy')) + '</label>' +
        '<input id="bcWhy" value="' + esc(bc.why) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
        '<div class="actions" style="padding:8px 0 0"><button class="btn outline small" id="bcGo" style="border-color:var(--red);color:var(--badtext)"' + (n ? '' : ' disabled') + '>' + esc(t('asgBatchBtn').replace('{n}', n)) + '</button></div>' +
        '<div class="msg" id="bcMsg" hidden></div>';
      return fold('asgbatch', t('asgBatchTitle'), '', inner, false);
    };
    var editBox = function (g) {
      var e = ASG.edit;
      if (!e || e.game_id !== g.game_id) {
        var nx = nextGameFor(g), copy = '', pub = '';
        if (nx && crewOf(g).some(function (c) { return slotOpen(nx, c.slot); })) copy = '<button class="chip-btn small" data-asg-copy="' + g.game_id + '">' + esc(t('asgCopyCrew')) + '</button>';
        var nd = (g.offers || []).filter(function (o) { return o.status === 'draft'; }).length;
        if (nd) pub = '<button class="chip-btn small" style="border-color:var(--gold);font-weight:700" data-asg-pub="' + g.game_id + '">' + esc(t('asgPublishGame').replace('{n}', nd)) + '</button>';
        return '<div class="chips" style="padding-top:4px">' + pub + '<button class="chip-btn small" data-asg-edit="' + g.game_id + '">' + esc(t('asgChangeBtn')) + '</button>' + copy + '<button class="chip-btn small" data-asg-cxl="' + g.game_id + '" style="border-color:var(--red)">' + esc(t('asgCxlBtn')) + '</button></div>';
      }
      return '<div style="padding-top:8px">' +
        '<div class="grid2"><div><label class="hint">' + esc(t('eodDate')) + '</label>' + inp('aeDate', e.date, 'date') + '</div><div><label class="hint">' + esc(t('asgKick')) + '</label>' + inp('aeTime', e.time, 'time') + '</div></div>' +
        '<label class="hint">' + esc(t('eodVenue')) + '</label>' + inp('aeVenue', e.venue) +
        '<label class="hint">' + esc(t('asgFieldL')) + '</label>' + inp('aeField', e.field) +
        '<div class="actions" style="padding:8px 0 0"><button class="btn primary small" id="asgESave">' + esc(t('asgSaveChange')) + '</button><button class="btn outline small" id="asgECancel">' + esc(t('neverMind')) + '</button></div><div class="msg" id="aeMsg" hidden></div></div>';
    };
    var gameCard = function (g) {
      var head = '<b>' + esc(dayLong(g.date)) + ', ' + esc(clock(g.kickoff)) + '</b><div class="hint">' + esc(g.venue || '') + (g.field ? ', ' + esc(g.field) : '') + '. ' + esc(g.competition || '') + (g.age_group ? ', ' + esc(g.age_group) : '') + (g.home ? '. ' + esc(g.home) + ' v ' + esc(g.away || '') : '') + '</div>';
      if (g.status === 'C') return '<div class="card" style="gap:6px;opacity:.65">' + head + '<div><span class="pill bad">' + esc(t('asgCanceledBadge')) + '</span></div></div>';
      return '<div class="card" style="gap:6px">' + head +
        '<div class="chips">' + ['cr', 'ar1', 'ar2', 'fourth', 'coach'].map(function (s) { return asgSlotChip(g, s); }).join('') + '</div>' + pickBox(g) + editBox(g) + '</div>';
    };
    var roster = fold('asgroster', t('asgRoster'), (ASG.roster || []).length,
      '<div class="hint">' + esc(t('asgRosterHint')) + '</div><div class="chips" style="padding-top:6px">' + (ASG.roster || []).map(function (p) { return '<button class="chip-btn small" data-asg-drop="' + p.id + '" data-asg-nm="' + esc(p.first_name + ' ' + p.last_name) + '">' + esc(p.first_name + ' ' + p.last_name) + ' ✕</button>'; }).join('') + '</div>' +
      '<input id="asgRq" value="' + esc(ASG.rq) + '" placeholder="' + esc(t('coachSearch')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink);margin-top:8px">' +
      '<div class="chips" style="padding-top:8px">' + (ASG.rcand || []).map(function (x) { return '<button class="chip-btn small" data-asg-addp="' + x.person_id + '">+ ' + esc(x.name) + (x.minor ? ' ●' : '') + esc(licTag(x)) + '</button>'; }).join('') + '</div><div class="msg" id="asgRMsg" hidden></div>', false);
    // Slots that opened back up after a decline or turnback, reasons attached.
    var attn = [];
    (ASG.board || []).forEach(function (g) {
      var open = {};
      ['cr', 'ar1', 'ar2', 'fourth', 'coach'].forEach(function (s) {
        var active = (g.offers || []).some(function (o) { return o.slot === s && (o.status === 'offered' || o.status === 'accepted'); });
        open[s] = !active && (s === 'coach' || !g[s]);
      });
      if (g.status === 'C') return;
      (g.offers || []).forEach(function (o) { if ((o.status === 'declined' || o.status === 'turned_back' || o.status === 'expired') && open[o.slot]) attn.push({ g: g, o: o }); });
    });
    var attnFold = attn.length ? fold('asgattn', t('asgAttnTitle'), attn.length, attn.map(function (x) {
      return '<div class="rowline"><div><b>' + esc(asgGameLine(x.g)) + ' · ' + asgSlotWord(x.o.slot) + '</b><br><span class="hint">' + esc(x.o.name || '') + ', ' + esc(t(x.o.status === 'declined' ? 'asgDeclinedWord' : x.o.status === 'expired' ? 'asgExpiredWord' : 'asgTurnedWord')) + (x.o.reason ? ': ' + esc(x.o.reason) : '') + '</span></div></div>';
    }).join(''), true) : '';
    var fvals = function (key) { var m = {}; (ASG.board || []).forEach(function (g) { if (g.status === 'C') return; var v = (g[key] || '').trim(); if (v) m[v] = 1; }); return Object.keys(m).sort(); };
    var frow = function (key) {
      var vs = fvals(key); if (vs.length < 2) { if (ASG.filt[key]) ASG.filt[key] = null; return ''; }
      return '<div class="chips" style="padding:2px 0">' +
        '<button class="chip-btn small' + (!ASG.filt[key] ? ' on' : '') + '" data-asg-filt="' + key + '|">' + esc(t('asgFiltAll')) + '</button>' +
        vs.map(function (v) { return '<button class="chip-btn small' + (ASG.filt[key] === v ? ' on' : '') + '" data-asg-filt="' + key + '|' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div>';
    };
    var filters = frow('venue') + frow('competition') + frow('age_group');
    var shown = (ASG.board || []).filter(function (g) {
      return ['venue', 'competition', 'age_group'].every(function (k) { return !ASG.filt[k] || (g[k] || '').trim() === ASG.filt[k]; });
    });
    var totalDrafts = 0;
    (ASG.board || []).forEach(function (g) { (g.offers || []).forEach(function (o) { if (o.status === 'draft') totalDrafts++; }); });
    var pubAll = totalDrafts ? '<div class="pad" style="padding-top:8px"><button class="btn primary" id="asgPubAll" style="width:100%">' + esc(t('asgPublishAll').replace('{n}', totalDrafts)) + '</button></div>' : '';
    return form + pubAll + attnFold + brFold() + bcFold() + '<div class="disp h2">' + esc(t('asgGamesTitle')) + '</div>' + filters +
      (shown.length ? shown.map(gameCard).join('') : '<div class="pad hint">' + esc(t('asgNone')) + '</div>') + roster;
  }
  function wireAssign(root) {
    var nb = $('asgNew'); if (nb) nb.onclick = function () { ASG.form = { date: todayStr(), time: '', venue: '', field: '', age: '', comp: '', home: '', away: '' }; renderAssign(); };
    var cb = $('asgCancel'); if (cb) cb.onclick = function () { ASG.form = null; renderAssign(); };
    var cr = $('asgCreate'); if (cr) cr.onclick = async function () {
      var f = ASG.form; f.date = $('agDate').value; f.time = $('agTime').value; f.venue = $('agVenue').value.trim(); f.field = $('agField').value.trim(); f.age = $('agAge').value.trim(); f.comp = $('agComp').value.trim(); f.home = $('agHome').value.trim(); f.away = $('agAway').value.trim();
      if (!f.date || !f.time || !f.venue) { say('agMsg', t('asgNeedFields'), 'bad'); return; }
      cr.disabled = true;
      var kick = new Date(f.date + 'T' + f.time + ':00');
      var r = await sb.rpc('asg_add_game', { p: { date: f.date, kickoff: kick.toISOString(), venue: f.venue, field: f.field, age_group: f.age, competition: f.comp, home: f.home, away: f.away } });
      if (r.error || !r.data) { cr.disabled = false; say('agMsg', r.error ? r.error.message : t('reviewFailed'), 'bad'); return; }
      ASG.form = null; await loadAssign(); renderAssign();
    };
    root.querySelectorAll('[data-asg-slot]').forEach(function (b) { b.onclick = function () { var p = b.getAttribute('data-asg-slot').split('|'); ASG.pick = { game_id: parseInt(p[0], 10), slot: p[1] }; ASG.q = ''; ASG.cand = null; ASG.sel = null; ASG.warns = null; renderAssign(); var q = $('asgQ'); if (q) q.focus(); }; });
    root.querySelectorAll('[data-asg-wd]').forEach(function (b) { b.onclick = async function () { if (!window.confirm(t('asgWithdrawConfirm'))) return; b.disabled = true; await sb.rpc('asg_withdraw', { p_offer: parseInt(b.getAttribute('data-asg-wd'), 10) }); await loadAssign(); renderAssign(); }; });
    root.querySelectorAll('[data-asg-edit]').forEach(function (b) { b.onclick = function () {
      var gid = parseInt(b.getAttribute('data-asg-edit'), 10);
      var g = (ASG.board || []).filter(function (x) { return x.game_id === gid; })[0]; if (!g) return;
      var k = new Date(g.kickoff);
      ASG.edit = { game_id: gid, date: g.date, time: String(k.getHours()).padStart(2, '0') + ':' + String(k.getMinutes()).padStart(2, '0'), venue: g.venue || '', field: g.field || '' };
      renderAssign();
    }; });
    var ec = $('asgECancel'); if (ec) ec.onclick = function () { ASG.edit = null; renderAssign(); };
    var es_ = $('asgESave'); if (es_) es_.onclick = async function () {
      var e = ASG.edit, d = $('aeDate').value, tm = $('aeTime').value, v = $('aeVenue').value.trim(), fl = $('aeField').value.trim();
      if (!d || !tm || !v) { say('aeMsg', t('asgNeedFields'), 'bad'); return; }
      es_.disabled = true;
      var kick = new Date(d + 'T' + tm + ':00');
      var r = await sb.rpc('asg_change_game', { p_game: e.game_id, p_kickoff: kick.toISOString(), p_venue: v, p_field: fl });
      if (r.error) { es_.disabled = false; say('aeMsg', r.error.message, 'bad'); return; }
      ASG.edit = null; await loadAssign(); renderAssign();
    };
    root.querySelectorAll('[data-asg-cxl]').forEach(function (b) { b.onclick = async function () {
      var gid = parseInt(b.getAttribute('data-asg-cxl'), 10);
      var why = window.prompt(t('asgCxlWhy')); if (!why || !why.trim()) return;
      if (!window.confirm(t('asgCxlConfirm'))) return;
      b.disabled = true;
      await sb.rpc('asg_cancel_game', { p_game: gid, p_reason: why.trim() });
      await loadAssign(); renderAssign();
    }; });
    root.querySelectorAll('[data-asg-filt]').forEach(function (b) { b.onclick = function () {
      var raw = b.getAttribute('data-asg-filt'), i = raw.indexOf('|');
      ASG.filt[raw.slice(0, i)] = raw.slice(i + 1) || null; renderAssign();
    }; });
    root.querySelectorAll('[data-asg-copy]').forEach(function (b) { b.onclick = async function () {
      var gid = parseInt(b.getAttribute('data-asg-copy'), 10);
      var g = (ASG.board || []).filter(function (x) { return x.game_id === gid; })[0]; if (!g) return;
      var crew = [], o = (g.offers || []);
      ['cr', 'ar1', 'ar2', 'fourth', 'coach'].forEach(function (s) {
        var x = o.filter(function (y) { return y.slot === s && (y.status === 'offered' || y.status === 'accepted'); })[0];
        if (x) crew.push({ slot: s, person_id: x.person_id, name: x.name });
      });
      var nx = (ASG.board || []).filter(function (x) {
        return x.game_id !== gid && x.status !== 'C' && x.venue === g.venue && new Date(x.kickoff) > new Date(g.kickoff);
      }).sort(function (x, y) { return new Date(x.kickoff) - new Date(y.kickoff); })[0];
      if (!nx) return;
      var open = function (s) { var act = (nx.offers || []).some(function (y) { return y.slot === s && (y.status === 'offered' || y.status === 'accepted'); }); return !act && (s === 'coach' || !nx[s]); };
      var todo = crew.filter(function (c) { return open(c.slot); });
      if (!todo.length) return;
      if (!window.confirm(t('asgCopyConfirm').replace('{venue}', g.venue || '').replace('{names}', todo.map(function (c) { return c.name || ''; }).join(', ')))) return;
      b.disabled = true;
      for (var i = 0; i < todo.length; i++) {
        await sb.rpc('asg_offer', { p_game: nx.game_id, p_slot: todo[i].slot, p_person: todo[i].person_id, p_note: null });
      }
      await loadAssign(); renderAssign();
    }; });
    var q = $('asgQ');
    if (q) {
      var qt = null;
      q.oninput = function () { clearTimeout(qt); qt = setTimeout(async function () { ASG.q = q.value.trim(); if (ASG.q.length < 2) { ASG.cand = null; return; } var r = await sb.rpc('co90_find_person', { p_q: ASG.q }); ASG.cand = r.data || []; ASG.sel = null; ASG.warns = null; renderAssign(); var nq = $('asgQ'); if (nq) { nq.focus(); nq.setSelectionRange(nq.value.length, nq.value.length); } }, 350); };
    }
    root.querySelectorAll('[data-asg-cand]').forEach(function (b) { b.onclick = async function () {
      var pid = parseInt(b.getAttribute('data-asg-cand'), 10);
      ASG.sel = { person_id: pid, name: b.getAttribute('data-asg-nm') || '' };
      var r = await sb.rpc('asg_check', { p_person: pid, p_game: ASG.pick.game_id });
      ASG.warns = r.data || { warnings: [] };
      renderAssign();
    }; });
    var sd = $('asgSend'); if (sd) sd.onclick = async function () {
      sd.disabled = true;
      var r = await sb.rpc('asg_offer', { p_game: ASG.pick.game_id, p_slot: ASG.pick.slot, p_person: ASG.sel.person_id, p_note: null, p_draft: ASG.draftMode });
      if (r.error) { sd.disabled = false; say('asgPickMsg', r.error.message, 'bad'); return; }
      ASG.pick = null; ASG.sel = null; ASG.cand = null; await loadAssign(); renderAssign();
    };
    var dtg = $('asgDraftTog'); if (dtg) dtg.onclick = function () { ASG.draftMode = !ASG.draftMode; renderAssign(); };
    var pa = $('asgPubAll'); if (pa) pa.onclick = async function () {
      if (!window.confirm(t('asgPublishConfirm'))) return;
      pa.disabled = true;
      await sb.rpc('asg_publish', {});
      await loadAssign(); renderAssign();
    };
    root.querySelectorAll('[data-asg-pub]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t('asgPublishConfirm'))) return;
      b.disabled = true;
      await sb.rpc('asg_publish', { p_game: parseInt(b.getAttribute('data-asg-pub'), 10) });
      await loadAssign(); renderAssign();
    }; });
    var brq = $('asgBrQ');
    if (brq) {
      var brt;
      brq.oninput = function () { clearTimeout(brt); brt = setTimeout(async function () { ASG.brQ = brq.value.trim(); if (ASG.brQ.length < 2) { ASG.brCand = null; return; } var r = await sb.rpc('co90_find_person', { p_q: ASG.brQ }); ASG.brCand = r.data || []; renderAssign(); var n = $('asgBrQ'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 350); };
    }
    root.querySelectorAll('[data-asg-brsel]').forEach(function (b) { b.onclick = async function () {
      var pid = parseInt(b.getAttribute('data-asg-brsel'), 10);
      ASG.brSel = { person_id: pid, name: b.getAttribute('data-asg-nm') || '' };
      ASG.brPick = null;
      var r = await sb.rpc('asg_person_week', { p_person: pid, p_days: 27 });
      ASG.br = r.data || null;
      renderAssign();
    }; });
    root.querySelectorAll('[data-asg-bro]').forEach(function (b) { b.onclick = async function () {
      var p = b.getAttribute('data-asg-bro').split('|');
      ASG.brPick = { game_id: parseInt(p[0], 10), slot: p[1], warns: null };
      var r = await sb.rpc('asg_check', { p_person: ASG.brSel.person_id, p_game: ASG.brPick.game_id });
      ASG.brPick.warns = r.data || { warnings: [] };
      renderAssign();
    }; });
    var brGo = async function (draft) {
      var r = await sb.rpc('asg_offer', { p_game: ASG.brPick.game_id, p_slot: ASG.brPick.slot, p_person: ASG.brSel.person_id, p_note: null, p_draft: draft });
      if (r.error) { say('asgBrMsg', r.error.message, 'bad'); return; }
      ASG.brPick = null;
      await loadAssign();
      var rw = await sb.rpc('asg_person_week', { p_person: ASG.brSel.person_id, p_days: 27 });
      ASG.br = rw.data || null;
      renderAssign();
    };
    var bo = $('asgBrOffer'); if (bo) bo.onclick = function () { bo.disabled = true; brGo(false); };
    var bd = $('asgBrDraft'); if (bd) bd.onclick = function () { bd.disabled = true; brGo(true); };
    var bcd = $('bcDate'); if (bcd) bcd.onchange = function () { ASG.bc.date = bcd.value; ASG.bc.venue = ''; renderAssign(); };
    var bcv = $('bcVenue'); if (bcv) bcv.onchange = function () { ASG.bc.venue = bcv.value; var w = $('bcWhy'); if (w) ASG.bc.why = w.value; renderAssign(); };
    var bcw = $('bcWhy'); if (bcw) bcw.oninput = function () { ASG.bc.why = bcw.value; };
    var bcg = $('bcGo'); if (bcg) bcg.onclick = async function () {
      var why = (ASG.bc.why || '').trim();
      if (!why) { say('bcMsg', t('asgTurnNeedsWhy'), 'bad'); return; }
      if (!window.confirm(t('asgBatchConfirm'))) return;
      bcg.disabled = true;
      var r = await sb.rpc('asg_cancel_batch', { p_date: ASG.bc.date, p_venue: ASG.bc.venue || null, p_reason: why });
      if (r.error) { bcg.disabled = false; say('bcMsg', r.error.message, 'bad'); return; }
      ASG.bc = null; await loadAssign(); renderAssign();
    };
    var rq = $('asgRq');
    if (rq) {
      var rt = null;
      rq.oninput = function () { clearTimeout(rt); rt = setTimeout(async function () { ASG.rq = rq.value.trim(); if (ASG.rq.length < 2) { ASG.rcand = null; return; } var r = await sb.rpc('co90_find_person', { p_q: ASG.rq }); ASG.rcand = r.data || []; renderAssign(); var n = $('asgRq'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 350); };
    }
    root.querySelectorAll('[data-asg-addp]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var r = await sb.from('asg_demo').insert({ org_id: S.me.org_id, person_id: parseInt(b.getAttribute('data-asg-addp'), 10), added_by: S.me.person_id });
      if (r.error) { say('asgRMsg', r.error.message, 'bad'); b.disabled = false; return; }
      ASG.rq = ''; ASG.rcand = null; await loadAssign(); renderAssign();
    }; });
    root.querySelectorAll('[data-asg-drop]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t('asgDropConfirm').replace('{name}', b.getAttribute('data-asg-nm') || ''))) return;
      b.disabled = true;
      var r = await sb.from('asg_demo').delete().eq('person_id', parseInt(b.getAttribute('data-asg-drop'), 10));
      if (r.error) { say('asgRMsg', r.error.message, 'bad'); b.disabled = false; return; }
      await loadAssign(); renderAssign();
    }; });
  }
  // The assignor's reference, from the 2027 Assignor Reference Packet. The
  // words live in lang.js (asgRef); this only lays them out.
  function asgRefHtml() {
    var R = L[S.lang] && L[S.lang].asgRef; if (!R) return '';
    var tbl = function (x) { return '<div style="overflow-x:auto"><table class="dt" style="min-width:520px"><thead><tr>' + x.head.map(function (h) { return '<th style="text-align:left">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + x.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td style="text-align:left;vertical-align:top">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; };
    var list = function (a) { return '<ul style="margin:6px 0 0;padding-left:20px">' + a.map(function (x) { return '<li style="margin:4px 0">' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var part = function (x) { return '<div class="pad" style="padding-top:12px"><b>' + esc(x.title) + '</b>' + (x.lead ? '<div class="hint" style="margin-top:4px">' + esc(x.lead) + '</div>' : '') + (x.head ? tbl(x) : '') + (x.items ? list(x.items) : '') + (x.note ? '<div class="hint" style="margin-top:6px;font-weight:700">' + esc(x.note) + '</div>' : '') + '</div>'; };
    return fold('asg-ref', R.title, '', '<div class="pad hint" style="padding-top:8px">' + esc(R.lead) + '</div>' + R.parts.map(part).join(''), false);
  }
  function renderAssign() { $('assignBody').innerHTML = assignHtml() + asgRefHtml(); wireAssign($('assignBody')); }

  // ── Premium pay (Tiers 1 to 3; grassroots only; Director of Referee
  //    Operations FAQ, October 2026 R2) ─────────────────────────────
  var PREM = { tier: 0, edu: '', dg: '', editing: false };
  function premiumHtml() {
    var p = S.prem;
    if (!p || !p.check || p.check.advanced) return '';
    // PREM.editing reopens a returned application in the form, prefilled.
    var c = p.check, a = p.app && p.app.status !== 'withdrawn' && !PREM.editing ? p.app : null;
    var inner;
    if (a) {
      inner = '<div><span class="pill' + (a.status === 'approved' ? ' ok' : a.status === 'denied' ? ' bad' : '') + '">' + esc(t('premTier').replace('{n}', a.status === 'approved' && a.tier_approved ? a.tier_approved : a.tier)) + ' · ' + esc(t('premSt.' + a.status)) + '</span></div>' +
        (a.note ? '<div class="hint" style="padding-top:6px">' + esc(a.note) + '</div>' : '') +
        ((a.education || []).length ? '<div class="hint" style="padding-top:6px">' + a.education.map(function (e) { return '• ' + esc(e.text || ''); }).join('<br>') + '</div>' : '') +
        (a.status === 'submitted' ? '<div class="actions" style="padding:8px 0 0"><button class="btn outline small" id="premWd">' + esc(t('premWithdraw')) + '</button></div>' :
         a.status === 'denied' ? '<div class="actions" style="padding:8px 0 0"><button class="btn outline small" id="premReopen">' + esc(t('premResume')) + '</button></div>' : '');
    } else if (c.drl) {
      inner = '<div class="hint">' + esc(t('premDrlNo')) + '</div>';
    } else {
      var okRow = function (b, txt) { return '<div class="hint">' + (b ? '✓ ' : '✗ ') + esc(txt) + '</div>'; };
      // The registered flag arrives with 162; until the database sends it,
      // the row stays off and the gate stays open, so the page and the
      // migration can go live in either order.
      var regKnown = ('registered' in c);
      var eligible = (c.seasons || 0) >= 2 && (c.centers || 0) >= 10 && (!regKnown || !!c.registered);
      inner = (regKnown ? okRow(!!c.registered, t('premReqReg').replace('{y}', p.season || '')) : '') + okRow((c.seasons || 0) >= 2, t('premReqCert')) + okRow((c.centers || 0) >= 10, t('premReqCenters').replace('{n}', c.centers || 0)) + okRow(!!c.fitness_date, t('premReqFit')) +
        (!regKnown || c.registered ? '' : '<div class="hint" style="padding-top:6px">' + esc(t('premNotReg').replace(/\{y\}/g, p.season || '')) + '</div>') +
        '<div class="hint" style="padding-top:6px">' + esc(t('premPick')) + '</div><div class="chips">' + [1, 2, 3].map(function (n) { return '<button class="chip-btn small' + (PREM.tier === n ? ' on' : '') + '" data-prem-tier="' + n + '">' + esc(t('premTier').replace('{n}', n)) + ' · $' + (n === 1 ? '5' : n === 2 ? '7.50' : '10') + '</button>'; }).join('') + '</div>' +
        (PREM.tier ? '<label class="hint" for="premEdu" style="display:block;padding-top:8px">' + esc(t('premEduLabel')) + '</label><textarea id="premEdu" style="min-height:80px">' + esc(PREM.edu || '') + '</textarea>' +
          (PREM.tier >= 2 ? '<label class="hint" for="premDgIn" style="display:block;padding-top:8px">' + esc(t('premDgLabel')) + '</label><input id="premDgIn" value="' + esc(PREM.dg || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' : '') +
          '<div class="actions" style="padding:8px 0 0"><button class="btn primary small"' + (eligible ? '' : ' disabled') + ' id="premGo">' + esc(t('premSubmit')) + '</button></div>' : '') +
        '<div class="msg" id="premMsg" hidden></div>';
    }
    return fold('premium', t('premTitle').replace('{y}', p.season || ''), a ? 1 : '', '<div class="hint">' + esc(t('premLead')) + ' <a href="' + (C.library || 'library.html') + '#career-premium" target="_blank" rel="noopener">' + esc(t('premFaq')) + '</a></div>' + inner, false);
  }
  function wirePremium(root) {
    root.querySelectorAll('[data-prem-tier]').forEach(function (b) { b.onclick = async function () {
      var ed = $('premEdu'); if (ed) PREM.edu = ed.value;
      var dg = $('premDgIn'); if (dg) PREM.dg = dg.value;
      PREM.tier = parseInt(b.getAttribute('data-prem-tier'), 10);
      // The education lines start from the CEU ledger (088): what the
      // program has recorded over the last twelve months, one per line,
      // editable before submitting. Typed text is never overwritten.
      if (!PREM.edu) {
        try {
          var cr2 = await ceuFetch(S.me.person_id);
          var cut = shiftDate(todayStr(), -365);
          PREM.edu = cr2.filter(function (r2) { return String(r2.date) >= cut; }).map(function (r2) { return r2.title + ', ' + Number(r2.units) + ' CEU, ' + r2.date; }).join('\n');
        } catch (e2) {}
      }
      $('premiumLine').innerHTML = premiumHtml(); wirePremium($('premiumLine'));
    }; });
    var go = $('premGo'); if (go) go.onclick = async function () {
      PREM.edu = $('premEdu') ? $('premEdu').value.trim() : '';
      PREM.dg = $('premDgIn') ? $('premDgIn').value.trim() : '';
      if (!PREM.edu) { say('premMsg', t('premNeedEdu'), 'bad'); return; }
      go.disabled = true;
      var rows = PREM.edu.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return { text: l }; });
      // Upsert, not insert: a withdrawn or returned application lives on the
      // same unique row per referee and season, so resubmitting writes over
      // it, clears the old decision, and rearms the decision email (162).
      var r = await sb.from('premium_apps').upsert({ org_id: S.me.org_id, person_id: S.me.person_id, season: S.prem.season, tier: PREM.tier, education: rows, dg_note: PREM.tier >= 2 && PREM.dg ? PREM.dg : null, status: 'submitted', note: null, tier_approved: null, reviewed_by: null, reviewed_at: null, emailed_at: null, submitted_at: new Date().toISOString() }, { onConflict: 'org_id,person_id,season' });
      if (r.error) { go.disabled = false; say('premMsg', r.error.message, 'bad'); return; }
      var m = await sb.rpc('premium_mine'); S.prem = m.data || S.prem; PREM.tier = 0; PREM.edu = ''; PREM.dg = ''; PREM.editing = false;
      $('premiumLine').innerHTML = premiumHtml(); wirePremium($('premiumLine'));
    };
    var ro = $('premReopen'); if (ro) ro.onclick = function () {
      var a2 = S.prem && S.prem.app;
      if (a2) { PREM.tier = a2.tier || 0; PREM.edu = (a2.education || []).map(function (e) { return e.text || ''; }).join('\n'); PREM.dg = a2.dg_note || ''; }
      PREM.editing = true;
      $('premiumLine').innerHTML = premiumHtml(); wirePremium($('premiumLine'));
    };
    var wd = $('premWd'); if (wd) wd.onclick = async function () {
      if (!window.confirm(t('premWdConfirm'))) return;
      wd.disabled = true;
      var r = await sb.from('premium_apps').update({ status: 'withdrawn' }).eq('id', S.prem.app.id);
      if (r.error) { wd.disabled = false; return; }
      var m = await sb.rpc('premium_mine'); S.prem = m.data || S.prem;
      $('premiumLine').innerHTML = premiumHtml(); wirePremium($('premiumLine'));
    };
  }

  var DAYNEXT = { at: null, g: null };
  function heroHtml(n) {
    var days = Math.round((new Date(n.date + 'T12:00:00') - new Date(todayStr() + 'T12:00:00')) / 86400000);
    var me = key(S.me.first_name + ' ' + S.me.last_name);
    var role = ''; ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (x) { if (!role && key(n[x] || '') === me) role = t('role.' + x); });
    return '<div class="card hero"><div class="kicker">' + esc(t('nextUp')) + '</div>' +
      '<div class="disp" style="font-size:32px">' + esc(dayLong(n.date)) + (n.kickoff ? ' · ' + esc(clock(n.kickoff)) : '') + '</div>' +
      '<div>' + esc([n.venue, n.field].filter(Boolean).join(', ')) + (n.age_group ? ' · ' + esc(n.age_group) : '') + (role ? ' · ' + esc(role) : '') + '</div>' +
      '<div class="hint">' + esc(days === 1 ? t('inOneDay') : t('inDays').replace('{n}', days)) + '</div></div>';
  }
  // The matchday crew: faces for the people sharing the field, who has
  // arrived, and the full-crew mark when everyone has.
  function crewHtml(g) {
    var roles = ['cr', 'ar1', 'ar2', 'fourth'], meKeys = S.me.nameKeys || [];
    var ins = (S.checkinsAll || {})[String(g.game_id)] || {};
    var real = roles.filter(function (x) { return g[x] && !/^(tbd|open|none)$/i.test(g[x]); });
    if (real.length < 2) return '';
    var mates = real.map(function (x) {
      var nm = g[x], k = key(nm), isMe = meKeys.indexOf(k) >= 0, at = ins[k];
      var parts = nm.trim().split(/\s+/);
      var ini = parts.map(function (w) { return w.charAt(0).toUpperCase(); }).slice(0, 2).join('');
      var short = { cr: 'CR', ar1: 'AR1', ar2: 'AR2', fourth: '4TH' };
      return '<div class="mate' + (isMe ? ' you' : '') + '"><div class="ava">' + esc(ini) + '</div><div class="nm">' + esc(isMe ? t('crewYou') : parts[0]) + '</div><div class="role">' + short[x] + '</div>' + (at ? '<div class="in">' + esc(clock(at)) + '</div>' : '') + '</div>';
    });
    var allIn = real.every(function (x) { return ins[key(g[x])]; });
    return '<div class="crew">' + mates.join('') + '</div>' + (allIn ? '<div class="crewfull"><span class="cardglyph"></span>' + esc(t('crewFull')) + '</div>' : '');
  }
  // ── Pending-work badges on the Your Day entries ──────────────────────
  // A premium application sat invisible until somebody happened to open
  // the Board's Premium tab (22 Nov). Entries with a queue behind them
  // now wear a count of what is waiting: review notes, requested
  // evaluations, submitted premium applications, unmatched spellings.
  // One RPC (125), counts gated server side by the caller's unlocks.
  var PILLS = { at: 0, d: {} };
  // The Premium tab's count: the loaded queue when there is one, so it
  // moves the moment a decision is made; the Your day count until then.
  function premBadge() {
    if (!OPS.prem) return pillBadge('premium');
    var n = OPS.prem.filter(function (a) { return a.status === 'submitted'; }).length;
    if (PILLS.d) PILLS.d.premium = n;
    return n > 0 ? ' <span class="pillbadge">' + (n > 99 ? '99+' : n) + '</span>' : '';
  }
  function pillBadge(k, k2) {
    var n = Number(PILLS.d && PILLS.d[k] || 0) + (k2 ? Number(PILLS.d && PILLS.d[k2] || 0) : 0);
    return n > 0 ? ' <span class="pillbadge">' + (n > 99 ? '99+' : n) + '</span>' : '';
  }
  async function loadPills() {
    if (Date.now() - PILLS.at < 60000) return;
    PILLS.at = Date.now();
    try {
      var r = await sb.rpc('pill_counts');
      if (!r.error && r.data) { PILLS.d = r.data; PILLS.ok = r.data.review != null; renderDay(); }
      else PILLS.at = 0;
    } catch (e) {}
  }

  // ── A home for the people who run the program (22 Dec) ──────────────
  // The Director of Referees (State Referee Administrator) and the
  // Director of Referee Development are not here to see their own games.
  // Their day opens with what needs them, then their questions with the
  // numbers, then the few tools they use; the rest is one tap away. A
  // game of their own today still comes first, as for anyone.
  var LEAD = { at: 0, who: 0, d: null, busy: false };
  function leadRole() {
    var ls = ((S.me && S.me.titles) || []).map(function (x) { return String((x && x.label) || x || '').trim(); });
    if (ls.some(function (l) { return /^(director of referees|state (youth )?referee administrator)$/i.test(l); }) && iCan('state_view')) return 'state';
    if (ls.some(function (l) { return /director of referee development$/i.test(l); }) && iCan('review')) return 'dev';
    return '';
  }
  function fill(k, o) { var x = t(k); Object.keys(o).forEach(function (q) { x = x.split('{' + q + '}').join(o[q]); }); return x; }
  // January and February still read the year just played.
  function progYear() { var n = new Date(); return n.getFullYear() - (n.getMonth() < 2 ? 1 : 0); }
  // The coming Saturday and Sunday; on a Sunday, the one under way.
  function weekendDays() { var n = new Date(), w = n.getDay(), sat = new Date(n.getFullYear(), n.getMonth(), n.getDate() + (w === 0 ? -1 : 6 - w), 12), sun = new Date(sat.getTime() + 86400000); return [iso(sat), iso(sun)]; }
  async function leadLoad(role) {
    if (LEAD.busy || (LEAD.who === S.me.person_id && Date.now() - LEAD.at < 300000)) return;
    var who = S.me.person_id, box = LEAD; box.busy = true;
    var d = {}, bad = false, get = async function (k, p) { var r = await within(p, 12000); if (r && !r.error) d[k] = r.data; else bad = true; };
    var jobs = [get('prog', sb.rpc('program_year', { p_year: progYear() }))];
    if (role === 'state') jobs.push(get('years', sb.from('program_years').select('year,metric,segment,value,note').in('metric', ['referees', 'level', 'new', 'retained_from_prev', 'gap_return']).order('year')), get('snaps', sb.from('registration_snapshots').select('season,taken_on,licensed,first_year,continuing,gap_return')
      .order('season', { ascending: false }).order('taken_on', { ascending: false }).limit(60)));
    else { var wd = weekendDays();
      jobs.push(get('asg', sb.from('coach_assignments').select('person_id,venue,date').gte('date', wd[0]).lte('date', wd[1])),
        get('wknd', fetchAll(function () { return sb.from('games').select('game_id,venue').gte('date', wd[0]).lte('date', wd[1]).not('status', 'in', '(C,X,canceled_no_pay)').order('game_id'); }))); }
    try { await Promise.all(jobs); } catch (e) { bad = true; }
    box.busy = false;
    if (box !== LEAD || !S.me || S.me.person_id !== who) return;
    // A read that failed keeps the last good number and is asked again soon.
    LEAD.d = Object.assign({}, LEAD.who === who ? LEAD.d : null, d); LEAD.who = who; LEAD.bad = bad; LEAD.at = Date.now() - (bad ? 280000 : 0);
    if ($('s-day').classList.contains('on')) renderLead(role);
    if (bad) setTimeout(function () { if (box === LEAD && !OFF.on && !document.hidden && $('s-day').classList.contains('on') && leadRole() === role) { leadLoad(role); loadPills(); } }, 25000);
  }
  // One answer to "which registration year is still filling up", for the home
  // and the Snapshot alike. A license file for next year, or for this year
  // until the end of June, is still growing and is never compared as final.
  function openYear(top, n) { var d = new Date(), y = d.getFullYear(); return top && (Number(top) > y || (Number(top) === y && d.getMonth() < 6) || Number(n) < 1500) ? Number(top) : null; }
  // Next season's count: the newest weekly one, or the license file when that is higher or alone.
  function regCount(oy, file, snaps) {
    var N = function (v) { return Number(v) || 0; }, sn = (snaps || []).filter(function (r) { return Number(r.season) === Number(oy); }).sort(function (a, b) { return String(a.taken_on).localeCompare(String(b.taken_on)); }), sl = sn[sn.length - 1] || null;
    var reg = sl && N(sl.licensed) >= N(file && file.n) ? { n: N(sl.licensed), back: N(sl.continuing), first: N(sl.first_year), gap: N(sl.gap_return), on: sl.taken_on } : file && file.n != null ? { n: N(file.n), back: N(file.back), first: N(file.first), gap: N(file.gap), on: '' } : null;
    if (!reg || !reg.on) return reg;
    // "In the last week" only when there is a count from about a week ago.
    var days = function (r) { return Math.round((Date.parse(reg.on) - Date.parse(r.taken_on)) / 86400000); }, wk = sn.filter(function (r) { return days(r) >= 6 && days(r) <= 9; }).pop();
    reg.week = wk ? reg.n - N(wk.licensed) : 0;
    return reg;
  }
  function leadRow(q, big, line, href) {
    return '<a class="lq" href="' + href + '"><span class="q">' + esc(q) + '</span><b>' + esc(big) + '</b><span class="l">' + esc(line) + '</span></a>';
  }
  function renderLead(role) {
    var el = $('leadHome'); if (!el) return;
    var N = function (v) { return Number(v) || 0; }, d = LEAD.who === S.me.person_id ? LEAD.d : null, p = d && d.prog && d.prog.year ? d.prog : null, pl = PILLS.d || {};
    // What needs them. Every line opens the place where it is done.
    var need = [], add = function (n, one, many, href, tab) { if (N(n) > 0) need.push('<a href="' + href + '"' + (tab ? ' data-tab="' + tab + '"' : '') + '><b>' + esc(N(n) > 99 ? '99+' : String(N(n))) + '</b><span>' + esc(t(N(n) === 1 ? one : many)) + '</span></a>'); };
    add((S.lateOpen || []).length, 'ldLate1', 'ldLate', '#ops');
    add(Math.max(N(pl.evals), (S.evalWaiting || []).length), 'ldEval1', 'ldEval', '#center/evals');
    add(pl.review, 'ldNote1', 'ldNote', '#review');
    add(pl.undrafted, 'ldUndr1', 'ldUndr', '#center/evals');
    add((S.staffMsgs || []).length, 'ldMsg1', 'ldMsg', '#ops', 'staff');
    // "Nothing is waiting" is said only when the counts were really read.
    var sure = PILLS.ok && !OFF.on, html = need.length || sure ? '<section class="card lead-need' + (need.length ? '' : ' none') + '"><h2>' + esc(t(need.length ? 'ldNeed' : 'ldClear')) + '</h2>' + need.join('') + '</section>' : '';
    var rows = [];
    if (role === 'state') {
      var yv = function (y, m) { var v = null; ((d && d.years) || []).forEach(function (r) { if (Number(r.year) === y && r.metric === m && r.segment === 'all') v = N(r.value); }); return v; };
      var all = [], files = []; ((d && d.years) || []).forEach(function (r) { var y = Number(r.year); if (r.metric === 'referees' && r.segment === 'all' && all.indexOf(y) < 0) all.push(y); if (r.metric === 'level' && files.indexOf(y) < 0) files.push(y); });
      all.sort(); files.sort(); var topY = files[files.length - 1], open = openYear(topY, yv(topY, 'referees')), full = all.filter(function (y) { return y !== open; }), Y = full[full.length - 1], Pv = full[full.length - 2];
      if (Y) { var df = yv(Y, 'referees') - N(yv(Pv, 'referees')); rows.push(leadRow(t('sqMany'), fmtN(yv(Y, 'referees')), !Pv ? '' : fill(df < 0 ? 'ldFewer' : df > 0 ? 'ldMore' : 'ldSame', { n: fmtN(Math.abs(df)), y: Pv }), '#state')); }
      rows.push(leadRow(t('sqBack'), USSF.ret + '%', fill('ldNat', { n: USSF.nat }), '#state'));
      var oy = open || (Y ? Y + 1 : null), reg = oy ? regCount(oy, open ? { n: yv(open, 'referees'), back: yv(open, 'retained_from_prev'), first: yv(open, 'new'), gap: yv(open, 'gap_return') } : null, d && d.snaps) : null;
      if (reg) rows.push(leadRow(fill('sqNext', { o: oy }), fmtN(reg.n), fill('ldReg', { n: fmtN(reg.back) }), '#state'));
      if (p && N(p.officials)) rows.push(leadRow(t('sqSeen'), pct(N(p.officials_with_feedback), N(p.officials)) + '%', fill('ldSeen', { y: p.year }), '#state'));
      if (p) rows.push(leadRow(t('sqWho'), fmtN((p.coaches || []).length), fill((p.coaches || []).length === 1 ? 'sqWhoOne' : 'ldWho', { y: p.year }), '#program/' + p.year));
    } else {
      if (d && d.wknd && d.asg) { var vs = {}, cs = {}, cv = {}; d.wknd.forEach(function (g) { if (g.venue) vs[g.venue] = 1; }); (d.asg || []).forEach(function (a) { cs[a.person_id] = 1; cv[a.venue] = 1; });
        var nv = Object.keys(vs).length, nc = Object.keys(cs).length;
        rows.push(leadRow(t('ldqWknd'), nv ? String(nc) : '0', nv ? fill(nc === 1 ? 'ldWknd1' : 'ldWknd', { a: Object.keys(cv).filter(function (v) { return vs[v]; }).length, b: nv }) : t('ldWkndNone'), '#center/weekend')); }
      if (p && N(p.officials)) rows.push(leadRow(t('ldqSeen'), fmtN(Math.max(0, N(p.officials) - N(p.officials_with_feedback))), fill('ldUnseen', { b: fmtN(N(p.officials)), y: p.year }), '#center/coverage'));
      if (p) rows.push(leadRow(t('sqWho'), fmtN((p.coaches || []).length), fill((p.coaches || []).length === 1 ? 'sqWhoOne' : 'ldWho', { y: p.year }), '#center/coaches'));
      if (p) rows.push(leadRow(t('ldqTold'), fmtN(N(p.notes_released)), fill('ldTold', { y: p.year }), '#review'));
      if (p) rows.push(leadRow(t('ldqUp'), fmtN(N(p.evals_complete)), fill('ldUp', { y: p.year, f: fmtN(N(p.fitness_passed)) }), '#center/evals'));
    }
    html += '<section class="card lead-qs"><h2>' + esc(t(role === 'state' ? 'ldState' : 'ldDev')) + '</h2>' + (d ? rows.join('') + (S.me.previewing ? '<p class="src">' + esc(t('ldPreview')) + '</p>' : LEAD.bad ? '<p class="src">' + esc(t('ldPart')) + '</p>' : '') : OFF.on ? '<p class="src">' + esc(t('ldPart')) + '</p>' : '<div class="skel" style="width:80%;height:18px"></div><div class="skel" style="width:60%;height:18px"></div>') + (role === 'state' ? '<a class="askgo" href="#state">' + esc(t('ldSnap')) + '</a>' : '') + '</section>';
    el.innerHTML = html;
  }
  // The tools they use stay in sight; the others move into one fold.
  var TOOL_ORDER = ['opsEntry', 'asgEntry', 'centerEntry', 'reviewEntry', 'coachEntry', 'stateEntry', 'progEntry', 'peopleEntry', 'setupEntry', 'schedEntry', 'emergEntry', 'evalsEntry', 'eodEntry'];
  var LEAD_TOOLS = { state: ['stateEntry', 'progEntry', 'coachEntry', 'peopleEntry'], dev: ['centerEntry', 'reviewEntry', 'coachEntry', 'setupEntry'] };
  function leadLayout(role) {
    var box = $('tools'), day = $('s-day'); if (!box) return;
    if ((day.getAttribute('data-lead') || '') === role) return;
    day.setAttribute('data-lead', role);
    TOOL_ORDER.forEach(function (id) { if ($(id)) box.appendChild($(id)); });
    var old = $('leadMore'); if (old) old.remove();
    var lh = $('leadHome'); if (!role) { if (lh) lh.remove(); return; }
    if (!lh) { lh = document.createElement('div'); lh.id = 'leadHome'; day.insertBefore(lh, $('laterList').nextSibling); }
    LEAD_TOOLS[role].forEach(function (id) { if ($(id)) box.appendChild($(id)); });
    var more = document.createElement('details'); more.id = 'leadMore'; more.className = 'fold'; more.setAttribute('data-fold', 'lead-more'); if (FOLD['lead-more']) more.open = true;
    more.innerHTML = '<summary><span class="t"></span><span class="n"></span></summary><div class="fold-body"><div class="tools"></div></div>';
    var inner = more.querySelector('.tools');
    TOOL_ORDER.forEach(function (id) { if ($(id) && LEAD_TOOLS[role].indexOf(id) < 0) inner.appendChild($(id)); });
    box.parentNode.insertBefore(more, box.nextSibling);
  }

  // ── The class (22 Dec b) ────────────────────────────────────────────
  // An instructor is a referee first: the switch on Your day opens the
  // class and the referee side is untouched. On a day with a game the Hub
  // opens on the referee side whatever was used last. my_classes (275)
  // answers only the classes this person may open; without it, no switch.
  var CLS = { at: 0, list: null, failed: false, busy: false, side: '', drawn: '' };
  function classOnly() { var u = (S.me && S.me.unlocks) || []; return u.indexOf('class_view') >= 0 && u.every(function (k) { return k === 'hub' || k === 'library' || k === 'class_view'; }); }
  function classKey() { return 'hub-home-side-' + S.me.person_id; }
  async function classLoad(now) {
    if (!now && (CLS.busy || Date.now() - CLS.at < 300000)) return;
    // After a save the read asked for last is the one that counts.
    var box = CLS, who = S.me.person_id, no = box.no = (box.no || 0) + 1; box.busy = true;
    var r = await within(sb.rpc('my_classes'), 12000);
    if (box !== CLS || box.no !== no || !S.me || S.me.person_id !== who) return;
    box.busy = false; box.failed = !!r.error; box.at = Date.now() - (r.error ? 270000 : 0);
    if (!r.error) box.list = r.data || [];
    if (now) box.drawn = '';
    classPaint();
  }
  function classReset() { CLS = { at: 0, list: null, failed: false, busy: false, side: '', drawn: '' }; if (window.HubClass) HubClass.reset(); }
  function classPaint() {
    var day = $('s-day'), only = classOnly(), may = only || iCan('classroom') || iCan('setup');
    var has = may && (only || (CLS.list || []).length > 0), sw = $('homeSwitch'), host = $('classHome');
    if (has && !CLS.side) { var kept = ''; try { kept = localStorage.getItem(classKey()) || ''; } catch (e) {} CLS.side = kept === 'class' && !S.games.length ? 'class' : 'ref'; }
    var on = has && (only || CLS.side === 'class');
    day.classList.toggle('class-side', !!on); document.body.classList.toggle('class-only', only);
    if (has && !only) {
      if (!sw) { sw = document.createElement('div'); sw.id = 'homeSwitch'; sw.className = 'chips noteside'; sw.setAttribute('role', 'group'); $('dayHero').insertAdjacentElement('afterend', sw); }
      sw.setAttribute('aria-label', t('homeSide'));
      sw.innerHTML = ['ref', 'class'].map(function (k) { return '<button type="button" class="chip-btn' + ((k === 'class') === on ? ' on' : '') + '" data-home="' + k + '" aria-pressed="' + ((k === 'class') === on) + '">' + esc(t(k === 'ref' ? 'homeRef' : (CLS.list[0] || {}).role === 'instructor' ? 'homeInst' : 'homeClass')) + '</button>'; }).join('');
      sw.querySelectorAll('[data-home]').forEach(function (b) { b.onclick = function () { CLS.side = b.getAttribute('data-home'); try { if (!S.me.previewing) localStorage.setItem(classKey(), CLS.side); } catch (e) {} renderDay(); var f = $('homeSwitch') && $('homeSwitch').querySelector('.on'); if (f) f.focus(); }; });
    } else if (sw) sw.remove();
    if (!on) { if (host) host.remove(); CLS.drawn = ''; return; }
    if (!host) { host = document.createElement('div'); host.id = 'classHome'; ($('homeSwitch') || $('dayHero')).insertAdjacentElement('afterend', host); CLS.drawn = ''; }
    if (!window.HubClass) {
      if (CLS.script) return;
      CLS.script = true; var sc = document.createElement('script'); sc.src = 'class.js?v=' + VERSION;
      sc.onload = function () { CLS.drawn = ''; if (S.me) classPaint(); };
      sc.onerror = function () {
        CLS.script = false; sc.remove(); var h = $('classHome'); if (!h) return;
        h.innerHTML = '<section class="card cls"><p>' + esc(t('classFail')) + '</p><button type="button" class="btn outline">' + esc(t('classAgain')) + '</button></section>';
        h.querySelector('button').onclick = classPaint;
      };
      document.head.appendChild(sc); return;
    }
    // Drawn again only when something changed, and never over an open edit.
    var key = S.lang + JSON.stringify(CLS.list) + CLS.failed;
    if (CLS.drawn === key || (CLS.drawn && CLS.drawn.slice(0, 2) === S.lang && HubClass.busy())) return;
    CLS.drawn = key;
    HubClass.render(host, { list: CLS.list, failed: CLS.failed, lang: S.lang, esc: esc, sb: sb, within: within, preview: !!S.me.previewing, reload: function () { return classLoad(true); } });
  }

  function renderDay() {
    if (classOnly() || iCan('classroom') || iCan('setup')) classLoad();
    classPaint();
    var lead = financeOnly() ? '' : leadRole();
    leadLayout(lead);
    if (lead) { $('leadMore').querySelector('.t').textContent = t('ldTools'); renderLead(lead); leadLoad(lead); }
    var me = S.me, h = new Date().getHours();
    // The Finance title has a home of its own (17 Dec e); everyone else never sees it.
    var fin = financeOnly(), fh = $('finHome');
    $('s-day').classList.toggle('fin-only', fin); document.body.classList.toggle('fin-only', fin);
    if (!fin && fh) fh.remove();
    if (fin && (!fh || FIN.lang !== S.lang || FIN.who !== me.person_id || (Date.now() - (FIN.at || 0) > 60000 && !typing() && !$('payRepOut').innerHTML && !$('finHoursOut').innerHTML))) { FIN.lang = S.lang; if (FIN.who !== me.person_id) { FIN.loaded = false; SU.pays = []; } FIN.who = me.person_id; renderFinance(); }
    fbPaint();
    updateNoteBadge();
    var greet = t(h < 12 ? 'greeting.morning' : h < 17 ? 'greeting.afternoon' : 'greeting.evening');
    var venue = S.games.length ? S.games[0].venue : '';
    $('dayLead').textContent = greet + ', ' + me.first_name + '.' + (S.games.length ? '' : ' ' + dayLong() + '.');
    $('daySlabText').textContent = S.games.length ? t('matchdaySlab').replace('{v}', venue) : dayLong();
    var g = nextGame();
    var cd = $('countdown');
    var hm = $('heroMatch');
    if (g && !isHQ(g)) {
      var mu = [g.age_group, g.competition].filter(Boolean).join(' · ');
      var vs = (g.home && g.away) ? esc(g.home) + ' <span style="color:#8FA0C4">vs</span> ' + esc(g.away) : '';
      hm.innerHTML = '<div class="matchrow"><div class="t">' + esc(clock(g.kickoff)) + '</div><div class="f">' + esc(String(g.field || '').toUpperCase()) + '</div></div>' +
        (mu || vs ? '<div class="sub">' + (mu ? esc(mu) : '') + (mu && vs ? ' · ' : '') + vs + '</div>' : '') + crewHtml(g);
    } else if (g) {
      hm.innerHTML = '<div class="matchrow"><div class="t">' + esc(t('refereeHQ')) + '</div><div class="f">' + esc(clock(g.kickoff)) + '</div></div><div class="sub">' + esc(g.venue || '') + '</div>';
    } else hm.innerHTML = '';
    if (g) {
      cd.style.display = 'flex';
      tickCountdown();
      $('nextCard').innerHTML = cardHtml(g);
      wireCheckin(g, $('nextCard')); wireLate($('nextCard'));
    } else {
      cd.style.display = 'none';
      // No game today: the next one leads the screen instead of a shrug.
      var plainNo = '<div class="card nogame"><div class="disp" style="font-size:28px">' + esc(t('noGamesToday')) + '</div><div class="hint">' + esc(t('noGamesHint')) + '</div></div>';
      if (DAYNEXT.at === todayStr() && DAYNEXT.g === null) { $('nextCard').innerHTML = plainNo; }
      else if (DAYNEXT.at === todayStr() && DAYNEXT.g) { $('nextCard').innerHTML = heroHtml(DAYNEXT.g); }
      else {
        $('nextCard').innerHTML = '<div class="card hero"><div class="kicker">' + esc(t('nextUp')) + '</div><div class="skel" style="width:70%;height:26px"></div><div class="skel" style="width:50%;height:12px"></div></div>';
        upcomingFor(S.me.first_name + ' ' + S.me.last_name, 90, S.me.nameKeys).then(function (list) {
          DAYNEXT.at = todayStr();
          DAYNEXT.g = (list || []).filter(function (x) { return x.date !== todayStr(); })[0] || null;
          $('nextCard').innerHTML = DAYNEXT.g ? heroHtml(DAYNEXT.g) : plainNo;
        }).catch(function () { DAYNEXT.at = todayStr(); DAYNEXT.g = null; $('nextCard').innerHTML = plainNo; });
      }
    }
    var laterAll = S.games.filter(function (x) { return x !== g; });
    var done = laterAll.filter(function (x) { return gameState(x) === 'done'; }), later = laterAll.filter(function (x) { return gameState(x) !== 'done'; });
    var rowOf = function (x) {
      var inAt = S.checkins[String(x.game_id)];
      return '<a class="item" href="#game/' + esc(x.game_id) + '"><div class="when"><div class="disp">' + esc(clock(x.kickoff)) + '</div><div class="sub">' + (isHQ(x) ? esc(t('refereeHQ')) + ', ' + esc(x.venue || '') : esc(x.field || '') + ', ' + esc(x.age_group || '')) + '</div></div>' +
        (inAt ? '<div class="state in"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="currentColor"></circle><path d="M5.5 9.5l2.3 2.3L12.8 6.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>' + esc(t('checkedIn').charAt(0) + t('checkedIn').slice(1).toLowerCase()) + '</div>' : '') + '</a>';
    };
    $('laterList').innerHTML = (later.length ? '<div class="hint" style="padding-bottom:8px;font-weight:700">' + esc(t('laterToday')) + '</div>' + later.map(rowOf).join('') : '') +
      (done.length ? fold('day-done', t('doneToday'), done.length, done.map(rowOf).join(''), false) : '');
    renderSeason();
    renderPulse();
    var up = $('dayUpcoming');
    // Every referee sees their whole upcoming slate, not just the next
    // game. This list was preview-only until 2026.11.16-f, which meant
    // a referee could never open a later game to request an evaluation.
    var upFold = function (n, inner) { return fold('day-up', t('upTitle'), n, inner, false); };
    if (!up.querySelector('details')) up.innerHTML = upFold('', '<div class="pad hint" style="padding-top:8px">' + esc(t('loadingReview')) + '</div>');
    var upName = me.first_name + ' ' + me.last_name;
    upcomingFor(upName, 90, me.nameKeys).then(function (list) {
      var l2 = list.filter(function (g) { return g.date !== todayStr(); });
      up.innerHTML = l2.length ? upFold(l2.length, upcomingHtml(l2, upName, me.nameKeys)) : '';
    }).catch(function () { up.innerHTML = ''; });
    var note = S.notes[0];
    // One line until opened, and opening it is what counts as read.
    $('noteBox').innerHTML = note ? fold('day-note', t('dayNote'), '', '<div class="note"><div class="who">' + esc(note.observer || '') + (note.rater_role ? ', ' + esc(note.rater_role) : '') + (note.date ? ', ' + esc(t('noteFrom')) + ' ' + esc(dayLong(note.date)) : '') + '</div><div class="text">' + minTag(note.match_minute, note.topic) + esc(note.final_note || note.cleaned_note || '') + '</div>' + momsHtml(note.moments) + '<a href="#notes">' + esc(t('allNotes')) + '</a></div>', false) : '';
    var nf = $('noteBox').querySelector('details');
    if (nf) nf.addEventListener('toggle', function () {
      if (!nf.open || nf.seen || !nf.offsetParent) return;
      nf.seen = true; markRead([note]);
      S.unreadIds = (S.unreadIds || []).filter(function (id) { return id !== note.id; }); S.unreadN = S.unreadIds.length; updateNoteBadge(); fbPaint();
    });
    var lateLine = (S.lateOpen || []).length ? '<a class="rowbtn" href="#ops" style="margin-top:10px;border-color:var(--red)"><span><span class="t">' + esc(t('lateOpenTitle').replace('{n}', S.lateOpen.length)) + '</span><br><span class="s">' + esc(S.lateOpen.map(function (l) { return l.ref_name + ', ' + (l.venue || '') + (l.field ? ' ' + fieldShort(l.field) : '') + ', ' + (l.eta_min || '') + ' min'; }).slice(0, 3).join('. ')) + '</span></span></a>' : '';
    var evalLine = (S.evalWaiting || []).length ? '<a class="rowbtn" href="#center/evals" style="margin-top:10px;border-color:var(--red)"><span><span class="t">' + esc(t('evalWaitingTitle').replace('{n}', S.evalWaiting.length)) + '</span><br><span class="s">' + esc(S.evalWaiting.slice(0, 3).map(function (q) { return q.ref_name + ', ' + dayShort(q.game_date); }).join('. ')) + '</span></span></a>' : '';
    $('staffLine').innerHTML = lateLine + evalLine + ((S.staffMsgs || []).length ? '<a class="rowbtn" href="#ops" data-tab="staff" style="margin-top:10px;border-color:var(--gold)"><span><span class="t">' + esc(t('smTodayTitle').replace('{n}', S.staffMsgs.length)) + '</span><br><span class="s">' + esc((S.staffMsgs[0].from_name || '') + ': ' + S.staffMsgs[0].body.slice(0, 90)) + '</span></span></a>' : '');
    var coachedHere = S.games.some(function (x) { return (S.coachedVenues || []).indexOf(x.venue) >= 0; });
    var coachEvals = iCan('evaluations') ? (ER.mine || []).filter(function (r) { return r.coach_person_id === S.me.person_id && r.status === 'assigned' && r.game_date >= todayStr(); }) : [];
    var coachEvalHtml = coachEvals.map(function (r) { return '<div class="card" style="border-color:var(--red);gap:6px"><b>' + esc(t('evalYouAssigned')) + '</b><div>' + refLink(r.ref_name) + ', ' + esc(dayLong(r.game_date)) + ', ' + esc(r.venue || '') + '. ' + esc(t('evalPurpose.' + r.purpose)) + '</div><div class="actions" style="padding:0"><a class="btn primary" href="evaluator.html?gameId=' + esc(r.game_id) + '">' + esc(t('evalOpenEvaluator')) + '</a><a class="btn outline" href="#coach/game/' + esc(r.game_id) + '">' + esc(t('details')) + '</a></div></div>'; }).join('');
    $('co90Line').innerHTML = co90DayHtml();
    $('asgLine').innerHTML = asgDayHtml(); wireAsgDay($('asgLine'));
    // A license to renew sits with what needs an answer; a good one is a line further down.
    var lic = $('licLine'); lic.innerHTML = reregisterHtml();
    $('s-day').insertBefore(lic, lic.querySelector('details') ? $('premiumLine') : $('asgLine'));
    $('sessionsLine').innerHTML = signupCardHtml(); wireSignup($('sessionsLine'));
    $('premiumLine').innerHTML = premiumHtml(); wirePremium($('premiumLine'));
    // A director who also referees keeps their own year, below the tools.
    renderWrap().then(function () { if (!WRAP.pick) $('s-day').toggleAttribute('data-refs', !!(WRAP.me && Number(WRAP.me.games))); }, function () {});
    $('evalAct').innerHTML = coachEvalHtml;
    // Where the person's own evaluations stand: one line until opened.
    var evalPaint = function () {
      if (!S.me) return;
      var myEval = (ER.mine || []).filter(function (r) { return r.ref_person_id === S.me.person_id && (r.status === 'assigned' || r.status === 'requested') && r.game_date >= todayStr(); })[0];
      var el = $('evalLine'), body = progressHtml(ER.prog) + (myEval ? '<div class="card" style="border-color:var(--gold);gap:4px"><div>' + esc(dayLong(myEval.game_date)) + ', ' + esc(myEval.venue || '') + '. ' + esc(t('evalPurpose.' + myEval.purpose)) + '. ' + esc(t('evalStatus.' + myEval.status)) + '</div></div>' : '');
      el.innerHTML = body ? fold('day-eval', t('evalReqTitle'), '', body, false) : '';
    };
    if (ER.prog === undefined) { ER.prog = null; var forWho = me.person_id; sb.rpc('eval_progress').then(function (pr) { if (!S.me || S.me.person_id !== forWho) return; ER.prog = pr.data || null; evalPaint(); }); }
    evalPaint();
    $('bulletins').innerHTML = (coachedHere ? '<div class="bulletin plain"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="9" stroke="currentColor" stroke-width="2"></circle><path d="M7 11.5l3 3 5-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg><div class="text">' + esc(t('coachHereToday')) + ' <a href="#" id="badgeLink">' + esc(t('lanyard')) + '</a><div id="badgeBox" hidden style="margin-top:8px"><img src="assets/badge.png" alt="" style="width:130px;border-radius:8px"><div class="hint">' + esc(t('badgeCaption')) + '</div></div></div></div>' : '') + S.bulletins.map(function (b) {
      // A bulletin that announces a class or test carries its own Sign up.
      var cand = (SES.list || []).filter(function (x) { return b.title && b.title.slice(-(x.title || '').length - 2) === ': ' + x.title; });
      var ses = cand.filter(function (x) { return x.date === b.end_date; })[0] || (cand.length === 1 ? cand[0] : null);
      return { b: b, ses: ses || cand[0], own: !!ses };
    // An invitation-only session is announced only to the people on its list.
    }).filter(function (p) { return !(p.ses && p.ses.open_to === 'invite' && !mySignup(p.ses.id)); }).slice(0, 2).map(function (p) {
      var b = p.b, ses = p.ses;
      if (ses && p.own && sesBulAuto(b.body)) { var bt = sesBulText(ses); b = { title: bt.title, body: bt.body, severity: b.severity }; }
      var act = !ses ? '' : mySignup(ses.id) ? '<span class="pill ok">' + esc(t('bulSigned')) + '</span>' : '<button class="btn outline small" data-bul-ses="' + ses.id + '">' + esc(t('sesSignUp')) + '</button>';
      return '<div class="bulletin' + (b.severity && b.severity !== 'info' ? ' hot' : '') + '"><div class="bul-head"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10v4h3l7 4V6l-7 4H4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M18 9a4 4 0 010 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg><span>' + esc(t('bulTag')) + '</span><span class="bul-from">' + esc(t('fromState')) + '</span></div>' +
        (b.title ? '<div class="bul-title">' + esc(b.title) + '</div>' : '') + '<div class="text">' + esc(b.body || '') + '</div>' + (act ? '<div class="bul-act">' + act + '</div>' : '') + '</div>';
    }).join('');
    $('bulletins').querySelectorAll('[data-bul-ses]').forEach(function (bt) { bt.onclick = function () { FOLD.signup = true; $('sessionsLine').innerHTML = signupCardHtml(); wireSignup($('sessionsLine')); $('sessionsLine').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    $('coachEntry').innerHTML = iCan('coaching') ? '<a class="rowbtn" href="#coach" style="margin-top:14px"><span><span class="t">' + esc(t('coachingEntry')) + '</span><br><span class="s">' + esc(t('coachingEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('findRefEntry').innerHTML = canSeeRef() ? '<div class="card" style="gap:8px"><b>' + esc(t('findRefTitle')) + '</b><div class="hint">' + esc(t('findRefHint')) + '</div><div class="go"><input id="findRefQ" type="search" aria-label="' + esc(t('findRefTitle')) + '" placeholder="' + esc(t('coachSearch')) + '" autocomplete="off" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline" id="findRefGo">' + esc(t('go')) + '</button></div><div class="chips" id="findRefPicks" style="padding:0"></div><div class="msg" id="findRefMsg" hidden></div></div>' : '';
    var fq = $('findRefQ');
    if (fq) {
      var ft = null;
      var runFindRef = async function () {
        var q = fq.value.trim(); if (q.length < 2) { $('findRefPicks').innerHTML = ''; $('findRefMsg').hidden = true; return; }
        var r = await sb.rpc('find_ref', { p_q: q });
        var m = $('findRefMsg');
        if (r.error) { m.hidden = false; m.className = 'msg bad'; m.textContent = r.error.message; return; }
        m.hidden = (r.data || []).length > 0; m.className = 'msg'; m.textContent = t('noMatchShort');
        $('findRefPicks').innerHTML = (r.data || []).map(function (p) { return '<a class="chip-btn" style="text-decoration:none" href="#ref/' + encodeURIComponent(p.name) + '">' + esc(p.name) + (p.city ? ' <small>' + esc(p.city) + '</small>' : '') + '</a>'; }).join('');
      };
      fq.oninput = function () { clearTimeout(ft); ft = setTimeout(runFindRef, 300); };
      fq.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(ft); runFindRef(); } };
      $('findRefGo').onclick = runFindRef;
    }
    $('reviewEntry').innerHTML = iCan('review') ? '<a class="rowbtn" href="#review" style="margin-top:8px"><span><span class="t">' + esc(t('reviewEntry')) + '</span>' + pillBadge('review') + '<br><span class="s">' + esc(t('reviewEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('centerEntry').innerHTML = iCan('review') ? '<a class="rowbtn" href="#center" style="margin-top:8px"><span><span class="t">' + esc(t('centerEntry')) + '</span>' + pillBadge('evals', 'undrafted') + '<br><span class="s">' + esc(t('centerEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('stateEntry').innerHTML = iCan('state_view') ? '<a class="rowbtn" href="#state" style="margin-top:8px"><span><span class="t">' + esc(t('stateEntry')) + '</span><br><span class="s">' + esc(t('stateEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    progEntry();
    $('opsEntry').innerHTML = iCan('command_center') ? '<a class="rowbtn" href="#ops" style="margin-top:8px"><span><span class="t">' + esc(t('opsEntry')) + '</span>' + pillBadge('premium') + '<br><span class="s">' + esc(t('opsEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('asgEntry').innerHTML = iCan('assigning') ? '<a class="rowbtn" href="#assign" style="margin-top:8px"><span><span class="t">' + esc(t('asgEntryT')) + '</span><br><span class="s">' + esc(t('asgEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    var pb = $('previewBar');
    if (S.me.previewing) { pb.style.display = 'flex'; $('previewText').textContent = t('previewing').replace('{name}', S.me.first_name + ' ' + S.me.last_name) + ' ' + t('previewNoWrite'); $('previewStop').textContent = t('previewStop'); $('previewStop').onclick = async function () { await sb.rpc('clear_preview'); location.hash = ''; start(); }; }
    else pb.style.display = 'none';
    $('viewAsEntry').innerHTML = S.me.real_admin && !S.me.previewing ? '<div class="card" style="gap:8px;margin-top:8px"><div class="hint" style="font-weight:700">' + esc(t('viewAs')) + '</div><div class="hint">' + esc(t('viewAsHint')) + '</div><div class="go"><input id="viewAsQ" aria-label="' + esc(t('viewAs')) + '" placeholder="' + esc(t('coachSearch')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline" id="viewAsGo">' + esc(t('go')) + '</button></div><div class="chips" id="viewAsPicks"></div><div class="msg" id="viewAsMsg" hidden></div></div>' : '';
    var vq = $('viewAsQ');
    if (vq) {
      var vt = null;
      var runViewAs = async function () {
          var q = vq.value.trim(); if (q.length < 2) { $('viewAsPicks').innerHTML = ''; return; }
          busy(true);
          var parts = q.split(/\s+/);
          var qr = sb.from('people').select('id,first_name,last_name,city').limit(10);
          qr = parts.length >= 2 ? qr.ilike('first_name', parts[0] + '%').ilike('last_name', parts.slice(1).join(' ') + '%') : qr.or('last_name.ilike.' + parts[0] + '*,first_name.ilike.' + parts[0] + '*');
          var r = await qr.order('last_name');
          busy(false);
          var m = $('viewAsMsg');
          if (r.error) { m.hidden = false; m.className = 'msg bad'; m.textContent = r.error.message; return; }
          m.hidden = (r.data || []).length > 0; m.className = 'msg'; m.textContent = t('noMatchShort');
          $('viewAsPicks').innerHTML = (r.data || []).map(function (p) { return '<button class="chip-btn" data-viewas="' + p.id + '">' + esc(p.first_name + ' ' + p.last_name) + (p.city ? ' <small>' + esc(p.city) + '</small>' : '') + '</button>'; }).join('');
          $('viewAsPicks').querySelectorAll('[data-viewas]').forEach(function (b) { b.onclick = async function () { b.disabled = true; busy(true); var rr = await sb.rpc('set_preview', { p_target: parseInt(b.getAttribute('data-viewas'), 10) }); busy(false); if (rr.error) { b.disabled = false; m.hidden = false; m.className = 'msg bad'; m.textContent = rr.error.message; return; } location.hash = ''; start(); }; });
      };
      vq.oninput = function () { clearTimeout(vt); vt = setTimeout(runViewAs, 300); };
      vq.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(vt); runViewAs(); } };
      $('viewAsGo').onclick = runViewAs;
    }
    $('evalsEntry').innerHTML = iCan('evaluations') ? '<a class="rowbtn" href="#coach" style="margin-top:8px"><span><span class="t">' + esc(t('myEvalsTitle')) + '</span>' + (S.myEvalsOpenN ? ' <span class="pillbadge">' + (S.myEvalsOpenN > 99 ? '99+' : S.myEvalsOpenN) + '</span>' : '') + '<br><span class="s">' + esc(t('evalsEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('eodEntry').innerHTML = canEod() ? '<a class="rowbtn" href="#eod" style="margin-top:8px"><span><span class="t">' + esc(t('eodEntry')) + '</span>' + pillBadge('pay') + '<br><span class="s">' + esc(t('eodEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('setupEntry').innerHTML = (canSetup() ? '<a class="rowbtn" href="#setup" style="margin-top:8px"><span><span class="t">' + esc(t('setupEntry')) + '</span><br><span class="s">' + esc(t('setupEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '') +
      ((iCan('setup') || iCan('payments')) && !financeOnly() ? '<a class="rowbtn" href="#setup" id="finEntry" style="margin-top:8px"><span><span class="t">' + esc(t('finEntry')) + '</span><br><span class="s">' + esc(t('finEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '');
    var fe = $('finEntry'); if (fe) { fe.onclick = function () { FOLD.finance = true; }; refBadge(); }
    $('schedEntry').innerHTML = canSched() ? '<a class="rowbtn" href="#sched" style="margin-top:8px"><span><span class="t">' + esc(t('schedEntry')) + '</span><br><span class="s">' + esc(t('schedEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    keepCard();
    $('emergEntry').innerHTML = canEmerg() ? '<a class="rowbtn" href="#emerg" style="margin-top:8px"><span><span class="t">' + esc(t('emergEntry')) + '</span><br><span class="s">' + esc(t('emergEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    $('peopleEntry').innerHTML = iCan('people') ? '<a class="rowbtn" href="#people" style="margin-top:8px"><span><span class="t">' + esc(t('peopleEntry')) + '</span>' + pillBadge('names') + '<br><span class="s">' + esc(t('peopleEntryHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '';
    wireFeedback();
    loadPills();
    var bl = $('badgeLink'); if (bl) bl.onclick = function (e) { e.preventDefault(); var bx = $('badgeBox'); bx.hidden = !bx.hidden; };
    var r = rulesFor(g || S.games[0]);
    $('rulesLink').style.display = r ? '' : 'none'; if (r) $('rulesLink').href = r;
    $('rulesNote').style.display = (g && !r) ? '' : 'none';
    $('libraryLink').href = C.library || '#';
    $('guideLink').href = (C.library || 'library.html') + '#hub-start';
  }
  function cardHtml(g) {
    var inAt = S.checkins[String(g.game_id)];
    if (isHQ(g)) {
      var role = String(g.hq_role || '').toUpperCase() === 'SC' ? t('roleSC') : /standby/i.test(g.field + ' ' + g.age_group) ? t('roleStandby') : (g.age_group || '');
      // The hero already carries Referee HQ, the time and the venue;
      // this card is the role and the action.
      return '<div class="card" style="border-top-color:var(--gold);margin-top:12px">' +
        '<div>' + esc(t('youAreToday')) + ' ' + esc(role) + '.</div>' +
        '<div class="actions">' + checkinBtn(g, inAt) + '</div><div class="hint">' + esc(t('hqHint')) + '</div><div class="msg bad" id="ci-msg-' + esc(g.game_id) + '" hidden></div></div>';
    }
    // The hero above already carries the time, field, matchup and crew;
    // this card is the actions.
    return '<div class="card" style="margin-top:12px">' +
      (isCoachSlot(g) ? '<div>' + esc(t('coachSlot')) + (g.field ? ', ' + esc(g.field) : '') + '.</div>' : '') +
      (inAt
        ? '<div class="actions">' + checkinBtn(g, inAt) + '</div>' +
          '<div class="actions" style="padding-top:0">' + (mapLayoutFor(g.venue) ? '<a class="btn primary" style="flex-grow:1" href="#map/' + encodeURIComponent(g.venue || '') + '/' + encodeURIComponent(g.field || '') + '">' + esc(t('mapToField').replace('{f}', fieldShort(g.field || ''))) + '</a>' : '') + '<a class="btn outline" href="#game/' + esc(g.game_id) + '">' + esc(t('details')) + '</a></div>'
        : '<div class="actions">' + checkinBtn(g, inAt) + '<a class="btn outline" href="#game/' + esc(g.game_id) + '">' + esc(t('details')) + '</a></div>' +
          '<div class="hint">' + esc(t('checkinWhere')) + '</div>' + lateHtml(g, inAt)) +
      '<div class="msg bad" id="ci-msg-' + esc(g.game_id) + '" hidden></div></div>';
  }
  // Running late: one tap tells the Site Coordinator; the card then shows
  // whether the SC has seen it. Only before check-in, only before kickoff.
  function lateHtml(g, inAt) {
    if (inAt || gameState(g) === 'done') return '';
    var l = myLate(g);
    if (l) return '<div class="late' + (l.ack_at ? ' ok' : '') + '">' + esc(l.ack_at ? t('lateAcked').replace('{t}', clock(l.ack_at)) : t('lateSent').replace('{n}', l.eta_min || '')) + '</div>';
    if (LATE.open === String(g.game_id)) return '<div class="chips" style="margin-top:8px">' + [10, 20, 30, 45].map(function (m) { return '<button class="chip-btn small" data-late="' + m + '" data-late-game="' + esc(g.game_id) + '">' + m + ' min</button>'; }).join('') + '<button class="chip-btn small" data-late-cancel="1">' + esc(t('neverMind')) + '</button></div>';
    return '<div class="actions" style="padding-top:8px"><button class="btn outline" style="flex-grow:1;border-color:var(--gold)" data-late-open="' + esc(g.game_id) + '">' + esc(t('runningLate')) + '</button></div>';
  }
  var LATE = { open: null };
  function wireLate(root) {
    root.querySelectorAll('[data-late-open]').forEach(function (b) { b.onclick = function () { LATE.open = b.getAttribute('data-late-open'); renderAll(); }; });
    root.querySelectorAll('[data-late-cancel]').forEach(function (b) { b.onclick = function () { LATE.open = null; renderAll(); }; });
    root.querySelectorAll('[data-late]').forEach(function (b) { b.onclick = async function () {
      var g = S.games.filter(function (x) { return String(x.game_id) === b.getAttribute('data-late-game'); })[0]; if (!g) return;
      b.disabled = true;
      var r = await sb.from('late_notices').insert({ org_id: S.me.org_id, date: g.date, game_id: g.game_id, ref_name: myNameOn(g), venue: g.venue, field: g.field, eta_min: parseInt(b.getAttribute('data-late'), 10) }).select('id,game_id,ref_name,venue,field,eta_min,created_at,ack_by,ack_at');
      if (r.error) { b.disabled = false; var m = root.querySelector('#ci-msg-' + g.game_id); if (m) { m.hidden = false; m.textContent = r.error.message; } return; }
      LATE.open = null; S.late = (S.late || []).concat(r.data || []); renderAll();
    }; });
  }
  function checkinBtn(g, inAt) {
    if (inAt) return '<div class="btn done" style="flex-grow:1"><span class="disp">' + esc(t('youreIn')) + '</span><small>' + esc(clock(inAt)) + '. ' + esc(t('checkedInAt')) + '</small></div>';
    return '<button class="btn primary" id="ci-' + esc(g.game_id) + '">' + esc(t('checkIn')) + '</button>';
  }
  function wireCheckin(g, root) {
    var b = root.querySelector('#ci-' + g.game_id);
    if (!b) return;
    b.onclick = async function () {
      b.disabled = true; b.textContent = t('checkingIn');
      // Straight to the database, every game. DbPull keeps the sheet in step.
      var hr = await sb.rpc('hub_checkin', { p_game: g.game_id });
      if (hr.error || !hr.data) {
        b.disabled = false; b.textContent = t('checkIn');
        var hm = root.querySelector('#ci-msg-' + g.game_id); if (hm) { hm.hidden = false; hm.textContent = !hr.error ? t('checkinRefused') : netFail(hr.error) ? t('checkinFailed') : hr.error.message; }
        return;
      }
      var hnow = new Date().toISOString();
      S.games.forEach(function (x) { if (key(x.venue) === key(g.venue)) S.checkins[String(x.game_id)] = hnow; });
      renderAll();
    };
  }

  // ── Coaching ─────────────────────────────────────────────────────
  function iCan(section) { return !!(S.me && (S.me.unlocks || []).indexOf(section) >= 0); }
  // Setup is three keys (187): program settings ('setup', which opens
  // everything), classes and sessions ('setup_events'), venues and
  // fields ('setup_venues'). Tournament and league events ride with
  // classes and sessions; fees, the import and the sync stay with 'setup'.
  function canSetup() { return iCan('setup') || iCan('setup_events') || iCan('setup_venues') || (iCan('payments') && !financeOnly()); }

  // Read-only schedule (187, 189): the day's games by venue and field
  // for titles that hold schedule_view without the game-day board.
  // Nothing on this screen writes.
  var SCH = { date: null, venue: '', games: [] };
  function canSched() { return iCan('schedule_view') && !iCan('command_center'); }
  async function loadSched() {
    if (!SCH.date) SCH.date = todayStr();
    var r = await fetchAll(function () { return sb.from('games').select('game_id,kickoff,venue,field,age_group,competition,home,away,cr,ar1,ar2,fourth,game_num,status').eq('date', SCH.date).not('status', 'in', '(C,X,canceled_no_pay)').order('kickoff'); });
    if (r.error) throw r.error;
    SCH.games = r.data || [];
  }
  function renderSched() {
    var venues = {}; SCH.games.forEach(function (g) { venues[g.venue || ''] = (venues[g.venue || ''] || 0) + 1; });
    var vn = Object.keys(venues).sort();
    if (SCH.venue && !venues[SCH.venue]) SCH.venue = '';
    var list = SCH.games.filter(function (g) { return !SCH.venue || (g.venue || '') === SCH.venue; });
    var byV = {}; list.forEach(function (g) { (byV[g.venue || ''] = byV[g.venue || ''] || []).push(g); });
    var head = '<div class="datebar"><button class="iconbtn" data-sday="-1" aria-label="' + esc(t('schedPrev')) + '">&#8249;</button><div class="d">' + esc(dayLong(SCH.date)) + '</div><button class="iconbtn" data-sday="1" aria-label="' + esc(t('schedNext')) + '">&#8250;</button></div>' +
      (vn.length > 1 ? '<div class="pad" style="padding-top:10px"><label class="sr" for="schedVenue">' + esc(t('schedAllVenues')) + '</label><select id="schedVenue" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('schedAllVenues')) + ' (' + SCH.games.length + ')</option>' +
        vn.map(function (v) { return '<option value="' + esc(v) + '"' + (v === SCH.venue ? ' selected' : '') + '>' + esc(v || '?') + ' (' + venues[v] + ')</option>'; }).join('') + '</select></div>' : '');
    var body = !list.length ? '<div class="card"><div class="hint">' + esc(t('schedNone')) + '</div></div>' :
      Object.keys(byV).sort().map(function (v) {
        var gs = byV[v].slice().sort(function (a, b) { return String(a.field || '').localeCompare(String(b.field || ''), undefined, { numeric: true }) || String(a.kickoff).localeCompare(String(b.kickoff)); });
        return '<div class="card"><div class="disp" style="font-size:24px">' + esc(v || '?') + '</div><div class="hint">' + gs.length + ' ' + esc(t('schedGames')) + '</div>' +
          gs.map(function (g) {
            var crew = ['cr', 'ar1', 'ar2', 'fourth'].map(function (k) { return k === 'fourth' && !g[k] ? null : (g[k] || t('schedOpen')); }).filter(Boolean).join(' · ');
            return '<div class="item" style="display:block"><div><b>' + esc(clock(g.kickoff)) + '</b> · ' + esc(t('schedField')) + ' ' + esc(g.field || '?') + (g.age_group ? ' · ' + esc(g.age_group) : '') + '</div>' +
              '<div>' + esc([g.home, g.away].filter(Boolean).join(' v ')) + '</div><div class="hint">' + esc(crew) + '</div></div>';
          }).join('') + '</div>';
      }).join('');
    $('schedBody').innerHTML = head + body;
    $('schedBody').querySelectorAll('[data-sday]').forEach(function (b) { b.onclick = function () { SCH.date = shiftDate(SCH.date, parseInt(b.getAttribute('data-sday'), 10)); loadSched().then(renderSched); }; });
    var sv = $('schedVenue'); if (sv) sv.onchange = function () { SCH.venue = sv.value; renderSched(); };
  }

  // Private details (192): the 'private' key opens a person's phone,
  // email, date of birth and address, fetched on a tap because each
  // view is written to the audit log. Used on the person card and the
  // referee card.
  function privHtml(tag) {
    return iCan('private') ? '<div id="priv_' + tag + '"><button class="btn outline small" data-priv="' + tag + '">' + esc(t('privShow')) + '</button><div class="hint">' + esc(t('privHint')) + '</div></div>' : '';
  }
  function privDetail(d) {
    if (!d) return '<div class="hint">' + esc(t('privNone')) + '</div>';
    if (d.kept_private) return '<div class="hint">' + esc(t('keepShown')) + '</div>';
    var row = function (label, v) { return v ? '<div style="margin-top:6px"><span class="hint" style="font-weight:700">' + esc(label) + '</span><br>' + v + '</div>' : ''; };
    var ph = emergDigits(d.phone);
    var cs = (d.contacts || []).filter(function (c) { return c.name || c.phone || c.email; });
    // A minor's own phone and email are plain text: contact goes to the parent.
    var kid = d.age == null || d.age < 18;
    var out = row(t('privPhone'), ph ? (kid ? esc(d.phone) : '<a href="tel:' + esc(ph) + '">' + esc(d.phone) + '</a>') : '') +
      row(t('privEmail'), d.email ? (kid ? esc(d.email) : '<a href="mailto:' + esc(d.email) + '">' + esc(d.email) + '</a>') : '') +
      row(t('privDob'), d.dob ? 'XXX XX ' + esc(String(d.dob).slice(0, 4)) + (d.age != null ? ' (' + esc(t('privAge')) + ' ' + esc(String(d.age)) + ')' : '') : '') +
      row(t('privAddr'), esc([d.city, d.state, d.zip].filter(Boolean).join(', '))) +
      (cs.length ? row(t('privContacts'), cs.map(function (c) { var cp = emergDigits(c.phone); return esc(c.name || '') + (cp ? ' · <a href="tel:' + esc(cp) + '">' + esc(c.phone) + '</a>' : '') + (c.email ? ' · <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : ''); }).join('<br>')) : '');
    return '<div class="hint" style="font-weight:700">' + esc(t('privTitle')) + '</div>' + (out || '<div class="hint">' + esc(t('privNone')) + '</div>');
  }
  function wirePriv(root, tag, personId) {
    var b = root.querySelector('[data-priv="' + tag + '"]'); if (!b) return;
    b.onclick = async function () {
      b.disabled = true;
      try { var r = await sb.rpc('person_private', { p_person: personId }); if (r.error) throw r.error; var box = $('priv_' + tag); if (box) box.innerHTML = privDetail(r.data); }
      catch (e) { b.disabled = false; var bx = $('priv_' + tag); if (bx) bx.insertAdjacentHTML('beforeend', '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'); }
    };
  }

  // Areas (192): the assigning groups, events and venues a person is
  // responsible for. People managers set them on the person card; the
  // end-of-day rule reads them.
  function areasHtml(list, opts) {
    if (!iCan('people') || !list || !opts) return '';
    var kinds = ['group', 'event', 'venue'];
    var sel = 'font:inherit;flex:1;min-width:0;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)';
    return '<div><div class="hint" style="font-weight:700">' + esc(t('arTitle')) + '</div><div class="hint">' + esc(t('arHint')) + '</div><div>' +
      (list.length ? list.map(function (a) { return '<span class="pill ok" style="margin:4px 4px 0 0">' + esc(t('arKinds.' + a.kind)) + ': ' + esc(a.label || a.ref) + ' <button class="linkbtn" style="display:inline;min-height:0;padding:0 0 0 6px;color:inherit" data-artake="' + a.id + '">' + esc(t('remove')) + '</button></span>'; }).join('') : '<span class="hint">' + esc(t('arNone')) + '</span>') + '</div>' +
      '<div class="go" style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap"><select id="arKind" style="' + sel + '">' + kinds.map(function (k) { return '<option value="' + k + '">' + esc(t('arKinds.' + k)) + '</option>'; }).join('') + '</select>' +
      '<select id="arRef" style="' + sel + '"></select><button class="btn outline small" id="arAdd">' + esc(t('arAdd')) + '</button></div><div class="msg" id="arMsg" hidden></div></div>';
  }
  function wireAreas(personId, opts, again) {
    var k = $('arKind'), r = $('arRef'); if (!k || !r) return;
    var fill = function () { r.innerHTML = '<option value="">' + esc(t('arPick')) + '</option>' + ((opts[k.value] || []).map(function (o) { return '<option value="' + esc(o.ref) + '">' + esc(o.label || o.ref) + '</option>'; }).join('')); };
    fill(); k.onchange = fill;
    $('arAdd').onclick = async function () {
      if (!r.value) return;
      var x = await sb.rpc('area_add', { p_person: personId, p_kind: k.value, p_ref: r.value });
      if (x.error) { say('arMsg', t('reviewFailed') + ' ' + (x.error.message || ''), 'bad'); return; }
      again();
    };
    $('personCard').querySelectorAll('[data-artake]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t('arRemoveConfirm'))) return;
      var x = await sb.rpc('area_remove', { p_id: parseInt(b.getAttribute('data-artake'), 10) });
      if (x.error) { say('arMsg', t('reviewFailed') + ' ' + (x.error.message || ''), 'bad'); return; }
      again();
    }; });
  }

  // Emergency contacts (187, 188): a name search that returns a minor's
  // parent or guardian. Searches run on the button, never as you type,
  // because every one is written to the audit log.
  function canEmerg() { return iCan('emergency') || iCan('private'); }
  function emergWide() { return iCan('private'); }
  function emergDigits(p) { return String(p || '').replace(/[^\d+]/g, ''); }
  function emergPhone(label, phone) {
    var d = emergDigits(phone); if (!d) return '';
    return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span><b>' + esc(label) + '</b><br><span class="hint">' + esc(phone) + '</span></span>' +
      '<span style="display:flex;gap:6px"><a class="btn primary small" href="tel:' + esc(d) + '">' + esc(t('emergCall')) + '</a><a class="btn outline small" href="sms:' + esc(d) + '">' + esc(t('emergText')) + '</a></span></div>';
  }
  function renderEmerg(list, note) {
    $('emergLead').textContent = t(emergWide() ? 'emergLead' : 'emergLeadClass');
    if (!list) { $('emergBody').innerHTML = note ? '<div class="msg bad">' + esc(note) + '</div>' : ''; return; }
    if (!list.length) { $('emergBody').innerHTML = '<div class="card"><div class="hint">' + esc(t(emergWide() ? 'emergNone' : 'emergNoneToday')) + '</div></div>'; return; }
    $('emergBody').innerHTML = list.map(function (p) {
      var cs = (p.contacts || []).filter(function (c) { return c.phone || c.email; });
      return '<div class="card"><div class="disp" style="font-size:24px">' + esc(p.name) + '</div><div class="hint">' + esc(t('emergAge')) + ' ' + esc(String(p.age)) + '</div>' +
        (cs.length ? cs.map(function (c) {
          var nm = (c.name || c.email || '') + (c.verified ? '' : ' (' + t('emergUnverified') + ')');
          return (c.phone ? emergPhone(nm, c.phone) : '<div style="margin-top:8px"><b>' + esc(nm) + '</b></div>') +
            (c.email ? '<div class="hint"><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></div>' : '');
        }).join('') : '<div class="msg bad" style="margin-top:8px">' + esc(t('emergNoContact')) + '</div>') +
        // Only when no parent phone is on file; a call, never a text.
        (emergDigits(p.phone) && !cs.some(function (c) { return emergDigits(c.phone); }) ? '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span><b>' + esc(t('emergOwn')) + '</b><br><span class="hint">' + esc(p.phone) + '</span></span><a class="btn outline small" href="tel:' + esc(emergDigits(p.phone)) + '">' + esc(t('emergCall')) + '</a></div>' : '') + '</div>';
    }).join('');
  }
  async function searchEmerg() {
    var q = $('emergQ').value.trim();
    if (q.length < 2) { renderEmerg(null, t('emergShort')); return; }
    busy(true);
    try { var r = await sb.rpc('emergency_lookup', { p_q: q }); if (r.error) throw r.error; renderEmerg(r.data || []); }
    catch (e) { renderEmerg(null, t('reviewFailed') + ' ' + (e && e.message || '')); }
    busy(false);
  }
  // The day the Coaching screen shows. Today unless the coach picked another
  // game day (a tournament on Saturday, looked at on Monday).
  function regSeason() { var d = new Date(); return d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0); }
  function areaWord(a) { return t('co90Area.' + a) || a; }
  function areaR90(a) { return t('co90AreaR90.' + a) || ''; }
  function co90DayHtml() {
    var c = S.co90;
    if (!c || !c.group_name) return '';
    var pts = (c.points || []).map(function (p) { return '<div><span class="pill" style="margin-right:6px">' + esc(areaWord(p.area)) + '</span>' + esc(p.point) + '</div>'; }).join('');
    var note = (c.notes || [])[0];
    return fold('day-co90', t('co90YourGroup').replace('{g}', c.group_name), '', '<div class="card" style="border-color:var(--gold);gap:6px">' +
      '<div class="hint">' + esc(t('co90Mentor')) + ': ' + esc(c.mentor || t('co90None')) + '. ' + esc(t('co90National')) + ': ' + esc(c.national || t('co90None')) + '.</div>' +
      (pts ? '<div style="display:flex;flex-direction:column;gap:4px">' + pts + '</div>' : '<div class="hint">' + esc(t('scEmpty')) + '</div>') +
      (note ? '<div class="hint" style="border-top:1px solid var(--line);padding-top:6px">\u201c' + esc(note.body) + '\u201d \u00b7 ' + esc(note.author || '') + '</div>' : '') + '</div>', false);
  }
  function coachDay() { return S.coach.date || todayStr(); }
  // Four weeks of days, Monday first. Each day has an AM and a PM half to tap. Days with games are marked.
  function availCalHtml() {
    var today = todayStr(), gameDays = {}; (S.coach.days || []).forEach(function (d) { gameDays[d] = 1; });
    var start = new Date(today + 'T12:00:00'); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    var weeks = [], d = new Date(start), end = shiftDate(today, 27);
    for (var w = 0; w < 5; w++) { var row = []; for (var i = 0; i < 7; i++) { row.push(iso(d)); d.setDate(d.getDate() + 1); } weeks.push(row); if (row[6] >= end) break; }
    var dows = S.lang === 'es' ? ['L', 'M', 'X', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    var monthOf = function (ds) { return new Date(ds + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short' }); };
    weeks = weeks.filter(function (row, i) { return i === 0 || row.some(function (ds) { return gameDays[ds]; }); });
    var cells = weeks.map(function (row) {
      return '<div class="avweek">' + row.map(function (ds) {
        var past = ds < today, dt = new Date(ds + 'T12:00:00');
        if (past) return '<div class="avday past"><span class="n">' + dt.getDate() + '</span></div>';
        var hv = (S.coach.halves || {})[ds];
        if (!hv) return '<div class="avday none"><span class="n">' + dt.getDate() + '</span></div>';
        var half = function (b) { if (!hv[b]) return '<span class="avh off" aria-hidden="true"></span>'; return '<button class="avh' + (S.coach.avail[ds + b] ? ' on' : '') + '" data-av="' + ds + '|' + b + '" aria-label="' + esc(dayLong(ds) + ' ' + t(b === 'am' ? 'blockAm' : 'blockPm')) + '">' + (b === 'am' ? 'AM' : 'PM') + '</button>'; };
        return '<div class="avday' + (gameDays[ds] ? ' games' : '') + (ds === today ? ' today' : '') + '"><span class="n">' + (dt.getDate() === 1 || ds === today ? monthOf(ds) + ' ' : '') + dt.getDate() + '</span>' + half('am') + half('pm') + '</div>';
      }).join('') + '</div>';
    }).join('');
    var n = Object.keys(S.coach.avail || {}).length;
    return fold('avail', t('whenFree'), n, '<div class="avcal"><div class="avweek head">' + dows.map(function (x) { return '<div class="avdow">' + x + '</div>'; }).join('') + '</div>' + cells + '</div><div class="hint">' + esc(t('availCalHint').replace('{n}', n)) + '</div><div class="msg" id="avMsg" hidden></div>', n === 0);
  }
  async function loadCoach_() {
    var today = todayStr(), day = coachDay(), keys = S.me.nameKeys || [], until = shiftDate(today, 10), until4 = shiftDate(today, 27), me0 = S.me;
    var r = await within(Promise.all([
      fetchAll(function () { return sb.from('games').select('game_id,date,game_num,kickoff,field,age_group,gender,competition,home,away,cr,ar1,ar2,fourth,venue,status')
        .eq('date', day).not('status', 'in', '(C,X,canceled_no_pay)').order('venue').order('kickoff'); }),
      sb.from('coach_assignments').select('venue,block,fields,note').eq('date', day),
      sb.from('eval_requests').select('id,game_id,game_date,venue,purpose,status,ref_name').eq('coach_person_id', S.me.person_id).eq('status', 'assigned').gte('game_date', today).order('game_date'),
      // Coaching slots Assignr gave me, today and the next ten days: my rows only.
      fetchAll(function () { return sb.from('games').select('game_id,date,kickoff,venue,field,age_group,hq_role,cr,ar1,ar2,fourth').gte('date', today).lte('date', until).not('status', 'in', '(C,X,canceled_no_pay)').or(mineOr()).order('date').order('kickoff'); }),
      // Days ahead with games, for saying when I am free. One row per day is enough.
      sb.rpc('game_halves', { p_from: today, p_to: until4 }),
      sb.from('coach_availability').select('date,block').gte('date', today),
      sb.from('observations').select('id,date,ref_name,observer,rater_role,public_notes,cleaned_note,final_note,cleanup_status,area,field,game_id,created_at' + OBS_MIN).order('created_at', { ascending: false }).limit(100),
      // Season totals for the workbench strip: counted on the server so a
      // heavy season is not clipped by the 100-note window above.
      sb.from('observations').select('id', { count: 'exact', head: true }).or(obsMineOr()).in('cleanup_status', ['approved', 'edited']).gte('date', todayStr().slice(0, 4) + '-01-01'),
      sb.from('evaluations').select('id', { count: 'exact', head: true }).eq('coach_person_id', S.me.person_id).in('report_status', ['submitted', 'approved'])
    ]), 45000);
    if (!samePerson(me0, S.me)) return;
    // The games could not be read: the ones already here stay, if they are for this day.
    if (!Array.isArray(r) || r[0].error) { offOn(Array.isArray(r) ? r[0].error : r.error); if (S.coach.loaded !== day) { S.coach.games = []; S.coach.loaded = ''; } return; }
    S.coach.loaded = day;
    S.coach.sentNotesN = r[7].count || 0;
    S.coach.sentEvalsN = r[8].count || 0;
    S.coach.games = r[0].data || [];
    S.coach.mine = r[1].data || [];
    S.coach.evals = r[2].data || [];
    try { var mv = await sb.from('evaluations').select('id,game_date,venue,competition,ref_name,purpose,status,report,report_status,paid_at,updated_at').eq('coach_person_id', S.me.person_id).order('game_date', { ascending: false }).limit(30); S.coach.myEvals = mv.data || []; } catch (e) { S.coach.myEvals = []; }
    S.coach.assignr = (r[3].data || []).filter(function (g) { return isCoachSlot(g) && ['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return keys.indexOf(key(g[k])) >= 0; }); });
    S.coach.assignr.filter(function (g) { return g.date === day; }).forEach(function (g) {
      if (!S.coach.mine.some(function (m) { return m.venue === g.venue; })) S.coach.mine.push({ venue: g.venue, block: 'all', fields: g.field ? [g.field] : [], note: t('fromAssignr') + (g.kickoff ? ', ' + clock(g.kickoff) : '') });
    });
    if (S.coach.mine.length && !S.coach.venue) S.coach.venue = S.coach.mine[0].venue;
    var days = {}; (r[4].data || []).forEach(function (x) { days[x.date] = { am: x.am == null ? 1 : x.am, pm: x.pm == null ? 1 : x.pm }; }); S.coach.halves = days; S.coach.days = Object.keys(days).sort();
    S.coach.avail = {}; (r[5].data || []).forEach(function (x) { S.coach.avail[x.date + x.block] = 1; });
    S.coach.notes = (r[6].data || []).filter(function (x) { return keys.indexOf(key(x.observer)) >= 0; });
    // Writing tips arrive once 136 lands; fetched tolerantly so the
    // screen is whole either way.
    try {
      var tipIds = S.coach.notes.map(function (x) { return x.id; }).filter(Boolean);
      if (tipIds.length) {
        var tp = await sb.from('observations').select('id,coach_tip').in('id', tipIds).not('coach_tip', 'is', null);
        (tp.data || []).forEach(function (x) { S.coach.notes.forEach(function (n2) { if (n2.id === x.id) n2.coach_tip = x.coach_tip; }); });
      }
    } catch (eT) {}
    // A flag the coach raised on their own note (141), equally tolerant.
    try {
      var fIds = S.coach.notes.map(function (x) { return x.id; }).filter(Boolean);
      if (fIds.length) {
        var fq = await sb.from('observations').select('id,coach_issue').in('id', fIds).not('coach_issue', 'is', null);
        if (!fq.error) { S.coach.issueCol = true; (fq.data || []).forEach(function (x) { S.coach.notes.forEach(function (n2) { if (n2.id === x.id) n2.coach_issue = x.coach_issue; }); }); }
      }
    } catch (eF) {}
    // A director's feedback on the coach's own notes (265), equally tolerant.
    S.coach.fbOn = false;
    try {
      var cIds = S.coach.notes.map(function (x) { return x.id; }).filter(Boolean);
      S.coach.notes.forEach(function (n2) { n2.fb = []; });
      for (var ci = 0; ci < cIds.length; ci += 200) {
        var cq = await sb.from('coach_feedback').select('obs_id,by_name,by_title,body,updated_at,seen_at').in('obs_id', cIds.slice(ci, ci + 200)).order('updated_at', { ascending: false });
        if (cq.error) break;
        S.coach.fbOn = true;
        (cq.data || []).forEach(function (x) { S.coach.notes.forEach(function (n2) { if (n2.id === x.obs_id && mineObs(n2)) n2.fb.push(x); }); });
      }
    } catch (eC) {}
    var mine = S.coach.notes.map(function (x) { return x.id; }).filter(Boolean);
    var names = {};
    S.coach.games.forEach(function (g) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { if (g[k]) names[g[k]] = 1; }); });
    var list = Object.keys(names);
    var r2 = await Promise.all([
      mine.length ? sb.from('note_reads').select('observation_id,read_at').in('observation_id', mine) : Promise.resolve({ data: [] }),
      list.length ? sb.from('observations').select('ref_name,date,observer,rater_role,final_note,cleaned_note,area' + OBS_MIN).in('ref_name', list).in('cleanup_status', ['approved', 'edited']).order('date', { ascending: false }).limit(500) : Promise.resolve({ data: [] })
    ]);
    S.coach.reads = {}; (r2[0].data || []).forEach(function (x) { S.coach.reads[String(x.observation_id)] = x.read_at; });
    S.coach.seen = {}; (r2[1].data || []).forEach(function (o) { var k = key(o.ref_name); (S.coach.seen[k] = S.coach.seen[k] || []).push(o); });
    coachSave();
  }
  function obsMineOr() {
    var ks = (S.me.nameKeys || []).map(function (k) { return k.replace(/[,()]/g, ' ').trim(); }).filter(Boolean);
    if (!ks.length) ks = [((S.me.first_name || '') + ' ' + (S.me.last_name || '')).trim()];
    return ks.map(function (k) { return 'observer.ilike.' + k; }).join(',');
  }
  // ── The coach workbench: the season's work by status, the national
  // working-view shape. In progress, ready to submit, needs attention
  // (returned, rejected, or sitting over a week), sent this season.
  function wbBuckets() {
    var weekAgo = Date.now() - 7 * 86400000;
    var old = function (iso) { var ms = iso ? new Date(iso).getTime() : 0; return ms > 0 && ms < weekAgo; };
    var b = { inprog: [], ready: [], attn: [], sent: [] };
    (S.coach.notes || []).forEach(function (n) {
      var st = n.cleanup_status || 'pending';
      var it = { kind: 'note', when: n.date || (n.created_at || '').slice(0, 10), n: n };
      if (st === 'approved' || st === 'edited') b.sent.push(it);
      else if (st === 'rejected' || old(n.created_at)) b.attn.push(it);
      else b.inprog.push(it);
    });
    (S.coach.myEvals || []).forEach(function (e) {
      var it = { kind: 'eval', when: e.game_date || '', e: e };
      if (e.status !== 'complete') { (old(e.updated_at) ? b.attn : b.inprog).push(it); }
      else if (e.report_status === 'returned') b.attn.push(it);
      else if (e.report_status === 'submitted' || e.report_status === 'approved') b.sent.push(it);
      else if (old(e.updated_at)) b.attn.push(it);
      else b.ready.push(it);
    });
    Object.keys(b).forEach(function (k) { b[k].sort(function (x, y) { return x.when < y.when ? 1 : -1; }); });
    return b;
  }
  function wbItemHtml(it) {
    if (it.kind === 'eval') {
      var e = it.e;
      var rs = e.status === 'complete' ? (e.report ? t('evalRs.' + (e.report_status || 'draft')) : t('evalComplete')) : t('evalInProgress');
      return '<a class="item" href="#eval/' + e.id + '"><div><b>' + esc(e.ref_name || '') + '</b> <span class="pill">' + esc(t('wbEval')) + '</span> <span class="hint">' + esc(rs) + '</span><br><span class="hint">' + esc(e.game_date ? dayLong(e.game_date) : '') + (e.venue ? ', ' + esc(e.venue) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
    }
    var n = it.n, st = n.cleanup_status || 'pending';
    var label = t('status.' + st); if (label === 'status.' + st) label = t('status.pending');
    return '<div class="item" style="cursor:default"><div><b>' + esc(n.ref_name || '') + '</b> <span class="pill">' + esc(t('wbNote')) + '</span> <span class="hint">' + esc(label) + '</span><br><span class="hint">' + esc(n.date ? dayLong(n.date) : '') + (n.area ? ', ' + esc(t('areas.' + n.area)) : '') + '</span></div></div>';
  }
  function wbHtml() {
    var b = wbBuckets();
    var sentN = (S.coach.sentNotesN || 0) + (S.coach.sentEvalsN || 0);
    var wb = S.coach.wb || {};
    var tile = function (k, n, l) { return '<button class="stat statbtn' + (wb.tile === k ? ' on' : '') + '" data-wb="' + k + '"><b>' + n + '</b><i>' + esc(l) + '</i></button>'; };
    var h = '<div class="pad" style="padding-top:14px"><div class="hint" style="font-weight:700">' + esc(t('wbTitle')) + '</div></div>' +
      '<div class="stats two" style="margin-top:8px">' + tile('inprog', b.inprog.length, t('wbInProg')) + tile('ready', b.ready.length, t('wbReady')) + '</div>' +
      '<div class="stats two" style="margin-top:2px">' + tile('attn', b.attn.length, t('wbAttn')) + tile('sent', sentN, t('wbSent')) + '</div>';
    if (wb.tile) {
      var items = b[wb.tile] || [];
      if (wb.type && wb.type !== 'all') items = items.filter(function (x) { return x.kind === wb.type; });
      h += '<div class="chips pad" style="padding-top:10px">' + [['all', 'wbAll'], ['note', 'wbNotes'], ['eval', 'wbEvals']].map(function (p) { return '<button class="chip-btn' + ((wb.type || 'all') === p[0] ? ' on' : '') + '" data-wbtype="' + p[0] + '">' + esc(t(p[1])) + '</button>'; }).join('') + '</div>' +
        '<div class="list">' + (items.length ? items.slice(0, 25).map(wbItemHtml).join('') : '<div class="card"><div class="hint">' + esc(t('wbEmpty')) + '</div></div>') + '</div>' +
        (wb.tile === 'sent' && items.length ? '<div class="pad hint">' + esc(t('wbNewest')) + '</div>' : '');
    }
    return h;
  }
  function inBlock(g, block) {
    if (!block || block === 'all') return true;
    var h = new Date(g.kickoff).getHours();
    return block === 'am' ? h < 12 : h >= 12;
  }
  function isMyField(g) {
    return (S.coach.mine || []).some(function (m) { return m.venue === g.venue && inBlock(g, m.block) && (!(m.fields || []).length || m.fields.indexOf(g.field) >= 0); });
  }
  function seenLine(name) {
    var arr = (S.coach.seen || {})[key(name)] || [];
    if (!arr.length) return '<span style="color:var(--badtext);font-weight:700">' + esc(t('notSeen')) + '</span>';
    return esc(t(arr.length === 1 ? 'seenOnce' : 'seenTimes').replace('{n}', arr.length)) + ' ' + esc(dayLong(arr[0].date));
  }
  // The national deadline: a completed evaluation is submitted within 10
  // calendar days of the match. A pill counts down on every evaluation
  // not yet submitted, red from 3 days out.
  function evalDuePill(e) {
    if (!e.game_date || e.report_status === 'submitted' || e.report_status === 'approved') return '';
    var days = Math.floor((new Date(todayStr() + 'T12:00:00') - new Date(e.game_date + 'T12:00:00')) / 86400000);
    if (days < 0) return '';
    var left = 10 - days;
    return ' <span class="pill' + (left <= 3 ? ' bad' : '') + '">' + esc(left >= 0 ? t('evalDueDays').replace('{n}', left) : t('evalOverdue')) + '</span>';
  }
  function renderCoach() {
    var venues = [];
    S.coach.games.forEach(function (g) { if (g.venue && venues.indexOf(g.venue) < 0) venues.push(g.venue); });
    if (!S.coach.venue || venues.indexOf(S.coach.venue) < 0) S.coach.venue = venues[0] || null;
    var expected = (S.coach.mine || []).length ? '<div class="card" style="border-color:var(--gold);gap:6px"><b>' + esc(t('yourBlock')) + '</b>' + S.coach.mine.map(function (m) {
        var done = 0, total = 0, refs = {};
        S.coach.games.filter(function (g) { return g.venue === m.venue && inBlock(g, m.block) && (!(m.fields || []).length || m.fields.indexOf(g.field) >= 0); }).forEach(function (g) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { if (g[k]) refs[key(g[k])] = 1; }); });
        Object.keys(refs).forEach(function (k) { total++; if (S.coach.notes.some(function (n) { return key(n.ref_name) === k && n.date === coachDay(); })) done++; });
        return '<div>' + esc(t(m.block === 'am' ? 'blockAm' : m.block === 'pm' ? 'blockPm' : 'blockAll')) + ', ' + esc(m.venue) + ((m.fields || []).length ? ', ' + esc(m.fields.map(fieldShort).join(', ')) : '') + (m.note ? '. ' + esc(m.note) : '') + '<br><span class="hint">' + esc(t('blockJob')) + ' ' + esc(t('debriefed').replace('{d}', done).replace('{n}', total)) + '</span></div>';
      }).join('') + '</div>' : '';
    var evalsCard = (S.coach.evals || []).length ? '<div class="card" style="border-color:var(--red);gap:6px"><b>' + esc(t('evalAssignedTitle')) + '</b>' + S.coach.evals.map(function (r) { return '<div>' + refLink(r.ref_name) + ', ' + esc(dayLong(r.game_date)) + ', ' + esc(r.venue || '') + '. ' + esc(t('evalPurpose.' + r.purpose)) + ' <a class="refname" href="#coach/game/' + esc(r.game_id) + '">' + esc(t('details')) + '</a></div>'; }).join('') + '<div class="hint">' + esc(t('evalAssignedHint')) + '</div></div>' : '';
    var upcoming = (S.coach.assignr || []).filter(function (g) { return g.date > coachDay(); });
    var upcomingCard = upcoming.length ? '<div class="card" style="gap:4px"><b>' + esc(t('comingUp')) + '</b>' + upcoming.map(function (g) { return '<div>' + esc(dayLong(g.date)) + ', ' + esc(clock(g.kickoff)) + ', ' + esc(g.venue || '') + (g.field ? ', ' + esc(g.field) : '') + ' <span class="hint">' + esc(t('fromAssignr')) + '</span></div>'; }).join('') + '</div>' : '';
    var myEvalsFold = (S.coach.myEvals || []).length ? fold('myevals', t('myEvalsTitle'), S.coach.myEvals.length, '<div class="list">' + S.coach.myEvals.map(function (e) { return '<a class="item" href="#eval/' + e.id + '"><div><b>' + esc(e.ref_name || '') + '</b> <span class="pill' + (e.status === 'complete' && (!e.report || e.report_status === 'approved') ? ' ok' : e.report_status === 'returned' ? ' bad' : '') + '">' + esc(e.status === 'complete' ? (e.report ? t('evalRs.' + (e.report_status || 'draft')) : t('evalComplete')) : t('evalInProgress')) + '</span>' + (e.paid_at ? ' <span class="pill ok">' + esc(t('evalPaidPill')) + '</span>' : (e.status === 'complete' && (e.report_status === 'submitted' || e.report_status === 'approved') ? ' <span class="pill">' + esc(t('evalAwaitPay')) + '</span>' : '')) + evalDuePill(e) + '<br><span class="hint">' + esc(e.game_date ? dayLong(e.game_date) : '') + (e.venue ? ', ' + esc(e.venue) : '') + (e.competition ? ', ' + esc(e.competition) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>'; }).join('') + '</div>', (S.coach.myEvals || []).some(function (e) { return !e.report || e.report_status === 'returned' || (!e.report_status && e.report); })) : '';
    var startEvalBtn = iCan('evaluations') ? '<div class="pad no-print" style="padding-top:8px"><a class="btn outline" href="evaluator.html" style="width:100%">' + esc(t('startEval')) + '</a></div>' : '';
    expected = wbHtml() + evalsCard + expected + upcomingCard + startEvalBtn + myEvalsFold;
    var availability = availCalHtml();
    expected = expected + availability;
    var vCount = {}; S.coach.games.forEach(function (g) { if (g.venue) vCount[g.venue] = (vCount[g.venue] || 0) + 1; });
    var venuePicker = venues.length > 4
      ? '<select id="venueSel" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)">' + venues.map(function (v) { return '<option value="' + esc(v) + '"' + (v === S.coach.venue ? ' selected' : '') + '>' + esc(v) + ' (' + (vCount[v] || 0) + ' ' + esc(t('stGames')) + ')</option>'; }).join('') + '</select>'
      : '<div class="chips">' + venues.map(function (v) { return '<button class="chip-btn' + (v === S.coach.venue ? ' on' : '') + '" data-venue="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div>';
    var dayList = [todayStr()].concat((S.coach.days || []).filter(function (d) { return d > todayStr(); }).slice(0, 6));
    if (dayList.indexOf(coachDay()) < 0) dayList.push(coachDay());
    var dayPicker = dayList.length > 1 ? '<div class="pad" style="padding-top:14px"><div class="hint" style="font-weight:700;padding-bottom:8px">' + esc(t('coachDay')) + '</div><div class="chips">' + dayList.map(function (d) { return '<button class="chip-btn' + (d === coachDay() ? ' on' : '') + '" data-cday="' + d + '">' + esc(d === todayStr() ? t('todayWord') : dayShort(d)) + '</button>'; }).join('') + '</div></div>' : '';
    var fbNew = S.coach.notes.filter(function (n) { return (n.fb || []).some(function (x) { return !x.seen_at; }); }).length, cf = $('coachFb');
    if (cf) cf.innerHTML = fbNew ? '<div class="pad" style="padding-top:14px"><a class="rowbtn" href="#coach/notes" style="margin:0;width:100%;border-color:var(--gold)"><span><span class="t">' + esc(t(fbNew === 1 ? 'cfbNewOne' : 'cfbNewN').replace('{n}', fbNew)) + '</span><br><span class="s">' + esc(t('cfbNewHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a></div>' : '';
    $('venuePick').innerHTML = expected + dayPicker + (venues.length ? '<div class="pad" style="padding-top:14px"><div class="hint" style="font-weight:700;padding-bottom:8px">' + esc(t('venue')) + '</div>' + venuePicker + '</div>' : '<div class="card"><div class="hint">' + esc(t('noVenuesToday')) + '</div></div>');
    var vsel = $('venueSel'); if (vsel) vsel.onchange = function () { S.coach.venue = vsel.value; renderCoach(); };
    $('venuePick').querySelectorAll('[data-wb]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-wb'); S.coach.wb = S.coach.wb || {}; S.coach.wb.tile = S.coach.wb.tile === k ? null : k; renderCoach(); }; });
    $('venuePick').querySelectorAll('[data-wbtype]').forEach(function (b) { b.onclick = function () { S.coach.wb = S.coach.wb || {}; S.coach.wb.type = b.getAttribute('data-wbtype'); renderCoach(); }; });
    $('venuePick').querySelectorAll('[data-cday]').forEach(function (b) { b.onclick = function () { S.coach.date = b.getAttribute('data-cday'); S.coach.venue = null; loadCoach().then(renderCoach); }; });
    $('venuePick').querySelectorAll('[data-venue]').forEach(function (b) { b.onclick = function () { S.coach.venue = b.getAttribute('data-venue'); renderCoach(); }; });
    $('venuePick').querySelectorAll('[data-av]').forEach(function (b) {
      b.onclick = async function () {
        var p = b.getAttribute('data-av').split('|'), on = !!S.coach.avail[p[0] + p[1]];
        if (on) delete S.coach.avail[p[0] + p[1]]; else S.coach.avail[p[0] + p[1]] = 1;
        b.classList.toggle('on', !on);
        var r = on ? await sb.from('coach_availability').delete().eq('date', p[0]).eq('block', p[1]).eq('person_id', S.me.person_id)
                   : await sb.from('coach_availability').insert({ org_id: S.me.org_id, date: p[0], person_id: S.me.person_id, block: p[1] });
        if (r.error) {
          if (on) S.coach.avail[p[0] + p[1]] = 1; else delete S.coach.avail[p[0] + p[1]];
          b.classList.toggle('on', on);
          var m = $('avMsg'); if (m) { m.hidden = false; m.className = 'msg bad'; m.textContent = t('reviewFailed') + ' ' + (r.error.message || ''); }
        }
      };
    });
    var games = S.coach.games.filter(function (g) { return g.venue === S.coach.venue && !isHQ(g) && !isCoachSlot(g); });
    var rowOfGame = function (g) {
      var crew = ['cr', 'ar1', 'ar2', 'fourth'].filter(function (k) { return g[k]; }).map(function (k) {
        var none = !((S.coach.seen || {})[key(g[k])] || []).length;
        // Plain names here: the whole row opens the game, and a link inside a
        // link breaks the row into pieces. Names are tappable on the next screen.
        return (none ? '<span style="color:var(--badtext);font-weight:700">' : '<span>') + esc(g[k]) + '</span>';
      }).join(', ');
      return '<a class="item' + (isMyField(g) ? ' mine' : '') + '" href="#coach/game/' + esc(g.game_id) + '"><div><div class="when"><div class="disp">' + esc(clock(g.kickoff)) + '</div><div class="sub">' + esc(g.field || '') + ', ' + esc(g.age_group || '') + (isMyField(g) ? ', <b>' + esc(t('yours')) + '</b>' : '') + '</div></div><div class="hint">' + crew + '</div></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
    };
    var played = games.filter(function (g) { return gameState(g) === 'done'; }), ahead = games.filter(function (g) { return gameState(g) !== 'done'; });
    $('coachGames').innerHTML = (games.length ? '<div class="pad hint" style="padding-top:12px">' + esc(t('redMeans')) + ((S.coach.mine || []).length ? ' ' + esc(t('goldMeans')) : '') + '</div>' : '') +
      '<div class="list">' + ahead.map(rowOfGame).join('') + '</div>' +
      (played.length ? fold('coach-played', t('playedGames'), played.length, '<div class="list" style="padding-top:0">' + played.map(rowOfGame).join('') + '</div>', !ahead.length) : '');
  }
  async function renderCoachGame(id, crewKey) {
    var g = S.coach.games.filter(function (x) { return String(x.game_id) === String(id); })[0];
    if (!g) {
      // Opened from a referee card or a link: fetch the one game and show its day.
      var one = await sb.from('games').select('game_id,date,game_num,kickoff,field,age_group,gender,competition,home,away,cr,ar1,ar2,fourth,venue,status').eq('game_id', id).limit(1);
      g = (one.data || [])[0];
      if (g) { S.coach.date = g.date; S.coach.venue = g.venue; await loadCoach(); if (!S.coach.games.some(function (x) { return String(x.game_id) === String(id); })) S.coach.games.push(g); }
    }
    S.coach.game = g || null;
    if (!g) { location.hash = '#coach'; return; }
    momPurge();
    var crew = ['cr', 'ar1', 'ar2', 'fourth'].filter(function (k) { return g[k]; });
    var signed = S.me.coaching_title || (S.me.titles || [])[0] || '';
    $('coachGameBody').innerHTML =
      '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(g.venue || '') + ', ' + esc(dayLong(g.date)) + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline"><div class="disp" style="font-size:48px">' + esc(clock(g.kickoff)) + '</div><div class="disp" style="font-size:48px;color:var(--count)">' + esc(fieldShort(g.field)) + '</div></div>' +
      '<div>' + esc(g.age_group || '') + (g.competition ? ', ' + esc(g.competition) : '') + '. ' + esc(g.home || '') + ' v ' + esc(g.away || '') + '</div></div>' +
      ((S.coach.evals || []).some(function (r) { return String(r.game_id) === String(g.game_id); }) || (g.competition === 'Coach Class' && g.game_id >= 995000001 && g.game_id <= 995000008 && iCan('evaluations')) ? '<div class="pad" style="padding-top:12px"><a class="rowbtn" style="margin:0;width:100%;border-color:var(--red)" href="evaluator.html?gameId=' + esc(g.game_id) + '"><span><span class="t">' + esc(t('evaluatorOpen')) + '</span><br><span class="s">' + esc(t('evaluatorHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a></div>' : '') +
      oneScreenHtml(g, crew, signed);
    wireOneScreen(g, crew, signed, id, crewKey && g[crewKey] ? crewKey : null);
    priorRefresh(g);
    nbGameLines(g);
  }
  // What other coaches have released about this crew, read again when the
  // game is opened and after a publish, so nobody needs to reload to see it.
  async function priorRefresh(g) {
    var names = ['cr', 'ar1', 'ar2', 'fourth'].map(function (k) { return g[k]; }).filter(Boolean);
    if (!names.length || !navigator.onLine) return;
    try {
      var r = await sb.from('observations').select('ref_name,date,observer,rater_role,final_note,cleaned_note,area' + OBS_MIN).in('ref_name', names).in('cleanup_status', ['approved', 'edited']).order('date', { ascending: false }).limit(200);
      if (r.error || !S.coach.game || String(S.coach.game.game_id) !== String(g.game_id)) return;
      S.coach.seen = S.coach.seen || {};
      names.forEach(function (n) { S.coach.seen[key(n)] = []; });
      (r.data || []).forEach(function (o) { var k = key(o.ref_name); (S.coach.seen[k] = S.coach.seen[k] || []).push(o); });
      var body = $('coachGameBody'); if (!body) return;
      body.querySelectorAll('[data-prior]').forEach(function (el) { el.innerHTML = priorNotesHtml(el.getAttribute('data-prior')); });
    } catch (e) {}
  }
  // ── One screen per game: a box for the crew and one per official, one
  // Save. Drafts stay on the phone as the coach types; a note that cannot
  // be sent (no signal) waits in an outbox on the phone and goes out by
  // itself. The topic chips are the Evaluator's own categories (245).
  // Two promises this code keeps: a coach never loses words, and a note is
  // never sent twice. Every row gets a key that stays the same across
  // retries, and the draft records which keys have already gone.
  // A photo is shrunk on the phone before it is sent to be read.
  function shrinkPhoto(file) {
    return new Promise(function (ok, bad) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        try {
          var m = 1800, w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, m / Math.max(w, h));
          var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          var d = cv.toDataURL('image/jpeg', 0.85); URL.revokeObjectURL(u);
          ok(d.slice(d.indexOf(',') + 1));
        } catch (e) { URL.revokeObjectURL(u); bad(e); }
      };
      im.onerror = function () { URL.revokeObjectURL(u); bad(new Error('decode')); };
      im.src = u;
    });
  }
  var TOPICS = { cr: ['POS', 'MOV', 'TW', 'IwP', 'MC', 'GM'], ar1: ['POS', 'MOV', 'OS', 'IA'], ar2: ['POS', 'MOV', 'OS', 'IA'], fourth: ['IA', 'TA'] };
  function topicName(c) { var w = t('topics.' + c); return (!w || w === 'topics.' + c) ? String(c || '') : w; }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  // ── Game notes (261): the coach's own notebook for a game. A moment is
  // a minute, an official and a line. It is kept on the phone the instant
  // it is added, then in the coach's private store, so it can be read at
  // home on another device. Nobody else can read it.
  // Game notes are kept in the coach's notebook (270). The phone drops only
  // its own copy of a note the store already holds, after MOM_LOCAL_DAYS.
  var MOM_LOCAL_DAYS = 30, MOM_DB = null, MOM_BUSY = false, MOM_REF = null;   // MOM_REF: null not asked yet, false the store has no ref_name column (before 271)   // MOM_DB: null not asked yet, false the store is not there
  function momKey(gid) { return 'hub-moments|' + C.org + '|' + S.me.person_id + '|' + gid; }
  function momRows(gid) { var a = lsGet(momKey(gid)); return Array.isArray(a) ? a : []; }
  function momSave(gid, a) { return lsSet(momKey(gid), a.length ? a : null); }
  function momSort(a) { return a.slice().sort(function (x, y) { return (x.min || 999) - (y.min || 999) || String(x.at || '').localeCompare(String(y.at || '')); }); }
  function momMissing(err) { return /42P01|PGRST205/.test(String((err && err.code) || '')) || /coach_moments/.test(String((err && err.message) || '')) && /schema cache|does not exist|not find/i.test(String(err.message)); }
  function momPurge() {
    try {
      var cut = shiftDate(todayStr(), -MOM_LOCAL_DAYS), pre = 'hub-moments|', ks = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(pre) === 0) ks.push(k); }
      ks.forEach(function (k) {
        var a = lsGet(k); if (!Array.isArray(a)) { localStorage.removeItem(k); return; }
        var b = a.filter(function (x) { return x && (!x.up || x.del || !x.date || x.date >= cut); });   // never one the store does not hold yet
        var old3 = shiftDate(todayStr(), -3), woke = false;
        b.forEach(function (x) { if (x.no && !x.up && String(x.date || '') < old3) { delete x.no; woke = true; } });   // refused under the 3 day rule: try again
        if (woke && b.length === a.length) lsSet(k, b);
        if (b.length !== a.length) lsSet(k, b.length ? b : null);
      });
    } catch (e) {}
  }
  // The official's name is written with the note when the store can hold it (271).
  async function momInsert(row, refName) {
    if (MOM_REF !== false && refName) {
      var withName = {}; Object.keys(row).forEach(function (k) { withName[k] = row[k]; }); withName.ref_name = refName.slice(0, 200);
      var r = await sb.from('coach_moments').insert(withName);
      if (!r.error || !/PGRST204|42703/.test(String(r.error.code || ''))) { if (!r.error) MOM_REF = true; return r; }
      MOM_REF = false;
    }
    return await sb.from('coach_moments').insert(row);
  }
  // Sends what the phone holds and reads what another device added. The
  // list is read fresh and written whole around every wait, never held
  // across one, so a moment added meanwhile is not overwritten.
  async function momSync(g) {
    if (MOM_BUSY || MOM_DB === false || !S.me || !S.me.person_id || S.me.previewing || !navigator.onLine) return;
    MOM_BUSY = true;
    var gid = g.game_id, me = S.me.person_id;
    try {
      var todo = momRows(gid).filter(function (x) { return x.del || (!x.up && !x.no); });
      for (var i = 0; i < todo.length; i++) {
        var x = todo[i], r = null;
        try {
          r = x.del ? await sb.from('coach_moments').delete().eq('src_key', x.k)
            : await momInsert({ org_id: S.me.org_id, person_id: me, game_id: gid, game_date: x.date || g.date, who: x.who, minute: x.min || null, body: x.text, src_key: x.k }, x.who !== 'crew' ? String(g[x.who] || '') : '');
        } catch (e) { r = { error: e }; }
        if (!S.me || S.me.person_id !== me) return;
        if (r.error && momMissing(r.error)) { MOM_DB = false; return; }
        var code = String((r.error && r.error.code) || ''), done = !r.error || code === '23505';
        // Only the store's own rules (a bad value, not allowed) end the retries; anything else is tried again later.
        if (!done && !/^(23514|42501)$/.test(code)) return;
        if (!done && code === '42501' && String(x.date || '') < shiftDate(todayStr(), -3)) continue;   // the old 3 day rule (261): asked again later, 270 lets it in
        MOM_DB = true;
        var b = momRows(gid);
        if (x.del) { if (done) b = b.filter(function (y) { return y.k !== x.k; }); }
        else b.forEach(function (y) { if (y.k === x.k) { if (done) y.up = true; else y.no = true; } });   // a refusal stays on the phone and is not asked again
        momSave(gid, b);
      }
      var p = null; try { p = await sb.from('coach_moments').select('src_key,who,minute,body,created_at,game_date').eq('game_id', gid).eq('person_id', me).limit(500); } catch (e2) { p = { error: e2 }; }
      if (!S.me || S.me.person_id !== me) return;
      if (p.error) { if (momMissing(p.error)) MOM_DB = false; return; }
      MOM_DB = true;
      var there = {}; (p.data || []).forEach(function (d) { there[d.src_key] = d; });
      // Only ever adds: a moment on this phone is never dropped because the
      // store does not list it. Its days are counted by momPurge.
      var c = momRows(gid), have = {};
      c.forEach(function (y) { have[y.k] = 1; });
      Object.keys(there).forEach(function (k) { if (have[k]) return; var d = there[k]; c.push({ k: k, who: d.who, min: d.minute || null, text: d.body, at: d.created_at, date: d.game_date, up: true }); });
      momSave(gid, c);
    } finally { MOM_BUSY = false; }
  }
  function momBoxHtml(crew) {
    var ks = (crew.length > 1 ? ['crew'] : []).concat(crew);
    return '<div class="obx mombox" id="momBox"><div class="obx-head"><div><div class="t">' + esc(t('momTitle')) + '</div><div class="s">' + esc(t('momLead')) + '</div></div></div>' +
      '<div class="chips obx-chips" id="momWho">' + ks.map(function (k) { return '<button type="button" class="chip-btn small" data-who="' + k + '" aria-pressed="false">' + esc(t('momWho.' + k)) + '</button>'; }).join('') + '</div>' +
      '<div class="mom-add"><input id="momMin" type="number" inputmode="numeric" min="1" max="150" step="1" placeholder="' + esc(t('momMinPh')) + '" aria-label="' + esc(t('boxMinute')) + '">' +
      '<input id="momText" type="text" maxlength="600" enterkeyhint="done" autocomplete="off" placeholder="' + esc(t('momTextPh')) + '" aria-label="' + esc(t('momTextPh')) + '">' +
      '<button type="button" class="btn outline small" id="momAdd">' + esc(t('momAdd')) + '</button></div>' +
      '<div class="msg" id="momMsg" hidden></div><div id="momList"></div><div class="hint" id="momState" hidden></div></div>';
  }
  function draftKey(g) { return 'hub-note-draft|' + C.org + '|' + S.me.person_id + '|' + g.game_id; }
  function outboxKey() { return 'hub-note-outbox|' + C.org + '|' + S.me.person_id; }
  // The outbox is always read fresh and written whole in one step, never
  // held across a wait, so a save and a send cannot overwrite each other.
  function outboxRows() { var a = lsGet(outboxKey()); return Array.isArray(a) ? a : []; }
  function outboxAdd(row) { var a = outboxRows(); if (a.some(function (x) { return x.src_key === row.src_key; })) return true; a.push(row); return lsSet(outboxKey(), a); }
  function outboxDrop(srcKey) { var a = outboxRows().filter(function (x) { return x.src_key !== srcKey; }); lsSet(outboxKey(), a.length ? a : null); }
  function outboxMark(srcKey, msg) { var a = outboxRows(); a.forEach(function (x) { if (x.src_key === srcKey) x._err = String(msg || 'error').slice(0, 200); }); lsSet(outboxKey(), a.length ? a : null); }
  // A failure that never reached the database (no signal, a dropped
  // request) is worth keeping and trying again. Anything the database
  // answered with a code is a real refusal and is not.
  function netFail(err) { if (err && err.code) return false; return !navigator.onLine || !err || /failed to fetch|networkerror|load failed|network request failed/i.test(String(err.message || err)); }
  function rowOnly(x) { var y = {}; Object.keys(x).forEach(function (k) { if (k.charAt(0) !== '_') y[k] = x[k]; }); return y; }
  var OUTBOX_BUSY = false;
  async function flushOutbox(retryRefused) {
    if (OUTBOX_BUSY || !S.me || !S.me.person_id || S.me.previewing) return 0;
    OUTBOX_BUSY = true;
    var sent = 0, tried = {}, me = S.me.person_id;
    try {
      for (var guard = 0; guard < 200; guard++) {
        if (!S.me || S.me.person_id !== me) break;
        var next = outboxRows().filter(function (x) { return !tried[x.src_key] && (retryRefused || !x._err); })[0];
        if (!next) break;
        tried[next.src_key] = true;
        var r = null; try { r = await sb.from('observations').insert(rowOnly(next)); } catch (e) { r = { error: e }; }
        if (!S.me || S.me.person_id !== me) break;
        // Already there (a retry after a reply was lost) counts as sent.
        if (!r.error || String(r.error.code || '') === '23505') { outboxDrop(next.src_key); sent++; continue; }
        if (netFail(r.error)) break;
        outboxMark(next.src_key, r.error.message);
      }
    } finally { OUTBOX_BUSY = false; }
    outboxPaint();
    return sent;
  }
  function momWake() { if (S.me && S.me.person_id && S.coach && S.coach.game && $('momBox')) momSync(S.coach.game); }
  window.addEventListener('online', function () { flushOutbox(); momWake(); });
  // A weak signal does not always announce itself: also try when the Hub
  // comes back to the front, and once a minute while notes are waiting.
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { flushOutbox(); momWake(); } });
  setInterval(function () { if (S.me && S.me.person_id && outboxRows().some(function (x) { return !x._err; })) flushOutbox(); }, 60000);
  var ONE_SAVING = {};
  function outboxHtml() {
    var rows = outboxRows(), wait = rows.filter(function (x) { return !x._err; }), bad = rows.filter(function (x) { return x._err; });
    return (wait.length ? '<div class="card" style="border-color:var(--gold);gap:6px"><b>' + esc(t(wait.length === 1 ? 'outboxOne' : 'outboxN').replace('{n}', wait.length)) + '</b><div class="hint">' + esc(t('outboxHint')) + '</div><button class="btn outline small" type="button" data-outbox-send>' + esc(t('outboxSend')) + '</button></div>' : '') +
      bad.map(function (x) {
        return '<div class="card" style="border-color:var(--red);gap:6px"><b>' + esc(t('outboxRefused').replace('{name}', x.ref_name || '')) + '</b><div style="font-size:15px;white-space:pre-wrap">' + minTag(x.match_minute, x.topic) + esc(x.public_notes || '') + '</div><div class="hint">' + esc(x._err || '') + '</div>' +
          '<div class="chips" style="margin:0"><button class="chip-btn small" type="button" data-outbox-retry>' + esc(t('outboxRetry')) + '</button><button class="chip-btn small" type="button" data-outbox-del="' + esc(x.src_key) + '">' + esc(t('outboxDelete')) + '</button></div></div>';
      }).join('');
  }
  function outboxPaint() {
    var el = $('outboxLine'); if (!el) return;
    el.innerHTML = outboxHtml();
    el.querySelectorAll('[data-outbox-send]').forEach(function (b) { b.onclick = function () { b.disabled = true; flushOutbox(); }; });
    el.querySelectorAll('[data-outbox-retry]').forEach(function (b) { b.onclick = function () { b.disabled = true; flushOutbox(true); }; });
    // Removing a note that could not be sent takes two presses.
    el.querySelectorAll('[data-outbox-del]').forEach(function (b) { b.onclick = function () { if (b.getAttribute('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = t('outboxDeleteSure'); return; } outboxDrop(b.getAttribute('data-outbox-del')); outboxPaint(); }; });
  }
  function oneScreenHtml(g, crew, signed) {
    var D = lsGet(draftKey(g)) || {};
    var box = function (k) {
      var isCrew = k === 'crew', d = D[k] || {}, name = isCrew ? '' : g[k];
      return '<div class="obx' + (d.text ? ' has' : '') + '" data-box="' + k + '">' +
        '<div class="obx-head"><div><div class="t">' + esc(isCrew ? t('boxCrew') : name) + '</div><div class="s">' + (isCrew ? esc(t('boxCrewHint')) : esc(t('role.' + k)) + '. ' + seenLine(name)) + '</div></div>' +
        '<div class="obx-tools">' + (Mic.ok() ? '<button class="btn outline small" type="button" data-mic aria-pressed="false">' + esc(t('micTalk')) + '</button>' : '') + (isCrew ? '' : '<a class="btn outline small" href="#ref/' + encodeURIComponent(name) + '">' + esc(t('refCardTitle')) + '</a>') + '</div></div>' +
        (isCrew ? '' : '<div data-prior="' + esc(name) + '">' + priorNotesHtml(name) + '</div><div data-nb="' + esc(name) + '"></div>') +
        '<div data-momfor="' + k + '"></div>' +
        '<textarea data-f="text" aria-label="' + esc(isCrew ? t('boxCrew') : name) + '" placeholder="' + esc(t(isCrew ? 'boxCrewPh' : 'notePlaceholder')) + '">' + esc(d.text || '') + '</textarea>' +
        '<div class="hint" data-michint hidden></div>' +
        (isCrew ? '' : (OBS_TOPIC ? '<div class="chips obx-chips">' + (TOPICS[k] || []).map(function (c) { return '<button type="button" class="chip-btn small' + (d.topic === c ? ' on' : '') + '" data-topic="' + c + '" aria-pressed="' + (d.topic === c ? 'true' : 'false') + '">' + esc(topicName(c)) + '</button>'; }).join('') + '</div>' : '')) +
        '<div class="msg" data-boxmsg hidden></div></div>';
    };
    return '<div id="outboxLine"></div>' +
      (S.me.previewing ? '' : momBoxHtml(crew)) +
      '<div class="disp h2">' + esc(t('boxTitle')) + '</div><div class="pad hint" style="padding-bottom:6px">' + esc(t('boxLead')) + '</div>' +
      '<div class="pad" style="padding-top:6px"><button class="btn outline" type="button" id="photoBtn" style="width:100%">' + esc(t('photoBtn')) + '</button><input type="file" id="photoFile" accept="image/*" hidden><div class="hint" style="margin-top:6px">' + esc(t('photoHint')) + '</div><div class="msg" id="photoMsg" hidden></div></div>' +
      (crew.length > 1 ? box('crew') : '') + crew.map(box).join('') +
      '<div id="pubBar"></div><div class="pad" id="saveAllWrap" style="padding-top:16px"><button class="btn primary" type="button" id="saveAll" style="width:100%"></button><div class="hint" id="saveAllHint" style="margin-top:8px"></div><div class="msg" id="saveAllMsg" hidden></div>' +
      '<div class="hint" style="margin-top:8px">' + esc(t('signedAs')) + ' ' + esc(S.me.first_name + ' ' + S.me.last_name) + ', ' + esc(signed) + '</div></div>';
  }
  function wireOneScreen(g, crew, signed, id, focusKey) {
    // One token per drawing of the screen: work that finishes after the
    // coach has moved to another game must not touch that other game.
    var tok = wireOneScreen.tok = {}, body = $('coachGameBody'), nudged = false, saving = false, finished = false;
    var alive = function () { return wireOneScreen.tok === tok && !!$('saveAllWrap') && body.contains($('saveAllWrap')); };
    var boxEl = function (k) { return body.querySelector('[data-box="' + k + '"]'); };
    var keys = (crew.length > 1 ? ['crew'] : []).concat(crew);
    var viewing = !!S.me.previewing, dkey = draftKey(g);
    // What a retry must remember: the stamp the row keys are built from,
    // and the keys already sent or queued.
    // seq counts the notes already finished from each box, so a second
    // note written in a box gets a key of its own.
    var metaRead = function () { var d0 = lsGet(dkey) || {}; return { stamp: d0._stamp || 0, sent: d0._sent || {}, seq: d0._seq || {} }; };
    var meta = metaRead();
    var read = function () {
      var D = {};
      keys.forEach(function (k) {
        var b = boxEl(k); if (!b) return;
        var tx = b.querySelector('[data-f="text"]'), tp = b.querySelector('[data-topic].on'), at = [];
        b.querySelectorAll('[data-att]:checked').forEach(function (c) { at.push(c.getAttribute('data-att')); });
        var d = { text: tx ? tx.value : '' }; if (tp) d.topic = tp.getAttribute('data-topic'); if (at.length) d.att = at;
        if (d.text.trim() || d.topic || at.length) D[k] = d;
        b.classList.toggle('has', !!d.text.trim());
      });
      return D;
    };
    var store = function (D) {
      if (viewing) return;
      var has = Object.keys(D).length > 0;
      if (!has) { meta.stamp = 0; meta.sent = {}; meta.seq = {}; lsSet(dkey, null); return; }
      var out = {}; Object.keys(D).forEach(function (k) { out[k] = D[k]; });
      if (meta.stamp) { out._stamp = meta.stamp; out._sent = meta.sent; out._seq = meta.seq; }
      lsSet(dkey, out);
    };
    var label = function (D) {
      var sv = $('saveAll'); if (!sv || saving || finished) return;
      var crewText = D.crew && D.crew.text.trim(), own = crew.filter(function (k) { return D[k] && D[k].text.trim(); });
      var n = own.length + (crewText ? crew.length : 0);
      sv.textContent = nudged && n ? t('saveAnyway') : n === 1 ? t('saveOne') : n ? t('saveN').replace('{n}', n) : t('saveNone');
      var skipped = crew.filter(function (k) { return own.indexOf(k) < 0; }).map(function (k) { return g[k]; });
      $('saveAllHint').textContent = viewing ? t('previewNoSave') : !n ? t('saveNoneHint') : (own.length ? t('saveFor').replace('{names}', own.map(function (k) { return g[k]; }).join(', ')) + ' ' : '') + (crewText ? t('saveCrewAll') + ' ' : '') + (skipped.length && !crewText ? t('saveSkipped').replace('{names}', skipped.join(', ')) + ' ' : '') + t('draftKept');
      sv.disabled = viewing;
    };
    var keep = function () { if (!alive() || saving || finished) return; var D = read(); store(D); label(D); };
    body.querySelectorAll('[data-box] textarea, [data-box] input').forEach(function (el) { el.oninput = keep; el.onblur = keep; });
    // ── Game notes: add, list, delete; each official's box lists its own. ──
    var gid = g.game_id, momWho = keys.indexOf(lsGet('hub-mom-who')) >= 0 ? lsGet('hub-mom-who') : crew[0];
    // ── Publish (262): a referee coach drafts with the AI and releases
    // their own saved notes on this game. Mentors do neither; their notes
    // wait in Review. Nothing shows until the unlock exists.
    var canRel = iCan('coach_release') && !viewing, pubDone = 0, publishing = false;
    var nameKey = function (v) { return String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); };
    var mineNote = function (n) { var o = nameKey(n.observer); return !!o && ((S.me.nameKeys || []).indexOf(o) >= 0 || o === nameKey(S.me.first_name + ' ' + S.me.last_name)); };
    // A note still waiting on the phone for a signal is not in the database yet, so it is not counted.
    var pubWaiting = function () { var q = {}; outboxRows().forEach(function (x) { q[x.src_key] = 1; }); return (S.coach.notes || []).filter(function (n) { return String(n.game_id) === String(g.game_id) && (n.cleanup_status || 'pending') === 'pending' && String(n.public_notes || '').trim() && mineNote(n) && !(n.src_key && q[n.src_key]); }); };
    var pubPaint = function (msg, kind) {
      var el = $('pubBar'); if (!el || !body.contains(el)) return;
      if (!canRel) { el.innerHTML = ''; return; }
      var n = pubWaiting().length, q = outboxRows().filter(function (x) { return String(x.game_id) === String(g.game_id); }).length;
      if (!n && !pubDone && !msg) { el.innerHTML = ''; return; }
      el.innerHTML = '<div class="pad" style="padding-top:16px"><div class="card" style="gap:8px;border-color:var(--gold)">' +
        (n ? '<b>' + esc(t(n === 1 ? 'pubWaitOne' : 'pubWaitN').replace('{n}', n)) + '</b><div class="hint">' + esc(t('pubHint')) + '</div>' +
          (q ? '<div class="hint">' + esc(t('pubQueued').replace('{n}', q)) + '</div>' : '') +
          '<button class="btn primary" type="button" id="pubBtn" style="width:100%">' + esc(t('pubBtn')) + '</button>' : '') +
        (!n && pubDone ? '<b>' + esc(t(pubDone === 1 ? 'pubDoneOne' : 'pubDoneN').replace('{n}', pubDone)) + '</b><div class="hint">' + esc(t('pubDoneHint')) + '</div>' : '') +
        (msg ? '<div class="msg ' + (kind || 'bad') + '">' + esc(msg) + '</div>' : '') + '</div></div>';
      var pb = $('pubBtn'); if (!pb) return;
      // Publishing cannot be taken back, so it takes two presses.
      pb.onclick = async function () {
        if (saving || publishing) return;
        if (pb.getAttribute('data-sure') !== '1') { pb.setAttribute('data-sure', '1'); pb.textContent = t(n === 1 ? 'pubSureOne' : 'pubSureN').replace('{n}', n); return; }
        pb.disabled = true; pb.textContent = t('pubBusy');
        // What is published is what was waiting when the button was pressed: a save cannot start meanwhile.
        publishing = true; var mine0 = pubWaiting();
        var r = null; try { r = await sb.rpc('coach_publish_game', { p_game_id: g.game_id }); } catch (e) { r = { error: e }; }
        publishing = false;
        if (!alive()) return;
        if (r.error) return pubPaint(String(r.error.code || '') === 'PGRST202' ? t('pubOff') : (netFail(r.error) ? t('pubOffline') : t('pubFail') + ' (' + String(r.error.message || '').slice(0, 160) + ')'), 'bad');
        var k = Number(r.data && r.data.released) || 0;
        if (k) mine0.forEach(function (x) { x.cleanup_status = 'approved'; x.final_note = x.public_notes; });
        pubDone += k; pubPaint(k ? '' : t('pubNone'), 'nudge');
        if (k) priorRefresh(g);
      };
    };
    var momLine = function (x, withWho) { return (x.min ? '<span class="pill">' + esc(t('noteMinuteTag').replace('{m}', x.min)) + '</span> ' : '') + (withWho ? '<b>' + esc(t('momWho.' + x.who)) + '</b> ' : '') + esc(x.text); };
    var boxSay = function (k, text, kind) { var m = boxEl(k) && boxEl(k).querySelector('[data-boxmsg]'); if (m) { m.hidden = false; m.className = 'msg ' + kind; m.textContent = text; } };
    var momPaint = function () {
      var list = $('momList'); if (!list || !body.contains(list)) return;
      var D0 = lsGet(dkey) || {}, rows = momSort(momRows(gid).filter(function (x) { return !x.del; }));
      list.innerHTML = rows.length ? rows.map(function (x) { return '<div class="mom-row"><div class="mom-t">' + momLine(x, true) + '</div><button type="button" class="mom-x" data-mom-del="' + esc(x.k) + '" aria-label="' + esc(t('momDelete')) + '">\u00d7</button></div>'; }).join('') : '<div class="hint">' + esc(t('momNone')) + '</div>';
      var st = $('momState'), waiting = rows.some(function (x) { return !x.up; });
      if (st) { st.hidden = !(MOM_DB === false || waiting) || !rows.length; st.textContent = MOM_DB === false ? t('momLocal') : t('momWaiting'); }
      body.querySelectorAll('#momWho [data-who]').forEach(function (b) { var on = b.getAttribute('data-who') === momWho; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      keys.forEach(function (k) {
        var host = body.querySelector('[data-momfor="' + k + '"]'); if (!host) return;
        var mine = rows.filter(function (x) { return x.who === k; }), att = (D0[k] && D0[k].att) || [], dead = saving || finished;
        host.innerHTML = !mine.length ? '' : '<div class="moms"><b>' + esc(t('momYours')) + '</b>' + mine.map(function (x) {
          return '<label class="mom-row">' + (OBS_MOM ? '<input type="checkbox" data-att="' + esc(x.k) + '"' + (att.indexOf(x.k) >= 0 ? ' checked' : '') + (dead ? ' disabled' : '') + '>' : '') + '<span class="mom-t">' + momLine(x, false) + '</span></label>';
        }).join('') + (OBS_MOM ? '<div class="hint">' + esc(t('momAttachHint')) + '</div>' : '') +
          (canRel ? '<button type="button" class="btn outline small" data-draft="' + k + '"' + (dead ? ' disabled' : '') + '>' + esc(t('momDraft')) + '</button>' : '') + '</div>';
      });
      body.querySelectorAll('[data-att]').forEach(function (c) { c.onchange = keep; });
      // Deleting a moment takes two presses.
      list.querySelectorAll('[data-mom-del]').forEach(function (b) { b.onclick = function () {
        if (b.getAttribute('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = t('momDeleteSure'); return; }
        keep();
        // A marker stays until the store has dropped it, so a send still on its way cannot bring it back.
        var key = b.getAttribute('data-mom-del'), a = momRows(gid).filter(function (y) { return !(y.k === key && (y.no || MOM_DB === false)); });
        a.forEach(function (y) { if (y.k === key) y.del = true; });
        momSave(gid, a); momPaint(); keep();
        momSync(g).then(function () { if (alive()) momPaint(); });
      }; });
      // A first draft of the paragraph from the moments about this official.
      body.querySelectorAll('[data-draft]').forEach(function (b) { b.onclick = async function () {
        var k = b.getAttribute('data-draft'), bx = boxEl(k), ta = bx && bx.querySelector('[data-f="text"]'); if (!ta || saving || finished || viewing) return;
        var mine = momSort(momRows(gid).filter(function (x) { return !x.del && x.who === k; })); if (!mine.length) return;
        if (ta.value.trim() && b.getAttribute('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = t('momDraftSure'); return; }
        b.disabled = true; b.textContent = t('momDraftBusy');
        var before = ta.value;
        var rp = null; try { rp = await sb.functions.invoke('note-draft', { body: { role: k, moments: mine.map(function (x) { return { min: x.min || null, text: x.text }; }), lang: S.lang } }); } catch (e) { rp = null; }
        if (!alive()) return;   // the coach left this game while the draft was written
        var d = rp && rp.data, stc = rp && rp.error && rp.error.context && rp.error.context.status;
        if (body.contains(b)) { b.disabled = saving || finished; b.removeAttribute('data-sure'); b.textContent = t('momDraft'); }
        if (!rp || rp.error || !d || d.status !== 'ok' || !String(d.text || '').trim()) {
          // The function's own reason goes under the message, so a failure can be told apart from the screen.
          var why = d && d.message ? String(d.message) : '';
          if (!why && rp && rp.error) { try { var eb = await rp.error.context.json(); why = String((eb && (eb.message || eb.msg || eb.error)) || ''); } catch (e3) { why = String(rp.error.message || ''); } }
          if (!alive()) return;
          return boxSay(k, t(stc === 404 ? 'momDraftOff' : (navigator.onLine ? 'momDraftFail' : 'momDraftOffline')) + (why && stc !== 404 && navigator.onLine ? ' (' + (stc ? stc + ': ' : '') + why.slice(0, 200) + ')' : ''), 'bad');
        }
        if (saving || finished) return;
        // Words typed while the draft was being written are kept: the draft goes under them.
        var typed = ta.value !== before && ta.value.trim();
        ta.value = (typed ? ta.value.replace(/\s+$/, '') + '\n\n' : '') + String(d.text).trim(); keep(); boxSay(k, t('momDraftDone'), 'nudge');
      }; });
    };
    if ($('momBox')) {
      body.querySelectorAll('#momWho [data-who]').forEach(function (b) { b.onclick = function () { momWho = b.getAttribute('data-who'); lsSet('hub-mom-who', momWho); momPaint(); $('momText').focus(); }; });
      var momAdd = function () {
        var tx = $('momText'), mn = $('momMin'), msg = $('momMsg'); if (!tx || !alive()) return;
        var text = tx.value.replace(/\s+/g, ' ').trim().slice(0, 600); if (!text) { tx.focus(); return; }
        var raw = String(mn.value || '').trim(), m = raw ? (/^\d{1,3}$/.test(raw) ? parseInt(raw, 10) : 0) : null;
        if (raw && !(m >= 1 && m <= 150)) { msg.hidden = false; msg.className = 'msg bad'; msg.textContent = t('noteMinuteBad'); mn.focus(); return; }
        keep();
        var a = momRows(gid), now = new Date();
        a.push({ k: now.getTime().toString(36) + Math.random().toString(36).slice(2, 8) + '|' + S.me.person_id + '|' + gid, who: momWho, min: m, text: text, at: now.toISOString(), date: g.date, up: false });
        if (!momSave(gid, a)) { msg.hidden = false; msg.className = 'msg bad'; msg.textContent = t('momFull'); return; }
        msg.hidden = true; tx.value = ''; mn.value = ''; momPaint(); tx.focus();
        momSync(g).then(function () { if (alive()) momPaint(); });
      };
      $('momAdd').onclick = momAdd;
      $('momText').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); momAdd(); } };
      momPaint();
      momSync(g).then(function () { if (alive()) momPaint(); });
    }
    pubPaint();
    body.querySelectorAll('[data-topic]').forEach(function (b) { b.onclick = function () { var was = b.classList.contains('on'); b.parentNode.querySelectorAll('[data-topic]').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); if (!was) { b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); } keep(); }; });
    body.querySelectorAll('[data-mic]').forEach(function (b) { b.onclick = function () {
      var bx = b.closest('[data-box]'), h = bx.querySelector('[data-michint]'), go = function () { if (!alive()) return; h.hidden = false; Mic.toggle(bx.querySelector('[data-f="text"]'), b, h); };
      // Talk in another box while one is listening: stop that one, then start here.
      var live = body.querySelector('[data-mic][aria-pressed="true"]');
      if (live && live !== b) { Mic.stop(); setTimeout(go, 400); } else go();
    }; });
    // Speech fills a box without an input event, so the drafts are also kept on a slow tick.
    var tick = setInterval(function () { if (!alive() || finished) { clearInterval(tick); return; } keep(); }, 4000);
    outboxPaint();
    label(read());
    if (focusKey && boxEl(focusKey)) { var ft = boxEl(focusKey).querySelector('textarea'); boxEl(focusKey).scrollIntoView({ block: 'center' }); if (ft) ft.focus(); }

    // One photo of handwritten notes for the game: the reader splits it by
    // the role the coach wrote, and each part lands in that official's box.
    // A part with no role goes to the crew box for the coach to move.
    var pf = $('photoFile'), pb = $('photoBtn');
    pb.disabled = viewing;
    pb.onclick = function () { if (saving || finished || viewing) return; pf.value = ''; pf.click(); };
    pf.onchange = async function () {
      var f = pf.files && pf.files[0]; if (!f || saving || finished) return;
      pb.disabled = true; pb.textContent = t('photoBusy'); $('photoMsg').hidden = true;
      var done = function (k, kind, n, u) { if (!alive()) return; pb.disabled = finished; pb.textContent = t('photoBtn'); say('photoMsg', t(k).replace('{n}', n || 0) + (u ? ' ' + t('photoUnclear').replace('{n}', u) : ''), kind); };
      var b64 = ''; try { b64 = await shrinkPhoto(f); } catch (e) { return done('photoBad', 'bad'); }
      var rp = null; try { rp = await sb.functions.invoke('note-photo', { body: { image: b64, media_type: 'image/jpeg', crew: { cr: g.cr || '', ar1: g.ar1 || '', ar2: g.ar2 || '', fourth: g.fourth || '' }, lang: S.lang } }); } catch (e) { rp = null; }
      if (!alive()) return;   // the coach left this game while the photo was read
      var d = rp && rp.data;
      if (!rp || rp.error || !d) { var st = rp && rp.error && rp.error.context && rp.error.context.status; return done(st === 404 ? 'photoOff' : (navigator.onLine ? 'photoFail' : 'photoOffline'), 'bad'); }
      if (d.status === 'nothing') return done('photoNothing', 'bad');
      if (d.status !== 'ok' || !Array.isArray(d.parts) || !d.parts.length) return done('photoFail', 'bad');
      if (saving || finished) return done('photoFail', 'bad');
      var n = 0;
      d.parts.forEach(function (x) {
        if (!x) return;
        var txt = String(x.text || '').trim(); if (!txt) return;
        var k = crew.indexOf(x.for) >= 0 ? x.for : (crew.length > 1 ? 'crew' : crew[0]);
        var ta = boxEl(k) && boxEl(k).querySelector('[data-f="text"]'); if (!ta) return;
        ta.value = (ta.value.trim() ? ta.value.replace(/\s+$/, '') + '\n' : '') + txt; n++;
      });
      keep(); done(n ? 'photoSorted' : 'photoNothing', n ? 'nudge' : 'bad', n, Number(d.unclear) || 0);
    };

    $('saveAll').onclick = async function () {
      if (saving || finished || viewing || publishing || ONE_SAVING[dkey]) return;
      // The same game open twice (left and reopened mid-save): go by what the phone holds now.
      meta = metaRead();
      var sv = $('saveAll'), D = read();
      body.querySelectorAll('[data-boxmsg]').forEach(function (m) { m.hidden = true; }); $('saveAllMsg').hidden = true;
      var boxMsg = function (k, text, kind) { var m = boxEl(k) && boxEl(k).querySelector('[data-boxmsg]'); if (m) { m.hidden = false; m.className = 'msg ' + kind; m.textContent = text; } };
      var crewText = D.crew ? D.crew.text.trim() : '', own = crew.filter(function (k) { return D[k] && D[k].text.trim(); });
      if (!own.length && !crewText) { var first = boxEl(keys[0]); if (first) first.querySelector('textarea').focus(); return; }
      // The short-note nudge, once: a very short note gets one gentle ask.
      if (!nudged) {
        var shorts = (crewText && crewText.length < 40 ? ['crew'] : []).concat(own.filter(function (k) { return D[k].text.trim().length < 40; }));
        if (shorts.length) { nudged = true; shorts.forEach(function (k) { boxMsg(k, t('noteNudge'), 'nudge'); }); label(D); boxEl(shorts[0]).scrollIntoView({ block: 'center' }); return; }
      }
      saving = true; ONE_SAVING[dkey] = true; Mic.stop();
      sv.disabled = true; sv.textContent = t('savingNote');
      var lock = function (on) { body.querySelectorAll('[data-box] textarea, [data-box] input, [data-box] button, #photoBtn').forEach(function (x) { x.disabled = on; }); };
      lock(true);
      if (!meta.stamp) meta.stamp = Date.now();
      store(D);
      var who = S.me.first_name + ' ' + S.me.last_name;
      var kd = g.kickoff ? new Date(g.kickoff) : null, kt = kd ? ('0' + kd.getHours()).slice(-2) + ':' + ('0' + kd.getMinutes()).slice(-2) + ':00' : null;
      var ORDER = ['cr', 'ar1', 'ar2', 'fourth'];
      // The key of a row depends only on the stamp, the box and the
      // official, so pressing Save again builds the same keys.
      var mk = function (k, text, d, isCrew) {
        var iso = new Date(meta.stamp + (Number(meta.seq[isCrew ? 'crew' : k]) || 0) * 100 + ORDER.indexOf(k) + (isCrew ? 0 : 10)).toISOString(), row = {
          org_id: S.me.org_id, src_key: iso + '|' + g[k] + '|' + g.game_id, created_at: iso, ref_name: g[k],
          observer: who, observer_roles: signed, rater_role: signed,
          game_id: g.game_id, date: g.date, field: g.field || '', age_group: g.age_group || '', kickoff_time: kt,
          official_role: String(k).toUpperCase(), position: String(k).toUpperCase(),
          public_notes: text, area: null, cleanup_status: 'pending' };
        // The moments the coach ticked in this box go with the note (261).
        var at = OBS_MOM && d && d.att ? d.att : [], ms = at.length ? momSort(momRows(gid).filter(function (x) { return !x.del && at.indexOf(x.k) >= 0; })).slice(0, 20).map(function (x) { return { m: x.min || null, t: x.text }; }) : [];
        if (ms.length) row.moments = ms;
        if (d && OBS_TOPIC && d.topic) row.topic = d.topic;
        return row;
      };
      var jobs = (crewText ? [{ box: 'crew', rows: crew.map(function (k) { return mk(k, t('wholeCrewPrefix') + crewText, { att: D.crew.att }, true); }) }] : [])
        .concat(own.map(function (k) { return { box: k, rows: [mk(k, D[k].text.trim(), D[k], false)] }; }));
      var sentN = 0, queuedN = 0, failed = [], offline = (OFF.on && !OFF.err) || !navigator.onLine;
      for (var i = 0; i < jobs.length; i++) {
        var j = jobs[i], ok = true;
        for (var q = 0; q < j.rows.length; q++) {
          var row = j.rows[q];
          if (meta.sent[row.src_key]) continue;   // went on an earlier press
          var r = null;
          if (offline) r = { error: null, off: true };
          else { try { r = await sb.from('observations').insert(row); } catch (e) { r = { error: e }; } }
          var state = '';
          if (!r.off && (!r.error || String(r.error.code || '') === '23505')) state = 'sent';
          else if (r.off || netFail(r.error)) { offline = true; if (outboxAdd(row)) state = 'queued'; }
          if (!state) { ok = false; break; }
          if (state === 'sent') sentN++; else queuedN++;
          meta.sent[row.src_key] = state; store(D);   // remembered at once, so a closed app cannot send it again
          S.coach.notes.unshift({ date: g.date, ref_name: row.ref_name, observer: who, rater_role: signed, public_notes: row.public_notes, cleanup_status: 'pending', area: null, field: g.field, game_id: g.game_id, src_key: row.src_key, match_minute: row.match_minute || null, topic: row.topic || null, moments: row.moments || null, created_at: row.created_at });
        }
        // A finished box moves on to its next key and forgets the keys it used.
        if (ok) { meta.seq[j.box] = (Number(meta.seq[j.box]) || 0) + 1; j.rows.forEach(function (row) { delete meta.sent[row.src_key]; }); delete D[j.box]; store(D); } else failed.push(j.box);
      }
      saving = false; delete ONE_SAVING[dkey];
      if (!alive()) return;   // the coach left; the draft and the outbox hold what is left
      if (failed.length) {
        lock(false);
        // What went through is cleared; what failed stays in its box with its words.
        keys.forEach(function (k) { if (failed.indexOf(k) >= 0 || D[k]) return; var b = boxEl(k); if (!b) return; var ta = b.querySelector('[data-f="text"]'); if (ta) ta.value = ''; b.querySelectorAll('[data-topic]').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); });
        failed.forEach(function (k) { boxMsg(k, t('noteFailed'), 'bad'); });
        momPaint(); pubPaint(); nudged = true; label(read());
        say('saveAllMsg', t('saveSome').replace('{a}', sentN + queuedN).replace('{b}', failed.length), 'bad');
        outboxPaint();
        return;
      }
      finished = true; store({}); pubPaint();
      $('saveAllWrap').innerHTML = '<div class="btn done"><span class="disp">' + esc(t(queuedN ? (queuedN === 1 ? 'savedQueuedOne' : 'savedQueued') : sentN === 1 ? 'savedOne' : 'savedN').replace('{n}', queuedN || sentN)) + '</span><small>' + esc(clock(new Date().toISOString())) + '</small></div><div class="hint" style="margin-top:8px">' + esc(t(queuedN ? 'savedQueuedHint' : canRel ? 'noteSavedPubHint' : 'noteSavedHint')) + '</div><a class="btn outline" href="#coach" style="margin-top:10px">' + esc(t('backToGames')) + '</a>';
      outboxPaint();
      if (queuedN) flushOutbox();
    };
  }
  function priorNotesHtml(name) {
    var arr = ((S.coach.seen || {})[key(name)] || []).slice(0, 3);
    if (!arr.length) return '<div class="note"><div class="text hint" style="color:var(--badtext)">' + esc(t('notSeenLong')) + '</div></div>';
    return '<div class="note"><div class="who">' + esc(t('alreadySaid').replace('{n}', ((S.coach.seen || {})[key(name)] || []).length)) + '</div>' + arr.map(function (o) {
      return '<div class="text" style="font-size:15px"><span class="hint">' + esc(dayLong(o.date)) + ', ' + esc(o.observer || '') + (o.rater_role ? ', ' + esc(o.rater_role) : '') + ':</span> ' + minTag(o.match_minute, o.topic) + esc(o.final_note || o.cleaned_note || '') + '</div>';
    }).join('') + '</div>';
  }
  // ── The coach's notebook (270, 2026.12.18-i). Every piece of feedback
  // this coach has given, by referee, with a search; the game notes they
  // kept; and one private line of notes per referee. A coach's notebook
  // is their own: the screen only ever asks for the signed-in coach's
  // notes, and game notes and private lines are closed to everyone else
  // by the database.
  var NB = { rows: null, at: 0, who: null, q: '', ref: null, moms: [], games: {}, notes: {}, notesOn: false, fb: {}, fbDone: {}, tok: 0, names: {}, shown: null };
  // A notebook belongs to one person: everything held is dropped the moment
  // the signed-in person changes, signs out, or View as begins or ends.
  function nbReset() {
    NB.tok++;
    NB.rows = null; NB.at = 0; NB.who = null; NB.q = ''; NB.ref = null; NB.moms = []; NB.games = {}; NB.notes = {}; NB.notesOn = false; NB.fb = {}; NB.fbDone = {}; NB.names = {}; NB.shown = null;
    var bx = $('nbBox'); if (bx) bx.innerHTML = '';
  }
  async function loadNotebook() {
    if (!S.me) return;
    var me = S.me.person_id, pv = !!S.me.previewing, tok = ++NB.tok;
    var live = function () { return tok === NB.tok && S.me && S.me.person_id === me && !!S.me.previewing === pv; };
    try { await obsMinProbe(); } catch (e0) {}
    var r = await fetchAll(function () { return sb.from('observations').select('id,date,ref_name,observer,public_notes,cleaned_note,final_note,cleanup_status,field,game_id,created_at' + OBS_MIN).or(obsMineOr()).order('date', { ascending: false }).order('id', { ascending: false }); });
    if (!live()) return;
    // A read that failed part way is not taken for the whole list.
    if (!r.error) { NB.rows = (r.data || []).filter(mineObs); NB.at = Date.now(); NB.fbDone = {}; NB.fb = {}; } else if (NB.rows == null) NB.rows = [];
    NB.who = me;
    if (pv) { NB.moms = []; NB.notes = {}; NB.notesOn = false; return; }      // game notes and private lines are never shown while viewing as someone
    try {
      var mq = function (cols) { return fetchAll(function () { return sb.from('coach_moments').select(cols).eq('person_id', me).order('game_date', { ascending: false }).order('id'); }); };
      var m = MOM_REF === false ? { error: { code: '42703' } } : await mq('game_id,who,minute,body,game_date,src_key,ref_name');
      if (m.error) { var noCol = /42703|PGRST204/.test(String(m.error.code || '')); m = await mq('game_id,who,minute,body,game_date,src_key'); if (!m.error && noCol && MOM_REF == null) MOM_REF = false; } else MOM_REF = true;
      if (!live()) return;
      if (!m.error) {
        var moms = m.data || [], games = {}, need = [];
        Object.keys(NB.games).forEach(function (k) { games[k] = NB.games[k]; });
        moms.forEach(function (x) { var k = String(x.game_id); if (!games[k] && need.indexOf(x.game_id) < 0) need.push(x.game_id); });
        for (var i = 0; i < need.length; i += 200) {
          var gq = await sb.from('games').select('game_id,date,home,away,cr,ar1,ar2,fourth').in('game_id', need.slice(i, i + 200));
          if (!live()) return;
          if (!gq.error) (gq.data || []).forEach(function (g) { games[String(g.game_id)] = g; });
        }
        NB.moms = moms; NB.games = games;
      }
    } catch (e) {}
    try {
      var pn = await sb.from('coach_ref_notes').select('ref_key,ref_name,body,updated_at').eq('person_id', me).limit(2000);
      if (!live()) return;
      if (!pn.error) { var notes = {}; (pn.data || []).forEach(function (x) { notes[x.ref_key] = x; }); NB.notes = notes; NB.notesOn = true; }
    } catch (e2) {}
  }
  function nbRefs() {
    var by = {};
    (NB.rows || []).forEach(function (n) { var k = key(n.ref_name); if (!k) return; var g = by[k] || (by[k] = { k: k, name: n.ref_name, n: 0, last: '', first: '' }); g.n++; if (!g.last || String(n.date || '') > g.last) g.last = String(n.date || ''); if (!g.first || String(n.date || '') < g.first) g.first = String(n.date || ''); });
    Object.keys(NB.notes || {}).forEach(function (k) { if (!by[k] && NB.notes[k].body) by[k] = { k: k, name: NB.notes[k].ref_name || k, n: 0, last: '', first: '' }; });
    (NB.moms || []).forEach(function (x) { if (x.who === 'crew') return; var nm = x.ref_name || (NB.games[String(x.game_id)] || {})[x.who]; var k = key(nm); if (k && !by[k]) by[k] = { k: k, name: nm, n: 0, last: '', first: '' }; });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.last.localeCompare(a.last) || a.name.localeCompare(b.name); });
  }
  function nbGot(n) { var st = n.cleanup_status || 'pending'; return st === 'approved' || st === 'edited' ? (n.final_note || n.cleaned_note || n.public_notes || '') : ''; }
  function nbCard(n, withName) {
    var st = n.cleanup_status || 'pending', label = t('status.' + st); if (label === 'status.' + st) label = t('status.pending');
    var got = nbGot(n), raw = n.public_notes || '';
    return '<div class="card" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap"><div>' + (withName ? '<a href="#" class="refname" data-nb-ref="' + esc(key(n.ref_name)) + '"><b>' + esc(n.ref_name || '') + '</b></a> ' : '') + '<span class="hint">' + esc(n.date ? dayYear(n.date) : '') + (n.field ? ', ' + esc(n.field) : '') + '</span></div><span class="pill">' + esc(label) + '</span></div>' +
      '<div style="white-space:pre-wrap">' + minTag(n.match_minute, n.topic) + esc(got || raw) + '</div>' +
      (got && raw && key(got) !== key(raw) ? fold('nbraw' + n.id, t('rawLabel'), '', '<div class="pad" style="padding-top:6px;padding-bottom:8px;white-space:pre-wrap">' + esc(raw) + '</div>', false) : '') +
      momsHtml(n.moments) + ((NB.fb || {})[String(n.id)] || []).map(cfbLine).join('') + '</div>';
  }
  // The game notes kept for one referee: theirs by position, and the crew's on a game they were on.
  function nbMomsFor(k) {
    var out = {};
    (NB.moms || []).forEach(function (x) {
      var g = NB.games[String(x.game_id)] || (x.ref_name ? {} : null); if (!g) return;      // a note that carries its name shows even when the game can no longer be read
      var on = ['cr', 'ar1', 'ar2', 'fourth'].some(function (p) { return key(g[p]) === k; });
      // The name written with the note decides; a note from before that (or for the whole crew) goes by the game as it stands.
      if (!(x.who === 'crew' ? on : (x.ref_name ? key(x.ref_name) === k : key(g[x.who]) === k))) return;
      var d = out[String(x.game_id)] || (out[String(x.game_id)] = { g: g, date: String(x.game_date || g.date || ''), rows: [] });
      d.rows.push(x);
    });
    return Object.keys(out).map(function (id) { return out[id]; }).sort(function (a, b) { return b.date.localeCompare(a.date); });
  }
  function nbResultsHtml() {
    var plain = function (v) { var x = key(v); try { x = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {} return x; };
    var q = plain(NB.q);
    if (q) {
      var hit = (NB.rows || []).filter(function (n) { return [n.ref_name, n.public_notes, n.cleaned_note, n.final_note].some(function (v) { return plain(v).indexOf(q) >= 0; }) || (Array.isArray(n.moments) && n.moments.some(function (m) { return plain(m && m.t).indexOf(q) >= 0; })); });
      var shown = hit.slice(0, 60);
      var pnHit = Object.keys(NB.notes || {}).filter(function (k) { var x = NB.notes[k] || {}; return plain(x.body).indexOf(q) >= 0 || plain(x.ref_name || k).indexOf(q) >= 0; });
      var momHit = (NB.moms || []).filter(function (x) { var g0 = NB.games[String(x.game_id)] || {}; return plain(x.body).indexOf(q) >= 0 || (x.who !== 'crew' && plain(x.ref_name || g0[x.who]).indexOf(q) >= 0); }).slice(0, 40);
      var refA = function (k, name) { return '<a href="#" class="refname" data-nb-ref="' + esc(k) + '"><b>' + esc(name) + '</b></a>'; };
      return (pnHit.length ? '<div class="disp h2">' + esc(t('nbNoteTitle')) + '</div>' + pnHit.map(function (k) { var x = NB.notes[k]; return '<div class="card" style="gap:4px">' + refA(k, x.ref_name || k) + '<div style="white-space:pre-wrap">' + esc(x.body || '') + '</div></div>'; }).join('') : '') +
        (momHit.length ? '<div class="disp h2">' + esc(t('nbMoms')) + '</div>' + momHit.map(function (x) {
          var g = NB.games[String(x.game_id)] || {}, nm = x.who === 'crew' ? '' : (x.ref_name || g[x.who] || '');
          return '<div class="card" style="gap:4px"><div>' + (nm ? refA(key(nm), nm) + ' ' : '<b>' + esc(t('momWho.' + x.who)) + '</b> ') + '<span class="hint">' + esc(x.game_date ? dayYear(String(x.game_date)) : '') + (g.home ? ', ' + esc(g.home + ' v ' + (g.away || '')) : '') + '</span></div><div class="mom-line">' + (x.minute > 0 ? '<span class="pill">' + esc(t('noteMinuteTag').replace('{m}', x.minute)) + '</span> ' : '') + esc(x.body || '') + '</div></div>'; }).join('') : '') +
        (pnHit.length || momHit.length ? '<div class="disp h2">' + esc(t('nbGiven')) + '</div>' : '') +
        '<div class="pad hint" style="padding-top:10px">' + esc(t(hit.length === 1 ? 'nbFoundOne' : 'nbFound').replace('{n}', hit.length)) + (hit.length > shown.length ? ' ' + esc(t('nbFoundMore').replace('{n}', shown.length)) : '') + '</div>' + shown.map(function (n) { return nbCard(n, true); }).join('');
    }
    var refs = nbRefs();
    if (!refs.length) return '<div class="card"><div class="hint">' + esc(t('noMyNotes')) + '</div></div>';
    return '<div class="pad hint" style="padding-top:10px">' + esc(t('nbCount').replace('{r}', refs.length).replace('{n}', (NB.rows || []).length)) + '</div><div class="list">' + refs.map(function (g) {
      return '<a class="item" href="#" data-nb-ref="' + esc(g.k) + '"><div><b>' + esc(g.name) + '</b><br><span class="hint">' + esc(g.n === 1 ? t('nbRefOne') : t('nbRefMany').replace('{n}', g.n)) + (g.last ? ', ' + esc(t('nbLast').replace('{d}', dayYear(g.last))) : '') + ((NB.notes[g.k] || {}).body ? ' · ' + esc(t('nbHasNote')) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
    }).join('') + '</div>';
  }
  function renderNotebook() {
    var box = $('nbBox'); if (!box) return;
    var list = $('myNotesList');
    if (!S.me || (NB.who != null && NB.who !== S.me.person_id)) { nbReset(); }
    if (NB.rows == null) { box.innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; NB.shown = null; if (list) list.hidden = !!NB.ref; return; }
    if (NB.ref) {
      var k = NB.ref.k, all = nbRefs().filter(function (x) { return x.k === k; })[0];
      var nm = (all && all.name) || NB.names[k] || NB.ref.name || k;
      var mine = (NB.rows || []).filter(function (n) { return key(n.ref_name) === k; }), moms = nbMomsFor(k), pn = (NB.notes || {})[k] || {};
      // Words being typed in the personal note survive any repaint of the same page.
      var ta0 = $('nbNote'), keep = NB.shown === k && ta0 ? { v: ta0.value, f: document.activeElement === ta0, a: ta0.selectionStart, b: ta0.selectionEnd } : null;
      if (list) list.hidden = true;
      box.innerHTML = '<div class="pad" style="padding-top:8px"><button class="btn outline small" id="nbBack">' + esc(t('nbAll')) + '</button></div>' +
        '<div class="pad" style="padding-top:12px"><div class="disp" style="font-size:32px">' + esc(nm) + '</div><div class="hint">' + esc(mine.length === 1 ? t('nbRefOne') : t('nbRefMany').replace('{n}', mine.length)) + (all && all.first && all.last ? ', ' + esc(t('nbSpan').replace('{a}', dayYear(all.first)).replace('{b}', dayYear(all.last))) : '') + '</div></div>' +
        (NB.notesOn && !S.me.previewing ? '<div class="card" style="gap:6px;border-color:var(--gold)"><label for="nbNote"><b>' + esc(t('nbNoteTitle')) + '</b></label><div class="hint">' + esc(t('nbNoteHint')) + '</div><textarea id="nbNote" maxlength="4000" style="min-height:80px">' + esc(pn.body || '') + '</textarea><div class="actions" style="padding:0"><button class="btn outline small" id="nbNoteSave">' + esc(t('save')) + '</button></div><div class="msg" id="nbNoteMsg" hidden></div></div>' : '') +
        (mine.length ? '<div class="disp h2">' + esc(t('nbGiven')) + '</div>' + mine.map(function (n) { return nbCard(n, false); }).join('') : '') +
        (moms.length ? '<div class="disp h2">' + esc(t('nbMoms')) + '</div><div class="pad hint" style="padding-top:4px">' + esc(t('nbMomsHint')) + '</div>' + moms.map(function (d) {
          return '<div class="card" style="gap:4px"><b>' + esc(d.date ? dayYear(d.date) : '') + '</b>' + (d.g.home ? '<span class="hint">' + esc(d.g.home + ' v ' + (d.g.away || '')) + '</span>' : '') + momSort(d.rows.map(function (x) { return { min: x.minute, at: x.src_key, text: x.body, who: x.who }; })).map(function (x) {
            return '<div class="mom-line">' + (x.min > 0 ? '<span class="pill">' + esc(t('noteMinuteTag').replace('{m}', x.min)) + '</span> ' : '') + (x.who === 'crew' ? '<span class="pill">' + esc(t('momWho.crew')) + '</span> ' : '') + esc(x.text || '') + '</div>'; }).join('') + '</div>';
        }).join('') : '');
      NB.shown = k;
      var ta1 = $('nbNote');
      if (keep && ta1) { ta1.value = keep.v; if (keep.f) { ta1.focus(); try { ta1.setSelectionRange(keep.a, keep.b); } catch (e) {} } }
      $('nbBack').onclick = function () { location.hash = '#coach/notes'; };
      var sv = $('nbNoteSave'); if (sv) sv.onclick = async function () {
        var body = $('nbNote').value.trim(), me = S.me.person_id; sv.disabled = true;
        var r = null;
        try { r = body ? await sb.from('coach_ref_notes').upsert({ org_id: S.me.org_id, person_id: me, ref_key: k, ref_name: nm, body: body, updated_at: new Date().toISOString() }, { onConflict: 'person_id,ref_key' }) : await sb.from('coach_ref_notes').delete().eq('person_id', me).eq('ref_key', k); } catch (e) { r = { error: e }; }
        if (!S.me || S.me.person_id !== me || NB.who !== me) return;
        if (!r.error) { if (body) NB.notes[k] = { ref_key: k, ref_name: nm, body: body }; else delete NB.notes[k]; }
        if ($('nbNoteSave')) $('nbNoteSave').disabled = false;
        if (!$('nbNoteMsg') || !NB.ref || NB.ref.k !== k) return;
        if (r.error) say('nbNoteMsg', t('nbNoteFail') + ' (' + String(r.error.message || '').slice(0, 120) + ')', 'bad'); else say('nbNoteMsg', t('nbNoteSaved'), 'ok');
      };
      // What a director said about these notes, asked for once per referee per load of the notebook.
      if (!NB.fbDone[k] && mine.length && !S.me.previewing) {
        NB.fbDone[k] = true;
        var ids = mine.map(function (n) { return n.id; }).filter(Boolean).slice(0, 400), tok = NB.tok;
        sb.from('coach_feedback').select('obs_id,by_name,by_title,body,updated_at,seen_at').in('obs_id', ids).order('updated_at', { ascending: false }).then(function (q) {
          if (q.error || tok !== NB.tok) return;
          ids.forEach(function (id) { delete NB.fb[String(id)]; });
          (q.data || []).forEach(function (x) { (NB.fb[String(x.obs_id)] = NB.fb[String(x.obs_id)] || []).push(x); });
          if ((q.data || []).length && NB.ref && NB.ref.k === k && $('nbBox') && $('s-mynotes').classList.contains('on')) renderNotebook();
        }, function () {});
      }
      return;
    }
    NB.shown = null;
    var none = !(NB.rows || []).length && !Object.keys(NB.notes || {}).length;
    if (list) list.hidden = !!key(NB.q) || none;
    if (!$('nbQ')) {
      box.innerHTML = '<div class="pad" style="padding-top:4px"><label class="sr" for="nbQ">' + esc(t('nbSearch')) + '</label><input id="nbQ" type="search" autocomplete="off" placeholder="' + esc(t('nbSearch')) + '" value="' + esc(NB.q) + '" style="font:inherit;width:100%;padding:12px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div><div id="nbOut"></div>' +
        '<div class="disp h2" id="nbLatest">' + esc(t('nbLatest')) + '</div>';
      $('nbQ').oninput = function () { NB.q = $('nbQ').value; renderNotebook(); };
    }
    $('nbLatest').hidden = !!key(NB.q) || none;
    $('nbOut').innerHTML = nbResultsHtml();
    $('nbOut').querySelectorAll('[data-nb-ref]').forEach(nbRefClick);
  }
  // One referee's page has its own address, so the phone's back button returns to the list.
  function nbRefClick(a) { a.onclick = function (e) { e.preventDefault(); location.hash = '#coach/notes/' + encodeURIComponent(a.getAttribute('data-nb-ref')); }; }
  function nbRoute(h) {
    var k = h.length > 12 ? key(decodeURIComponent(h.slice(12))) : '';
    if (!S.me || NB.who == null || NB.who !== S.me.person_id) { var hint = NB.names; nbReset(); NB.names = hint || {}; }
    NB.ref = k ? { k: k, name: NB.names[k] || k } : null;
    var bx = $('nbBox'); if (bx) bx.innerHTML = '';
    renderNotebook(); window.scrollTo(0, 0);
    if (!NB.rows || Date.now() - NB.at > 60000) loadNotebook().then(function () { if ($('s-mynotes') && $('s-mynotes').classList.contains('on')) renderNotebook(); });
  }
  // On the coach's game screen: how often this coach has written about each official, opening their page.
  async function nbGameLines(g) {
    var names = ['cr', 'ar1', 'ar2', 'fourth'].map(function (k) { return g[k]; }).filter(Boolean);
    if (!names.length || !navigator.onLine) return;
    try {
      var r = await sb.from('observations').select('ref_name,date,observer').or(obsMineOr()).in('ref_name', names).order('date', { ascending: false }).limit(600);
      if (r.error || !S.coach.game || String(S.coach.game.game_id) !== String(g.game_id)) return;
      var by = {}; (r.data || []).filter(mineObs).forEach(function (o) { var k = key(o.ref_name), x = by[k] || (by[k] = { n: 0, last: o.date }); x.n++; });
      var body = $('coachGameBody'); if (!body) return;
      body.querySelectorAll('[data-nb]').forEach(function (el) {
        var name = el.getAttribute('data-nb'), x = by[key(name)];
        el.innerHTML = x ? '<a class="linkbtn" href="#coach/notes/' + esc(encodeURIComponent(key(name))) + '" style="display:inline-block;margin-top:6px">' + esc((x.n === 1 ? t('nbGameOne') : t('nbGameMany').replace('{n}', x.n)).replace('{d}', x.last ? dayShort(x.last) : '')) + '</a>' : '';
        NB.names[key(name)] = name;
      });
    } catch (e) {}
  }
  function renderMyNotes() {
    $('coachSides').innerHTML = NB.ref ? '' : sidesHtml('coach'); wireSides($('coachSides'));
    var cut = shiftDate(todayStr(), -14);
    var myCard = function (n) {
      var st = n.cleanup_status || 'pending', ok = st === 'approved' || st === 'edited';
      var label = t('status.' + st); if (label === 'status.' + st) label = t('status.pending');
      var readAt = (S.coach.reads || {})[String(n.id)];
      if (ok && readAt) label = t('readBy') + ' ' + dayLong(readAt.slice(0, 10));
      return '<div class="card" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div><b>' + refLink(n.ref_name || '') + '</b> <span class="hint">' + esc(dayLong(n.date)) + (n.field ? ', ' + esc(n.field) : '') + (n.area ? ', ' + esc(t('areas.' + n.area)) : '') + '</span></div><span class="pill' + (ok ? ' ok' : '') + '">' + esc(label) + '</span></div>' +
        '<div class="side three"><div class="col"><b>' + esc(t('rawLabel')) + '</b>' + minTag(n.match_minute, n.topic) + esc(n.public_notes || '') + '</div><div class="col"><b>' + esc(t('aiLabel')) + '</b>' + (n.cleaned_note ? esc(n.cleaned_note) : '<span class="hint">' + esc(t('notCleaned')) + '</span>') + '</div><div class="col"><b>' + esc(t('releasedLabel')) + '</b>' + (ok ? minTag(n.match_minute, n.topic) + esc(n.final_note || n.cleaned_note || '') : '<span class="hint">' + esc(t('notReleased')) + '</span>') + '</div></div>' + momsHtml(n.moments) + (n.coach_tip ? '<div class="hint" style="margin-top:6px"><b>' + esc(t('tipLabel')) + '</b> ' + esc(n.coach_tip) + '</div>' : '') +
        (n.fb || []).map(cfbLine).join('') +
        (n.coach_issue ? '<div class="hint" style="border:1px solid var(--gold);border-radius:8px;padding:8px">' + esc(t('flagNoteSet').replace('{w}', n.coach_issue)) + '</div>' : (n.id ? '<div><button class="linkbtn" data-flagnote="' + n.id + '">' + esc(t('flagNoteBtn')) + '</button></div>' : '')) + '</div>';
    };
    // Notes with feedback from a director come first, newest feedback on top.
    var fbAt = function (n) { return (n.fb && n.fb[0] && String(n.fb[0].updated_at || '')) || ''; };
    var all = S.coach.notes.slice().sort(function (a, b) { return fbAt(b).localeCompare(fbAt(a)); });
    var recent = all.filter(function (n) { return fbAt(n) || !n.date || n.date >= cut; }), older = all.filter(function (n) { return !fbAt(n) && n.date && n.date < cut; });
    // Shown to the coach is seen by the coach: recorded once, never while viewing as someone else.
    var unseen = S.coach.notes.filter(function (n) { return (n.fb || []).some(function (x) { return !x.seen_at; }); }).map(function (n) { return n.id; });
    if (unseen.length && !S.me.previewing && !S.coach.fbSeenBusy && $('s-mynotes') && $('s-mynotes').classList.contains('on')) {
      // Marked here only once the database has it, so a failed call is tried again next time.
      S.coach.fbSeenBusy = true;
      sb.rpc('coach_feedback_seen', { p_obs: unseen }).then(function (r) {
        S.coach.fbSeenBusy = false;
        if (r && !r.error) S.coach.notes.forEach(function (n) { if (unseen.indexOf(n.id) >= 0) (n.fb || []).forEach(function (x) { if (!x.seen_at) x.seen_at = new Date().toISOString(); }); });
      }, function () { S.coach.fbSeenBusy = false; });
    }
    $('myNotesList').innerHTML = S.coach.notes.length ? recent.map(myCard).join('') + (older.length ? fold('mynotes-older', t('olderNotes'), older.length, older.map(myCard).join(''), !recent.length) : '') : '<div class="card"><div class="hint">' + esc(t('noMyNotes')) + '</div></div>';
    $('myNotesList').querySelectorAll('[data-flagnote]').forEach(function (b) {
      b.onclick = async function () {
        var why = window.prompt(t('flagNoteWhy'), '');
        if (why === null || !String(why).trim()) return;
        b.disabled = true;
        var r = await sb.rpc('flag_own_note', { p_id: parseInt(b.getAttribute('data-flagnote'), 10), p_why: String(why).trim().slice(0, 200) });
        if (r.error) { b.disabled = false; b.textContent = t('flagNoteFail'); return; }
        S.coach.notes.forEach(function (n2) { if (String(n2.id) === b.getAttribute('data-flagnote')) n2.coach_issue = String(why).trim().slice(0, 200); });
        renderMyNotes();
      };
    });
  }

  // ── Review (Scheduling): clean, read both, approve ───────────────
  var REV = { filter: 'cleaned', notes: [], busy: false, editing: null };
  async function token() { var r = await sb.auth.getSession(); return r.data && r.data.session ? r.data.session.access_token : ''; }
  async function post(body) {
    body.token = await token();
    var res = await fetch(C.backend, { method: 'POST', body: JSON.stringify(body) });
    var j = await res.json();
    if (!j || j.status !== 'ok') throw new Error(j && j.message || 'error');
    return j;
  }
  async function loadReview_() {
    // Database-first (dual-write retirement, slice two). The rows keep
    // the GCC-era field names so the renderer below stays untouched;
    // rowNum now carries the observation id.
    var from = new Date(Date.now() - 45 * 86400000).toISOString().slice(0, 10);
    var rr = await fetchAll(function () { return sb.from('observations').select('id,ref_name,observer,rater_role,official_role,date,field,public_notes,cleaned_note,final_note,cleanup_status,reviewed_by,flag_override_by,created_at' + OBS_MIN).gte('date', from).order('created_at', { ascending: false }); });
    if (rr.error) throw new Error(rr.error.message || String(rr.error));
    REV.notes = (rr.data || []).map(function (o) {
      return { rowNum: o.id, refName: o.ref_name || '', observer: o.observer || '', raterRole: o.rater_role || '',
        officialRole: o.official_role || '', date: o.date || '', field: o.field || '', minute: o.match_minute || null, topic: o.topic || null, moments: o.moments || null,
        notesPublic: o.public_notes || '', cleanedNote: o.cleaned_note || '', finalNote: o.final_note || '',
        cleanupStatus: o.cleanup_status || 'pending', reviewedBy: o.reviewed_by || '',
        flagged: /^\s*FLAG:/i.test(o.cleaned_note || '') && !o.flag_override_by };
    }).filter(function (n) { return n.notesPublic || n.cleanedNote; });
    // Dismissal reasons (137), fetched tolerantly so the screen is
    // whole before the migration runs.
    try {
      var rj = REV.notes.filter(function (n) { return String(n.cleanupStatus || '').toLowerCase() === 'rejected'; }).map(function (n) { return n.rowNum; });
      if (rj.length) {
        var dd = await sb.from('observations').select('id,dismissed_reason,dismissed_by,dismissed_at').in('id', rj);
        (dd.data || []).forEach(function (x) { REV.notes.forEach(function (n) { if (n.rowNum === x.id) { n.dismissReason = x.dismissed_reason || ''; n.dismissBy = x.dismissed_by || ''; n.dismissAt = x.dismissed_at || ''; } }); });
      }
    } catch (eD) {}
    // Coach-raised flags (141), tolerant before the migration runs.
    REV.issueCol = false;
    try {
      var allIds = REV.notes.map(function (n) { return n.rowNum; }).filter(Boolean);
      for (var ii = 0; ii < allIds.length; ii += 200) {
        var fq2 = await sb.from('observations').select('id,coach_issue,coach_issue_by,coach_issue_at').in('id', allIds.slice(ii, ii + 200)).not('coach_issue', 'is', null);
        if (fq2.error) break;
        REV.issueCol = true;
        (fq2.data || []).forEach(function (x) { REV.notes.forEach(function (n) { if (n.rowNum === x.id) { n.coachIssue = x.coach_issue || ''; n.coachIssueBy = x.coach_issue_by || ''; n.coachIssueAt = x.coach_issue_at || ''; } }); });
      }
    } catch (eF2) {}
    // Feedback to the coach about a note (265), tolerant before the migration runs.
    REV.fbOn = false; REV.fb = {};
    try {
      var fbIds = REV.notes.map(function (n) { return n.rowNum; }).filter(Boolean);
      for (var fi = 0; fi < fbIds.length; fi += 200) {
        var fb2 = await sb.from('coach_feedback').select('obs_id,by_person_id,by_name,by_title,body,updated_at,seen_at').in('obs_id', fbIds.slice(fi, fi + 200)).order('updated_at', { ascending: false });
        if (fb2.error) break;
        REV.fbOn = true;
        (fb2.data || []).forEach(function (x) { (REV.fb[x.obs_id] = REV.fb[x.obs_id] || []).push(x); });
      }
    } catch (eF3) {}
  }
  function revStatus(n) {
    var s = String(n.cleanupStatus || 'pending').toLowerCase();
    if (s === 'approved' || s === 'edited') return 'approved';
    if (s === 'rejected') return 'rejected';
    if (s === 'cleaned' && n.cleanedNote) return 'cleaned';
    return 'pending';
  }
  function renderReview() {
    var counts = { pending: 0, cleaned: 0, approved: 0, rejected: 0 };
    REV.notes.forEach(function (n) { counts[revStatus(n)]++; });
    var lbl = function (k, n) { return t('filter' + k.charAt(0).toUpperCase() + k.slice(1)) + ' ' + n; };
    var coaches = {}; REV.notes.forEach(function (n) { if (n.observer) coaches[n.observer] = (coaches[n.observer] || 0) + 1; });
    var coachList = Object.keys(coaches).sort();
    var listAll = REV.notes.filter(function (n) { return revStatus(n) === REV.filter && (!REV.coach || n.observer === REV.coach); });
    // A coach's own flag outranks everything else on any chip.
    listAll.sort(function (a, b) { return (b.coachIssue ? 1 : 0) - (a.coachIssue ? 1 : 0); });
    var pageN = REV.page || 20, list = listAll.slice(0, pageN);
    $('reviewTools').innerHTML = '<div class="filters">' + ['pending', 'cleaned', 'approved', 'rejected'].map(function (k) {
      return '<button class="chip-btn' + (REV.filter === k ? ' on' : '') + '" data-filter="' + k + '">' + esc(lbl(k, counts[k])) + '</button>';
    }).join('') + '</div>' +
      (REV.filter === 'pending' && counts.pending ? '<div class="pad" style="padding-top:10px"><button class="btn outline small" id="cleanAll">' + esc(t('cleanAll')) + '</button></div>' : '') +
      (REV.filter === 'cleaned' && counts.cleaned ? '<div class="pad" style="padding-top:10px"><button class="btn go small" id="approveAll">' + esc(t('approveAll')) + '</button></div>' : '') +
      (REV.filter === 'approved' && counts.approved ? '<div class="pad" style="padding-top:10px"><button class="btn outline small" id="emailAll">' + esc(t('emailApproved')) + '</button><div class="hint" style="padding-top:6px">' + esc(t('emailApprovedHint')) + '</div><div class="hint" id="emailProg"></div></div>' : '') +
      (coachList.length > 1 ? '<div class="pad" style="padding-top:10px"><select id="revCoach" style="font:inherit;width:100%;padding:10px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('allCoaches')) + '</option>' + coachList.map(function (c) { return '<option value="' + esc(c) + '"' + (REV.coach === c ? ' selected' : '') + '>' + esc(c) + ' (' + coaches[c] + ')</option>'; }).join('') + '</select></div>' : '') +
      '<div class="msg bad" id="revMsg" hidden style="margin:10px 20px 0"></div>';
    $('reviewTools').querySelectorAll('[data-filter]').forEach(function (b) { b.onclick = function () { REV.filter = b.getAttribute('data-filter'); REV.page = 20; renderReview(); }; });
    var rc = $('revCoach'); if (rc) rc.onchange = function () { REV.coach = rc.value; REV.page = 20; renderReview(); };
    var ca = $('cleanAll'); if (ca) ca.onclick = function () { runOn(listAll.filter(function (n) { return !n.flagged; }), 'clean'); };
    var aa = $('approveAll'); if (aa) aa.onclick = function () { runOn(listAll.filter(function (n) { return !n.flagged; }), 'approve'); };
    var ea = $('emailAll'); if (ea) ea.onclick = function () { emailApproved(listAll, ea); };
    $('reviewList').innerHTML = list.length ? list.map(function (n) {
      var st = revStatus(n);
      return '<div class="card' + (n.flagged ? ' flagged' : '') + '" style="gap:8px" id="rev-' + n.rowNum + '">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><div><b>' + refLink(n.refName) + '</b><br><span class="hint">' + esc(n.observer || '') + (n.raterRole ? ', ' + esc(n.raterRole) : '') + '. ' + esc(n.date ? dayLong(n.date) : '') + (n.field ? ', ' + esc(n.field) : '') + (n.officialRole ? ', ' + esc(n.officialRole) : '') + '</span></div>' +
        (st === 'approved' ? '<span class="pill ok">' + esc(t('approved')) + (n.reviewedBy ? ' ' + esc(t('approvedBy')) + ' ' + esc(n.reviewedBy) : '') + '</span>' : '') + '</div>' +
        (n.flagged ? '<div class="hint" style="color:var(--badtext);font-weight:700">' + esc(t('flaggedNote')) + '</div>' : '') +
        '<div class="side three"><div class="col"><b>' + esc(t('rawLabel')) + '</b>' + minTag(n.minute, n.topic) + esc(n.notesPublic || '') + '</div><div class="col"><b>' + esc(t('aiLabel')) + '</b>' + (n.cleanedNote ? esc(n.cleanedNote) : '<span class="hint">' + esc(t('notCleaned')) + '</span>') + '</div><div class="col"><b>' + esc(t('releasedLabel')) + '</b>' + (st === 'approved' ? minTag(n.minute, n.topic) + esc(n.finalNote || n.cleanedNote || '') : '<span class="hint">' + esc(t('notReleased')) + '</span>') + '</div></div>' + momsHtml(n.moments) +
        (REV.editing === n.rowNum ? '<label class="hint" style="font-weight:700" for="revEdit">' + esc(t('editLabel')) + '</label><textarea id="revEdit" style="min-height:140px">' + esc(REV.draft || n.finalNote || (n.flagged ? n.notesPublic : n.cleanedNote) || n.notesPublic || '') + '</textarea><div class="actions" style="padding:0"><button class="btn go small" data-release-edit="' + n.rowNum + '">' + esc(t('releaseEdited')) + '</button><button class="btn outline small" data-cancel-edit="1">' + esc(t('neverMind')) + '</button></div>' :
          (st !== 'approved' ? '<div class="actions" style="padding:0;flex-wrap:wrap">' +
            (st === 'pending' ? '<button class="btn outline small" data-clean="' + n.rowNum + '">' + esc(t('cleanBtn')) + '</button>' : '') +
            (st === 'cleaned' && !n.flagged ? '<button class="btn go small" data-approve="' + n.rowNum + '">' + esc(t('releaseCleaned')) + '</button>' : '') +
            '<button class="btn outline small" data-approve-raw="' + n.rowNum + '">' + esc(t('releaseRaw')) + '</button>' +
            '<button class="btn outline small" data-edit="' + n.rowNum + '">' + esc(t('editRelease')) + '</button>' +
            '<button class="linkbtn" style="color:var(--badtext)" data-reject="' + n.rowNum + '">' + esc(t('rejectNote')) + '</button>' +
          '</div>' : '')) +
        (n.coachIssue ? '<div class="hint" style="border:1px solid var(--gold);border-radius:8px;padding:8px"><b>' + esc(t('revCoachFlag').replace('{by}', n.coachIssueBy || n.observer)) + '</b> ' + esc(n.coachIssue) + (n.coachIssueAt ? ' <span class="hint">(' + esc(String(n.coachIssueAt).slice(0, 10)) + ')</span>' : '') + '</div>' : '') +
        (REV.fbOn ? (function () {
          var arr = REV.fb[n.rowNum] || [], mine = arr.filter(function (x) { return String(x.by_person_id) === String(S.me.person_id); })[0];
          return arr.map(function (x) { return cfbLine(x) + (x.seen_at ? '<div class="hint">' + esc(t('cfbSeen')) + '</div>' : ''); }).join('') +
            (REV.fbOpen === n.rowNum
              ? '<label class="hint" for="cfbText">' + esc(t('cfbLabel').replace('{coach}', n.observer || '')) + '</label><textarea id="cfbText" maxlength="2000" style="min-height:90px">' + esc(REV.fbDraft != null ? REV.fbDraft : (mine ? mine.body : '')) + '</textarea><div class="hint">' + esc(t('cfbHint')) + '</div>' +
                '<div class="actions" style="padding:0"><button class="btn primary small" data-cfb-save="' + n.rowNum + '">' + esc(t('cfbSave')) + '</button><button class="btn outline small" data-cfb-cancel>' + esc(t('cancel')) + '</button></div>'
              : (S.me.previewing ? '' : '<div><button class="linkbtn" data-cfb-open="' + n.rowNum + '">' + esc(t(mine ? 'cfbChange' : 'cfbAdd')) + '</button></div>'));
        })() : '') +
        '<div class="msg bad" id="revmsg-' + n.rowNum + '" hidden></div>' +
        (st === 'rejected' ? ((n.dismissReason || n.dismissBy) ? '<div class="hint" style="border:1px solid var(--gold);border-radius:8px;padding:8px"><b>' + esc(t('dismissedAs').replace('{by}', n.dismissBy || '')) + '</b> ' + esc(n.dismissReason || '') + (n.dismissAt ? ' <span class="hint">(' + esc(String(n.dismissAt).slice(0, 10)) + ')</span>' : '') + '</div>' : '') + '<div class="actions" style="padding:0"><button class="btn outline small" data-restore="' + n.rowNum + '">' + esc(t('restoreNote')) + '</button></div>' : '') +
        '</div>';
    }).join('') + (listAll.length > list.length ? '<div class="pad"><button class="btn outline" id="revMore" style="width:100%">' + esc(t('showMore').replace('{n}', Math.min(20, listAll.length - list.length)).replace('{left}', listAll.length - list.length)) + '</button></div>' : '') : '<div class="card"><div class="hint">' + esc(t('revEmpty')) + '</div></div>';
    var rm = $('revMore'); if (rm) rm.onclick = function () { REV.page = pageN + 20; renderReview(); };
    $('reviewList').querySelectorAll('[data-restore]').forEach(function (b) { b.onclick = function () { runOn([byRow(b.getAttribute('data-restore'))], 'restore', b); }; });
    $('reviewList').querySelectorAll('[data-clean]').forEach(function (b) { b.onclick = function () { runOn([byRow(b.getAttribute('data-clean'))], 'clean', b); }; });
    $('reviewList').querySelectorAll('[data-approve]').forEach(function (b) { b.onclick = function () { runOn([byRow(b.getAttribute('data-approve'))], 'approve', b); }; });
    $('reviewList').querySelectorAll('[data-approve-raw]').forEach(function (b) { b.onclick = function () { runOn([byRow(b.getAttribute('data-approve-raw'))], 'approve_raw', b); }; });
    $('reviewList').querySelectorAll('[data-edit]').forEach(function (b) { b.onclick = function () { REV.editing = parseInt(b.getAttribute('data-edit'), 10); renderReview(); var ta = $('revEdit'); if (ta) ta.focus(); }; });
    $('reviewList').querySelectorAll('[data-cancel-edit]').forEach(function (b) { b.onclick = function () { REV.editing = null; REV.draft = ''; renderReview(); }; });
    $('reviewList').querySelectorAll('[data-release-edit]').forEach(function (b) { b.onclick = function () { var n = byRow(b.getAttribute('data-release-edit')); n._text = $('revEdit').value.trim(); if (!n._text) return; runOn([n], 'edit', b); }; });
    $('reviewList').querySelectorAll('[data-reject]').forEach(function (b) { b.onclick = function () { runOn([byRow(b.getAttribute('data-reject'))], 'reject', b); }; });
    // Feedback to the coach: open the box, save (empty text removes it), cancel.
    $('reviewList').querySelectorAll('[data-cfb-open]').forEach(function (b) { b.onclick = function () { REV.fbOpen = parseInt(b.getAttribute('data-cfb-open'), 10); REV.fbDraft = null; renderReview(); var ta = $('cfbText'); if (ta) ta.focus(); }; });
    // What is being typed survives a redraw of the list (a filter, another note's action).
    var cft = $('cfbText'); if (cft) cft.oninput = function () { REV.fbDraft = cft.value; };
    $('reviewList').querySelectorAll('[data-cfb-cancel]').forEach(function (b) { b.onclick = function () { REV.fbOpen = null; REV.fbDraft = null; renderReview(); }; });
    $('reviewList').querySelectorAll('[data-cfb-save]').forEach(function (b) { b.onclick = async function () {
      var row = parseInt(b.getAttribute('data-cfb-save'), 10), ta = $('cfbText'), body = ta ? ta.value.trim().slice(0, 2000) : '', m = $('revmsg-' + row);
      b.disabled = true; if (m) m.hidden = true;
      var r = null; try { r = await sb.rpc('coach_feedback_save', { p_obs: row, p_body: body }); } catch (e) { r = { error: e }; }
      if (r.error) { b.disabled = false; if (m) { m.hidden = false; m.textContent = t('cfbFail') + ' (' + String(r.error.message || '').slice(0, 160) + ')'; } return; }
      var arr = (REV.fb[row] || []).filter(function (x) { return String(x.by_person_id) !== String(S.me.person_id); });
      if (body) arr.unshift({ obs_id: row, by_person_id: S.me.person_id, by_name: (r.data && r.data.by_name) || (S.me.first_name + ' ' + S.me.last_name), by_title: (r.data && r.data.by_title) || '', body: body, updated_at: new Date().toISOString(), seen_at: null });
      REV.fb[row] = arr; REV.fbOpen = null; REV.fbDraft = null; renderReview();
    }; });
  }
  function byRow(r) { return REV.notes.filter(function (n) { return String(n.rowNum) === String(r); })[0]; }
  // Email each referee their approved notes (one email per referee per day; the
  // backend refuses a second send). For sites where referees are not on the Hub yet.
  async function emailApproved(notes, btn) {
    if (REV.busy) return;
    var byRef = {}; notes.forEach(function (n) { if (!n.refName) return; var r = byRef[n.refName] = byRef[n.refName] || { from: n.date, to: n.date }; if (n.date && n.date < r.from) r.from = n.date; if (n.date && n.date > r.to) r.to = n.date; });
    var names = Object.keys(byRef);
    if (!names.length || !window.confirm(t('emailApprovedConfirm').replace('{n}', names.length))) return;
    REV.busy = true; btn.disabled = true; var sent = 0, held = 0, already = 0, failed = [], prog = $('emailProg');
    for (var i = 0; i < names.length; i++) {
      var nm = names[i]; if (prog) prog.textContent = t('emailProgress').replace('{i}', i + 1).replace('{n}', names.length).replace('{name}', nm);
      try { var jr = await post({ action: 'sendReport', refName: nm, dateFrom: byRef[nm].from || '', dateTo: byRef[nm].to || '', approver: S.me.first_name + ' ' + S.me.last_name }); if (jr && jr.held) held++; else sent++; }
      catch (e) { if (/already/i.test(e.message || '')) already++; else failed.push(nm + ': ' + (e.message || '')); }
    }
    REV.busy = false; btn.disabled = false;
    if (prog) prog.innerHTML = esc(t('emailDone').replace('{sent}', sent).replace('{already}', already)) + (held ? ' ' + esc(t('emailHeld').replace('{n}', held)) : '') + (failed.length ? '<br><span style="color:var(--badtext)">' + esc(failed.join('; ')) + '</span>' : '');
  }
  async function runOn(notes, what, btn) {
    notes = notes.filter(Boolean);
    if (!notes.length || REV.busy) return;
    REV.busy = true;
    if (btn) { btn.disabled = true; btn.textContent = t(what === 'clean' ? 'cleaning' : 'approving'); }
    if (what === 'reject') {
      var why = window.prompt(t('dismissWhy'), '');
      if (why === null || !String(why).trim()) { REV.busy = false; renderReview(); return; }
      REV.why = String(why).trim().slice(0, 200);
    }
    var m = $('revMsg'); if (m) m.hidden = true;
    try {
      // Database-first (dual-write retirement, slice two): review writes
      // go straight to observations; the AI cleanup is the note-clean
      // Edge Function. rowNum carries the observation id.
      var by = S.me.first_name + ' ' + S.me.last_name;
      var nowTs = new Date().toISOString();
      var upd = async function (n, patch) {
        patch.reviewed_by = by; patch.reviewed_at = nowTs;
        if (REV.issueCol && n.coachIssue) { patch.coach_issue = null; patch.coach_issue_by = null; patch.coach_issue_at = null; n.coachIssue = ''; }
        var u = await sb.from('observations').update(patch).eq('id', n.rowNum);
        if (u.error) throw new Error(u.error.message);
      };
      if (what === 'approve' || what === 'approve_raw') {
        // A flagged clean never ships as the AI version; the coach's own
        // words still can, because the flag was about the rewrite. The
        // same gate the backend used to hold.
        var skipped = 0;
        for (var a2 = 0; a2 < notes.length; a2++) {
          var n2 = notes[a2];
          if (what === 'approve' && n2.flagged) { skipped++; continue; }
          var text2 = what === 'approve' ? (n2.cleanedNote || n2.notesPublic) : n2.notesPublic;
          if (!text2) { skipped++; continue; }
          await upd(n2, { cleanup_status: 'approved', final_note: text2 });
        }
        if (skipped && notes.length === 1) throw new Error(t('flaggedSkip'));
      } else if (what === 'edit') {
        // A reviewer who rewrote a flagged note has cleared the flag by
        // hand; who and why land on the row.
        for (var e2 = 0; e2 < notes.length; e2++) {
          var ne = notes[e2];
          var patch2 = { cleanup_status: 'edited', final_note: ne._text };
          if (ne.flagged) { patch2.flag_override_by = by; patch2.flag_override_at = nowTs; patch2.flag_override_reason = 'Rewritten by ' + by + ' before release; the released text is theirs, not the flagged cleanup.'; }
          await upd(ne, patch2);
        }
        REV.editing = null; REV.draft = '';
      } else if (what === 'reject') {
        for (var r2 = 0; r2 < notes.length; r2++) await upd(notes[r2], { cleanup_status: 'rejected', dismissed_reason: REV.why || '', dismissed_by: by, dismissed_at: nowTs });
        REV.why = '';
      } else if (what === 'restore') {
        for (var r3 = 0; r3 < notes.length; r3++) await upd(notes[r3], { cleanup_status: 'pending', dismissed_reason: null, dismissed_by: null, dismissed_at: null });
      } else {
        for (var i = 0; i < notes.length; i++) {
          var rc2 = await sb.functions.invoke('note-clean', { body: { id: notes[i].rowNum } });
          var jc = rc2.data;
          if (rc2.error || !jc || jc.status !== 'ok') throw new Error((jc && jc.message) || (rc2.error && rc2.error.message) || 'error');
        }
      }
      await loadReview();
      if ((what === 'approve' || what === 'approve_raw' || what === 'edit') && REV.filter !== 'approved') REV.filter = 'approved';
      if (what === 'clean' && REV.filter === 'pending') REV.filter = 'cleaned';
      if (what === 'restore') REV.filter = 'pending';
      renderReview();
      if (notes.length === 1) { var done = $('rev-' + notes[0].rowNum); if (done) done.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    } catch (e) {
      // Keep the editor and its text; say what went wrong on the card itself.
      if (what === 'edit' && notes.length === 1) REV.draft = notes[0]._text;
      renderReview();
      var msg = t('reviewFailed') + ' ' + (e && e.message ? e.message : '');
      var cm = notes.length === 1 ? $('revmsg-' + notes[0].rowNum) : null;
      if (cm) { cm.hidden = false; cm.textContent = msg; cm.scrollIntoView({ block: 'center' }); }
      else { var mm = $('revMsg'); if (mm) { mm.hidden = false; mm.textContent = msg; } }
    }
    REV.busy = false;
  }

  // ── Command Center: referee development ──────────────────────────
  var CC = { tab: 'coverage', cov: [], obs: [], reads: {}, drafts: null, from: '', to: '', sdate: '', coaches: [], assigns: [], venues: [], pick: null };
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  async function loadCenter_() {
    var since = iso(new Date(Date.now() - 30 * 86400000));
    var r = await Promise.all([
      sb.rpc('coverage_rows'),
      sb.from('observations').select('id,observer,rater_role,ref_name,date,cleanup_status').gte('date', since).limit(2000)
    ]);
    CC.cov = (r[0].data || []).sort(function (a, b) { return b.games - a.games; });
    if (CC.tab === 'evals') await loadEvals_();
    CC.obs = r[1].data || [];
    var ids = CC.obs.map(function (o) { return o.id; }), qs = [];
    for (var i = 0; i < ids.length; i += 200) qs.push(sb.from('note_reads').select('observation_id').in('observation_id', ids.slice(i, i + 200)));
    CC.reads = {};
    (await Promise.all(qs)).forEach(function (rd) { (rd.data || []).forEach(function (x) { CC.reads[String(x.observation_id)] = 1; }); });
    if (!CC.from) { var d = new Date(); var dow = d.getDay(); var sat = new Date(d.getTime() - ((dow + 1) % 7) * 86400000); CC.from = iso(sat); CC.to = iso(new Date(sat.getTime() + 86400000)); }
  }
  async function loadSchedule_() {
    if (!CC.sdate) CC.sdate = todayStr();
    if (!CC.block) CC.block = 'am';
    if (!CC.coaches.length) { var c = await sb.from('coaches').select('person_id,first_name,last_name,coaching_title').order('last_name'); CC.coaches = c.data || []; }
    var g = await fetchAll(function () { return sb.from('games').select('venue,field,kickoff').eq('date', CC.sdate).not('status', 'in', '(C,X,canceled_no_pay)').order('venue'); });
    var vs = {}, fs = {};
    (g.data || []).forEach(function (x) { if (!x.venue) return; vs[x.venue] = 1; (fs[x.venue] = fs[x.venue] || {})[x.field || ''] = 1; });
    CC.venues = Object.keys(vs).sort();
    CC.fieldsAt = {}; Object.keys(fs).forEach(function (v) { CC.fieldsAt[v] = Object.keys(fs[v]).filter(Boolean).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); }); });
    var a = await sb.from('coach_assignments').select('id,date,person_id,venue,block,fields,note').eq('date', CC.sdate);
    var byId = {}; CC.coaches.forEach(function (c) { byId[String(c.person_id)] = c; });
    CC.assigns = (a.data || []).map(function (x) { var c = byId[String(x.person_id)] || {}; x.name = (c.first_name || '') + ' ' + (c.last_name || ''); x.title = c.coaching_title || ''; return x; });
    var av = await sb.from('coach_availability').select('person_id,block').eq('date', CC.sdate);
    CC.avail = {}; (av.data || []).forEach(function (x) { (CC.avail[String(x.person_id)] = CC.avail[String(x.person_id)] || {})[x.block] = 1; });
    CC.pickFields = CC.pickFields || [];
  }
  async function loadEvals_() {
    if (!CC.coaches.length) { var c = await sb.from('coaches').select('person_id,first_name,last_name,coaching_title').order('last_name'); CC.coaches = c.data || []; }
    var r = await sb.from('eval_requests').select('id,game_id,game_date,venue,purpose,status,coach_person_id,ref_name,ref_person_id,note,fee_cents,paid_at').in('status', ['requested', 'assigned']).order('game_date');
    CC.evalReqs = r.data || [];
    try { var cand = await sb.rpc('eval_candidates'); CC.cands = cand.data || []; } catch (e) { CC.cands = []; }
    // Who said they are free on the days with open requests, so the picker can put them first.
    var days = CC.evalReqs.filter(function (q) { return q.status === 'requested' && q.game_date; }).map(function (q) { return q.game_date; });
    CC.evalAvail = {};
    if (days.length) { var av2 = await sb.from('coach_availability').select('person_id,date,block').in('date', days); (av2.data || []).forEach(function (x) { (CC.evalAvail[x.date] = CC.evalAvail[x.date] || {})[String(x.person_id)] = ((CC.evalAvail[x.date] || {})[String(x.person_id)] || '') + x.block; }); }
    try { var tr = await sb.from('evaluations').select('id,ref_name,coach_name,game_date,report_at').eq('report_status', 'submitted').order('report_at'); CC.toReview = tr.data || []; } catch (e) { CC.toReview = []; }
    // The safety net for a coach who closes the tab mid-drafting: complete
    // evaluations from the last 45 days that never got a report.
    try { var ud = await sb.from('evaluations').select('id,ref_name,coach_name,game_date').eq('status', 'complete').is('report_at', null).gte('game_date', new Date(Date.now() - 45 * 86400000).toISOString().slice(0, 10)).order('game_date'); CC.undrafted = ud.data || []; } catch (e) { CC.undrafted = []; }
  }
  async function loadEvals() { return load(loadEvals_()); }
  async function loadCo90_() { var r = await sb.rpc('co90_overview'); CC.co90 = r.data || []; }
  async function loadCo90() { return load(loadCo90_()); }
  function co90GroupCard(g) {
    var days21 = 21 * 86400000, now = Date.now();
    var lastAct = g.last_note_at ? new Date(g.last_note_at).getTime() : 0;
    (g.members || []).forEach(function (m) { if (m.last_seen) lastAct = Math.max(lastAct, new Date(m.last_seen + 'T12:00:00').getTime()); });
    var amber = g.status === 'active' && (!lastAct || now - lastAct > days21);
    var pickRow = function (kind, label, val) {
      var picking = CC.coPick && CC.coPick.g === g.id && CC.coPick.kind === kind;
      return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span><b>' + esc(label) + ':</b> ' + (val ? esc(val) : '<span class="hint">' + esc(t('co90None')) + '</span>') + '</span>' +
        '<button class="linkbtn" data-copick="' + g.id + '|' + kind + '">' + esc(t('co90Set')) + '</button></div>' +
        (picking ? coSearchHtml() : '');
    };
    var members = (g.members || []).map(function (m) {
      return '<div class="rowline"><div>' + refLink(m.name || '') + '<br><span class="hint' + (m.notes ? '' : '" style="color:var(--badtext)') + '">' + m.notes + ' ' + esc(t('co90Notes')) + (m.last_seen ? ', ' + esc(dayShort(m.last_seen)) : '') + '</span></div>' +
        '<button class="linkbtn" data-codel="' + g.id + '|' + m.person_id + '">' + esc(t('remove')) + '</button></div>';
    }).join('');
    var addPicking = CC.coPick && CC.coPick.g === g.id && CC.coPick.kind === 'member';
    var note = g.last_note;
    return '<div class="card" style="gap:8px;border-color:' + (amber ? 'var(--gold)' : 'var(--line)') + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:17px">' + esc(g.name) + '</b><span class="hint">' + esc(String(g.season)) + (g.region ? ' \u00b7 ' + esc(g.region) : '') + (g.status !== 'active' ? ' \u00b7 ' + esc(t('co90Retired')) : '') + '</span></div>' +
      (amber ? '<div class="hint" style="color:var(--goldtext);font-weight:700">' + esc(t('co90Amber')) + '</div>' : '') +
      pickRow('mentor', t('co90Mentor'), g.mentor) +
      pickRow('national', t('co90National'), g.national) +
      '<div class="hint" style="font-weight:700;padding-top:4px">' + esc(t('co90MembersTitle').replace('{n}', (g.members || []).length)) + '</div>' + members +
      ((g.members || []).length < 8 ? '<button class="chip-btn small" data-copick="' + g.id + '|member">' + esc(t('co90AddRef')) + '</button>' + (addPicking ? coSearchHtml() : '') : '') +
      (note ? '<div class="hint" style="border-top:1px solid var(--line);padding-top:6px">\u201c' + esc(note.body) + '\u201d \u00b7 ' + esc(note.author || '') + ', ' + esc(dayShort(String(note.at).slice(0, 10))) + '</div>' : '') +
      '<textarea id="conote-' + g.id + '" placeholder="' + esc(t('co90NoteHint')) + '" style="font:inherit;width:100%;min-height:56px;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></textarea>' +
      '<div class="actions" style="padding:0"><button class="btn outline small" data-conote="' + g.id + '">' + esc(t('co90Post')) + '</button>' +
      (g.status === 'active' ? '<button class="linkbtn" data-coretire="' + g.id + '">' + esc(t('co90Retire')) + '</button>' : '') + '</div></div>';
  }
  function coSearchHtml() {
    var hits = (CC.coHits || []).map(function (h) {
      return '<button class="chip-btn" data-cohit="' + h.person_id + '">' + esc(h.name) + (h.first_season ? ' <small>' + esc(t('co90FirstSeason').replace('{y}', h.first_season)) + '</small>' : '') + '</button>';
    }).join('');
    return '<input id="coQ" placeholder="' + esc(t('coachSearch')) + '" value="' + esc(CC.coQ || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><div class="chips">' + hits + '</div>';
  }
  // What each tab reads before it is drawn, however it was opened.
  async function centerTab() {
    if (CC.tab === 'queue' && !REV.notes.length) await loadReview();
    else if (CC.tab === 'schedule') await loadSchedule();
    else if (CC.tab === 'co90') await loadCo90();
    else if (CC.tab === 'evals') await loadEvals();
    else if (CC.tab === 'ceu' && !CC.ceuRecent) await loadCeuRecent();
  }
  function renderCenter() {
    // The four jobs first; the occasional ones sit behind More.
    var tabs = ['evals', 'schedule', 'coverage', 'coaches'], rest = ['co90', 'ceu', 'ai', 'queue'];
    var openN = (CC.evalReqs || []).filter(function (q) { return q.status === 'requested'; }).length || (S.evalWaiting || []).length;
    var tabBtn = function (k) { return '<button class="chip-btn' + (CC.tab === k ? ' on' : '') + (k === 'evals' && openN && CC.tab !== k ? ' warn' : '') + '" data-tab="' + k + '">' + esc(t('tab' + k.charAt(0).toUpperCase() + k.slice(1))) + (k === 'evals' && openN ? ' (' + openN + ')' : '') + '</button>'; };
    var head = '<div class="tabs">' + tabs.map(tabBtn).join('') + '</div>' + '<details class="moretabs"' + (rest.indexOf(CC.tab) >= 0 ? ' open' : '') + '><summary>' + esc(t('ldMoreTabs')) + '</summary><div class="tabs">' + rest.map(tabBtn).join('') + '</div></details>';
    var body = '';
    if (CC.tab === 'coverage') {
      var worked = CC.cov.length, seen = CC.cov.filter(function (r) { return r.notes > 0; }).length, never = worked - seen;
      var rel = 0, read = 0; CC.cov.forEach(function (r) { rel += r.released; read += r.read; });
      var ub = {}; CC.obs.forEach(function (o) {
        if ((o.cleanup_status === 'approved' || o.cleanup_status === 'edited') && !CC.reads[String(o.id)]) {
          var k2 = key(o.ref_name); if (!k2) return;
          var u = ub[k2] = ub[k2] || { name: o.ref_name, n: 0, oldest: o.date || '' };
          u.n++; if (o.date && (!u.oldest || o.date < u.oldest)) u.oldest = o.date;
        }
      });
      var unread = Object.keys(ub).map(function (k2) { return ub[k2]; }).sort(function (a, b) { return String(a.oldest).localeCompare(String(b.oldest)); });
      var never0 = CC.cov.filter(function (r) { return r.notes === 0; });
      var nextVenues = {}; never0.forEach(function (r) { if (r.next_venue) nextVenues[r.next_venue] = (nextVenues[r.next_venue] || 0) + 1; });
      var list = (CC.covVenue ? never0.filter(function (r) { return r.next_venue === CC.covVenue; }) : never0).slice(0, 60);
      var covPick = Object.keys(nextVenues).length > 1 ? '<div class="pad" style="padding-top:8px"><select id="covVenue" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('covAnyVenue')) + ' (' + never0.length + ')</option>' + Object.keys(nextVenues).sort().map(function (v) { return '<option value="' + esc(v) + '"' + (CC.covVenue === v ? ' selected' : '') + '>' + esc(v) + ' (' + nextVenues[v] + ')</option>'; }).join('') + '</select></div>' : '';
      body = '<div class="stats"><div class="stat"><b>' + worked + '</b><i>' + esc(t('stWorked')) + '</i></div><div class="stat green"><b>' + seen + '</b><i>' + esc(t('stSeen')) + '</i></div><div class="stat red"><b>' + never + '</b><i>' + esc(t('stNever')) + '</i></div></div>' +
        '<div class="pad" style="padding-top:12px"><div class="hint">' + esc(t('stRead')) + ': ' + read + ' / ' + rel + '</div><div class="bar"><i style="width:' + (rel ? Math.round(100 * read / rel) : 0) + '%"></i></div></div>' +
        (unread.length ? '<div class="pad"><details class="fold"><summary>' + esc(t('unreadFold').replace('{n}', unread.length)) + '</summary>' + unread.slice(0, 40).map(function (u) { return '<div class="rowline"><div><a class="refname" href="#ref/' + encodeURIComponent(u.name) + '"><b>' + esc(u.name) + '</b></a><br><span class="hint">' + esc(t('unreadLine').replace('{n}', u.n).replace('{d}', u.oldest || '')) + '</span></div><div class="n">' + u.n + '</div></div>'; }).join('') + '</details></div>' : '<div class="pad hint">' + esc(t('unreadNone')) + '</div>') +
        '<div class="disp h2">' + esc(t('neverSeenTitle')) + '</div>' + covPick + '<div class="pad">' + list.map(function (r) {
          return '<div class="rowline"><div><b>' + refLink(r.name) + '</b><br><span class="hint">' + esc(t('lastGame')) + ' ' + esc(r.last_game ? dayLong(r.last_game) : '') + (r.next_game ? '. <b>' + esc(t('refNext')) + '</b> ' + esc(dayLong(r.next_game)) + ', ' + esc(r.next_venue || '') : '') + '</span></div><div class="n">' + r.games + '</div></div>';
        }).join('') + '</div>';
    } else if (CC.tab === 'evals') {
      var reqs = CC.evalReqs || [];
      var byId = {}; CC.coaches.forEach(function (c) { byId[String(c.person_id)] = c; });
      var isOpen = function (r) { return r.status === 'requested'; };
      var owes = function (r) { return r.fee_cents && !r.paid_at; };
      var open = reqs.filter(isOpen), assigned = reqs.filter(function (r) { return r.status === 'assigned'; });
      var card = function (r) {
        var c = byId[String(r.coach_person_id)];
        var picking = CC.evalPick === r.id;
        // Formal evaluations are coach work: mentors and mentors plus are
        // never listed (may_evaluate refuses them server side too).
        // National upgrades narrow further to National Referee Coaches,
        // FIFA Evaluators and the Admin seat.
        var eligible = CC.coaches.filter(function (x) {
          var tt = x.coaching_title || '';
          if (!/coach|evaluator|admin/i.test(tt) || /mentor/i.test(tt)) return false;
          return r.purpose !== 'upgrade_national' || /national|fifa|admin/i.test(tt);
        });
        var q = (CC.evalQ || '').toLowerCase();
        return '<div class="card" style="gap:8px;border-color:' + (isOpen(r) ? 'var(--gold)' : 'var(--line)') + '"><div><b>' + refLink(r.ref_name) + '</b> <span class="hint">' + esc(t('evalPurpose.' + r.purpose)) + '</span>' + (owes(r) ? ' <span class="pill" style="border-color:var(--red);color:var(--badtext)">' + esc(t('evalPendingPay')) + ' · ' + money(r.fee_cents) + '</span>' : '') + '<br><span class="hint">' + esc(dayLong(r.game_date)) + ', ' + esc(r.venue || '') + (r.note ? '. ' + esc(r.note) : '') + '</span></div>' +
          (c ? '<div>' + esc(t('evalCoach')) + ' <b>' + esc(c.first_name + ' ' + c.last_name) + '</b> <span class="hint">' + esc(c.coaching_title || '') + '</span></div>' : '') +
          (isOpen(r) ? (picking ? '<input id="evalQ" placeholder="' + esc(t('coachSearch')) + '" value="' + esc(CC.evalQ || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><div class="chips">' + eligible.filter(function (x) { return !q || (x.first_name + ' ' + x.last_name).toLowerCase().indexOf(q) >= 0; }).sort(function (a, b) { var fa = (CC.evalAvail[r.game_date] || {})[String(a.person_id)] ? 0 : 1, fb = (CC.evalAvail[r.game_date] || {})[String(b.person_id)] ? 0 : 1; return fa - fb || (a.last_name || '').localeCompare(b.last_name || ''); }).slice(0, 12).map(function (x) { var fr = (CC.evalAvail[r.game_date] || {})[String(x.person_id)]; return '<button class="chip-btn' + (fr ? ' avail' : '') + '" data-evalassign="' + x.person_id + '" data-req="' + r.id + '">' + (fr ? '\u2713 ' : '') + esc(x.first_name + ' ' + x.last_name) + ' <small>' + esc(x.coaching_title || '') + '</small></button>'; }).join('') + '</div><div class="hint">' + esc(t(r.purpose === 'upgrade_national' ? 'evalNationalOnly' : 'evalCoachOnly')) + '</div>' : '<div class="actions" style="padding:0"><button class="btn go small" data-evalpick="' + r.id + '">' + esc(t('evalAssign')) + '</button><button class="btn outline small" data-evaldecline="' + r.id + '">' + esc(t('evalDecline')) + '</button></div>') : '') +
          (owes(r) ? '<button class="btn outline small" data-evalpaid="' + r.id + '">' + esc(t('evalMarkPaid')) + '</button>' : '') +
          (r.status === 'assigned' ? '<button class="btn outline small" data-evaldone="' + r.id + '">' + esc(t('evalMarkDone')) + '</button>' : '') + '</div>';
      };
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('evalsLead')) + '</div><div class="disp h2">' + esc(t('evalsOpen')) + ' ' + open.length + '</div>' + (open.length ? open.map(card).join('') : '<div class="card"><div class="hint">' + esc(t('evalsNoneOpen')) + '</div></div>') +
        '<div class="disp h2">' + esc(t('evalsAssigned')) + ' ' + assigned.length + '</div>' + (assigned.length ? assigned.map(card).join('') : '<div class="card"><div class="hint">' + esc(t('evalsNoneAsg')) + '</div></div>') +
        ((CC.undrafted || []).length ? fold('ev-undrafted', t('evalsUndrafted'), CC.undrafted.length, '<div class="pad hint">' + esc(t('evalsUndraftedHint')) + '</div><div class="list">' + CC.undrafted.map(function (e) { return '<a class="item" href="#eval/' + e.id + '"><div><b>' + esc(e.ref_name || '') + '</b><br><span class="hint">' + esc(t('evalCoach')) + ' ' + esc(e.coach_name || '') + (e.game_date ? ', ' + esc(dayLong(e.game_date)) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>'; }).join('') + '</div>', true) : '') +
        ((CC.toReview || []).length ? '<div class="disp h2">' + esc(t('evalsToReview')) + ' ' + CC.toReview.length + '</div><div class="list">' + CC.toReview.map(function (e) { return '<a class="item" href="#eval/' + e.id + '"><div><b>' + esc(e.ref_name || '') + '</b><br><span class="hint">' + esc(t('evalCoach')) + ' ' + esc(e.coach_name || '') + (e.game_date ? ', ' + esc(dayLong(e.game_date)) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>'; }).join('') + '</div>' : '') +
        ((CC.cands || []).length ? '<div class="disp h2">' + esc(t('evalCandidates').replace('{y}', new Date().getFullYear())) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('evalCandidatesHint')) + '</div><div class="pad" style="padding-top:6px"><table class="dt" style="width:100%"><thead><tr><th>' + esc(t('fitName')) + '</th><th>' + esc(t('evalPurposeCol')) + '</th><th class="n">' + esc(t('evalDoneCol')) + '</th><th class="n">' + esc(t('evalOpenCol')) + '</th></tr></thead><tbody>' + CC.cands.map(function (c) { var full = Number(c.done) >= Number(c.need); return '<tr class="' + (full ? 'passed' : '') + '"><td>' + refLink(c.name || '') + '</td><td>' + (c.person_id ? '<a class="refname" href="#upgrade/' + esc(c.person_id) + '">' + esc(t('evalPurpose.' + c.purpose) || c.purpose) + '</a>' : esc(t('evalPurpose.' + c.purpose) || c.purpose)) + '</td><td class="n"><b>' + esc(String(c.done)) + ' / ' + esc(String(c.need)) + '</b></td><td class="n">' + esc(String(c.requested)) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '');
    } else if (CC.tab === 'co90') {
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('co90Lead')) + '</div>' +
        '<div class="card" style="gap:8px"><div class="hint" style="font-weight:700">' + esc(t('co90New')) + '</div><input id="cgName" placeholder="' + esc(t('co90Name')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><div class="actions" style="padding:0"><button class="btn outline small" id="cgCreate">' + esc(t('co90Create')) + '</button></div></div>' +
        ((CC.co90 || []).length ? (CC.co90 || []).map(co90GroupCard).join('') : '<div class="card"><div class="hint">' + esc(t('co90Empty')) + '</div></div>');
    } else if (CC.tab === 'schedule') {
      var todayAss = CC.assigns.filter(function (a) { return a.date === CC.sdate; });
      var avCount = Object.keys(CC.avail || {}).filter(function (k) { return CC.avail[k][CC.block]; }).length;
      var nsMap = {}; CC.cov.forEach(function (r) { if (!r.notes && r.next_venue) nsMap[r.next_venue] = (nsMap[r.next_venue] || 0) + 1; });
      body = '<div class="datebar"><button class="iconbtn" data-sday="-1" aria-label="Previous day">&#8249;</button><div class="d">' + esc(dayLong(CC.sdate)) + '</div><button class="iconbtn" data-sday="1" aria-label="Next day">&#8250;</button></div>' +
        '<div class="pad lead" style="padding-top:8px">' + esc(t('scheduleLead')) + '</div>' +
        '<div class="pad" style="padding-top:10px"><div class="chips"><button class="chip-btn' + (CC.block === 'am' ? ' on' : '') + '" data-sblock="am">' + esc(t('blockAm')) + '</button><button class="chip-btn' + (CC.block === 'pm' ? ' on' : '') + '" data-sblock="pm">' + esc(t('blockPm')) + '</button></div><div class="hint" style="padding-top:6px">' + esc(t('availableCount').replace('{n}', avCount)) + '</div></div>' +
        (CC.venues.length ? '<div class="pad" style="padding-top:10px"><label for="schedVenue" class="hint" style="font-weight:700;padding-bottom:6px;display:block">' + esc(t('venue')) + '</label><select id="schedVenue" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('schedVenuePick')) + '</option>' + CC.venues.map(function (v) { var n = todayAss.filter(function (a) { return a.venue === v && a.block === CC.block; }).length; return '<option value="' + esc(v) + '"' + (CC.pick === v ? ' selected' : '') + '>' + esc(v) + (n ? ' (' + n + ')' : '') + (nsMap[v] ? ' · ' + t('nsNever').replace('{n}', nsMap[v]) : '') + '</option>'; }).join('') + '</select></div>' : '<div class="card"><div class="hint">' + esc(t('noGamesDay')) + '</div></div>') +
        (CC.pick ? '<div class="disp h2">' + esc(CC.pick) + ', ' + esc(t(CC.block === 'am' ? 'blockAm' : 'blockPm')) + '</div><div class="pad">' + todayAss.filter(function (a) { return a.venue === CC.pick && a.block === CC.block; }).map(function (a) {
            return '<div class="rowline"><div><b>' + esc(a.name) + '</b> <span class="hint">' + esc(a.title || '') + '</span><br><span class="hint">' + esc((a.fields || []).join(', ') || t('wholeVenue')) + '</span></div><button class="linkbtn" data-unassign="' + a.id + '">' + esc(t('remove')) + '</button></div>';
          }).join('') + '</div><div class="card" style="gap:8px"><div class="hint" style="font-weight:700">' + esc(t('pickFields')) + '</div><div class="chips">' + (CC.fieldsAt[CC.pick] || []).map(function (f) { return '<button class="chip-btn' + (CC.pickFields.indexOf(f) >= 0 ? ' on' : '') + '" data-sfield="' + esc(f) + '">' + esc(fieldShort(f)) + '</button>'; }).join('') + '</div>' +
          '<div class="hint" style="font-weight:700;padding-top:6px">' + esc(t('addCoach')) + '</div><input id="coachQ" placeholder="' + esc(t('coachSearch')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><div class="chips" id="coachPicks"></div><div class="hint">' + esc(t('availableMeans')) + '</div></div>' : '');
    } else if (CC.tab === 'coaches') {
      var by = {};
      CC.obs.forEach(function (o) {
        var k = key(o.observer) || '(unknown)'; var b = by[k] = by[k] || { name: o.observer, role: o.rater_role, notes: 0, refs: {}, released: 0, read: 0 };
        b.notes++; b.refs[key(o.ref_name)] = 1;
        if (o.cleanup_status === 'approved' || o.cleanup_status === 'edited') { b.released++; if (CC.reads[String(o.id)]) b.read++; }
      });
      var rows = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.notes - a.notes; });
      body = '<div class="disp h2">' + esc(t('coachesTitle')) + '</div><div class="pad">' + (rows.length ? rows.map(function (b) {
        return '<div class="rowline"><div><a class="refname" href="#coachcard/' + encodeURIComponent(b.name) + '"><b>' + esc(b.name) + '</b></a>' + (b.role ? ' <span class="hint">' + esc(b.role) + '</span>' : '') + '<br><span class="hint">' + Object.keys(b.refs).length + ' ' + esc(t('coachRefs')) + ', ' + b.released + ' ' + esc(t('coachReleased')) + ', ' + b.read + ' ' + esc(t('coachRead')) + '</span></div><div class="n">' + b.notes + '</div></div>';
      }).join('') : '<div class="hint">' + esc(t('noCoachActivity')) + '</div>') + '</div>';
    } else if (CC.tab === 'ceu') {
      // One session, the whole roster (088). State survives re-renders the
      // way the premium form's does: field values are captured before every
      // redraw, because the candidate search redraws the screen.
      var cs = CC.ceuS || (CC.ceuS = { date: todayStr(), title: '', cat: 'clinic', units: '', notes: '', q: '', cand: null, sel: [] });
      var inp2 = 'style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"';
      var cats2 = ['clinic', 'classroom', 'video', 'field', 'fitness', 'other'];
      var selChips = cs.sel.map(function (p2, i2) { return '<button class="chip-btn on" data-ceu-unsel="' + i2 + '">' + esc(p2.name) + ' ✕</button>'; }).join('');
      var candChips = (cs.cand || []).filter(function (p2) { return !cs.sel.some(function (x2) { return x2.id === p2.id; }); }).map(function (p2) { return '<button class="chip-btn" data-ceu-sel="' + p2.id + '">' + esc(p2.name) + (p2.city ? ' <small>' + esc(p2.city) + '</small>' : '') + '</button>'; }).join('');
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('ceuSessionHint')) + '</div>' +
        '<div class="card" style="gap:8px"><div class="hint" style="font-weight:700">' + esc(t('ceuSession')) + '</div>' +
        '<input id="csDate" type="date" ' + inp2 + ' value="' + esc(cs.date) + '">' +
        '<input id="csTitle" placeholder="' + esc(t('ceuTitlePh')) + '" ' + inp2 + ' value="' + esc(cs.title) + '">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<select id="csCat" ' + inp2 + '>' + cats2.map(function (k2) { return '<option value="' + k2 + '"' + (cs.cat === k2 ? ' selected' : '') + '>' + esc(t('ceuCat.' + k2)) + '</option>'; }).join('') + '</select>' +
          '<input id="csUnits" type="number" min="0.5" max="40" step="0.5" placeholder="' + esc(t('ceuUnitsPh')) + '" ' + inp2 + ' value="' + esc(cs.units) + '"></div>' +
        '<input id="csNotes" placeholder="' + esc(t('ceuNotesPh')) + '" ' + inp2 + ' value="' + esc(cs.notes) + '">' +
        '<div class="hint" style="font-weight:700;padding-top:4px">' + esc(t('ceuWho')) + (cs.sel.length ? ' · ' + cs.sel.length : '') + '</div>' +
        (selChips ? '<div class="chips">' + selChips + '</div>' : '') +
        '<input id="csQ" placeholder="' + esc(t('ceuSearchPh')) + '" ' + inp2 + ' value="' + esc(cs.q) + '" autocomplete="off">' +
        (candChips ? '<div class="chips">' + candChips + '</div>' : '') +
        '<div class="actions" style="padding:0"><button class="btn primary" id="csGo"' + (cs.sel.length ? '' : ' disabled') + '>' + esc(t('ceuSaveN').replace('{n}', cs.sel.length)) + '</button></div><div class="msg" id="csMsg" hidden></div></div>' +
        (CC.ceuRecent && CC.ceuRecent.length ? '<div class="disp h2">' + esc(t('ceuRecent')) + '</div><div class="pad">' + CC.ceuRecent.map(function (s2) { return '<div class="rowline"><div><b>' + esc(dayLong(s2.date)) + '</b>, ' + esc(s2.title) + '<div class="hint">' + esc(String(Number(s2.units))) + ' ' + esc(t('ceuUnitsPh')) + '</div></div><div class="n">' + s2.n + '</div></div>'; }).join('') + '</div>' : '');
    } else if (CC.tab === 'ai') {
      body = '<div class="card" style="gap:10px"><div style="font-size:15px;line-height:1.45">' + esc(t('aiLead')) + '</div>' +
        '<div class="grid2"><div><label for="aiFrom" class="hint" style="font-weight:700">' + esc(t('aiFrom')) + '</label><input id="aiFrom" type="date" value="' + esc(CC.from) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div><div><label for="aiTo" class="hint" style="font-weight:700">' + esc(t('aiTo')) + '</label><input id="aiTo" type="date" value="' + esc(CC.to) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div></div>' +
        '<button class="btn primary" id="aiRun">' + esc(t('aiRun')) + '</button><div class="msg" id="aiMsg" hidden></div></div><div id="aiDrafts">' + draftsHtml() + '</div>';
    } else {
      var w = REV.notes.filter(function (n) { return revStatus(n) === 'pending'; }).length, cl = REV.notes.filter(function (n) { return revStatus(n) === 'cleaned'; }).length;
      body = '<div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat' + (w ? ' red' : '') + '"><b>' + w + '</b><i>' + esc(t('queueWaiting')) + '</i></div><div class="stat' + (cl ? ' green' : '') + '"><b>' + cl + '</b><i>' + esc(t('queueCleaned')) + '</i></div></div><div class="pad" style="padding-top:12px"><a class="btn go" href="#review">' + esc(t('openReview')) + '</a></div>';
    }
    $('centerBody').innerHTML = head + body;
    $('centerBody').querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { CC.tab = b.getAttribute('data-tab'); if (location.hash.indexOf('#center/') === 0) history.replaceState(null, '', '#center'); centerTab().then(renderCenter); }; });
    $('centerBody').querySelectorAll('[data-evalpick]').forEach(function (b) { b.onclick = function () { CC.evalPick = parseInt(b.getAttribute('data-evalpick'), 10); CC.evalQ = ''; renderCenter(); }; });
    var cv = $('covVenue'); if (cv) cv.onchange = function () { CC.covVenue = cv.value; renderCenter(); };
    var sv = $('schedVenue'); if (sv) sv.onchange = function () { CC.pick = sv.value || null; CC.pickFields = []; renderCenter(); };
    var eq = $('evalQ'); if (eq) { eq.oninput = function () { CC.evalQ = eq.value; renderCenter(); var x = $('evalQ'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }; }
    $('centerBody').querySelectorAll('[data-evalassign]').forEach(function (b) { b.onclick = async function () { b.disabled = true; var coach = parseInt(b.getAttribute('data-evalassign'), 10), id = parseInt(b.getAttribute('data-req'), 10); var r = CC.evalReqs.filter(function (x) { return x.id === id; })[0]; var ok = await sb.rpc('may_evaluate', { p_coach: coach, p_purpose: r.purpose }); if (!ok.data) { b.disabled = false; return; } await sb.from('eval_requests').update({ status: 'assigned', coach_person_id: coach, assigned_by: S.me.person_id, assigned_at: new Date().toISOString() }).eq('id', id); CC.evalPick = null; await loadEvals(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-evalpaid]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('eval_requests').update({ paid_at: new Date().toISOString(), paid_note: 'marked settled in the Hub' }).eq('id', parseInt(b.getAttribute('data-evalpaid'), 10)); await loadEvals(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-evaldecline]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('eval_requests').update({ status: 'declined' }).eq('id', parseInt(b.getAttribute('data-evaldecline'), 10)); await loadEvals(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-evaldone]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('eval_requests').update({ status: 'done' }).eq('id', parseInt(b.getAttribute('data-evaldone'), 10)); await loadEvals(); renderCenter(); }; });
    if (CC.tab === 'ceu' && CC.ceuS) {
      var cs2 = CC.ceuS;
      var keep = function () { var g = function (id) { var e2 = $(id); return e2 ? e2.value : null; }; var v; v = g('csDate'); if (v != null) cs2.date = v; v = g('csTitle'); if (v != null) cs2.title = v; v = g('csCat'); if (v != null) cs2.cat = v; v = g('csUnits'); if (v != null) cs2.units = v; v = g('csNotes'); if (v != null) cs2.notes = v; };
      var csq = $('csQ');
      if (csq) {
        var ct2 = null;
        csq.oninput = function () { clearTimeout(ct2); ct2 = setTimeout(async function () { keep(); cs2.q = csq.value.trim(); if (cs2.q.length < 2) { cs2.cand = null; renderCenter(); return; } var r2 = await sb.rpc('ceu_find', { p_q: cs2.q }); cs2.cand = r2.data || []; renderCenter(); var n2 = $('csQ'); if (n2) { n2.focus(); n2.setSelectionRange(n2.value.length, n2.value.length); } }, 350); };
      }
      $('centerBody').querySelectorAll('[data-ceu-sel]').forEach(function (b) { b.onclick = function () { keep(); var id2 = parseInt(b.getAttribute('data-ceu-sel'), 10); var p2 = (cs2.cand || []).filter(function (x) { return x.id === id2; })[0]; if (p2 && !cs2.sel.some(function (x) { return x.id === id2; })) cs2.sel.push(p2); cs2.q = ''; cs2.cand = null; renderCenter(); }; });
      $('centerBody').querySelectorAll('[data-ceu-unsel]').forEach(function (b) { b.onclick = function () { keep(); cs2.sel.splice(parseInt(b.getAttribute('data-ceu-unsel'), 10), 1); renderCenter(); }; });
      var cgo = $('csGo'); if (cgo) cgo.onclick = async function () {
        keep();
        var un2 = parseFloat(cs2.units);
        if (!cs2.title.trim() || !(un2 > 0)) { say('csMsg', t('ceuNeed'), 'bad'); return; }
        if (!cs2.sel.length) { say('csMsg', t('ceuNobody'), 'bad'); return; }
        cgo.disabled = true;
        var r3 = await sb.rpc('ceu_bulk', { p_people: cs2.sel.map(function (x) { return x.id; }), p_date: cs2.date || todayStr(), p_title: cs2.title.trim(), p_category: cs2.cat, p_units: un2, p_notes: cs2.notes.trim() || null });
        var d3 = r3.data || {};
        if (r3.error || !d3.ok) { cgo.disabled = false; say('csMsg', (r3.error && r3.error.message) || t('ceuNeed'), 'bad'); return; }
        CC.ceuS = { date: todayStr(), title: '', cat: 'clinic', units: '', notes: '', q: '', cand: null, sel: [] };
        CC.ceuRecent = null;
        await loadCeuRecent();
        renderCenter();
        say('csMsg', t('ceuSaved').replace('{n}', d3.n), 'ok');
      };
    }
    var cg = $('cgCreate');
    if (cg) cg.onclick = async function () { var nm = ($('cgName').value || '').trim(); if (!nm) return; cg.disabled = true; await sb.from('co90_groups').insert({ org_id: S.me.org_id, season: regSeason(), name: nm }); await loadCo90(); renderCenter(); };
    $('centerBody').querySelectorAll('[data-copick]').forEach(function (b) { b.onclick = function () { var p = b.getAttribute('data-copick').split('|'); CC.coPick = { g: parseInt(p[0], 10), kind: p[1] }; CC.coQ = ''; CC.coHits = []; renderCenter(); var q = $('coQ'); if (q) q.focus(); }; });
    $('centerBody').querySelectorAll('[data-codel]').forEach(function (b) { b.onclick = async function () { var p = b.getAttribute('data-codel').split('|'); b.disabled = true; await sb.from('co90_members').delete().eq('group_id', parseInt(p[0], 10)).eq('person_id', parseInt(p[1], 10)); await loadCo90(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-coretire]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('co90_groups').update({ status: 'retired' }).eq('id', parseInt(b.getAttribute('data-coretire'), 10)); await loadCo90(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-conote]').forEach(function (b) { b.onclick = async function () { var gid = parseInt(b.getAttribute('data-conote'), 10); var ta = $('conote-' + gid); var body = (ta && ta.value || '').trim(); if (!body) return; b.disabled = true; await sb.from('co90_notes').insert({ group_id: gid, org_id: S.me.org_id, author_person_id: S.me.person_id, author_name: S.me.first_name + ' ' + S.me.last_name, body: body }); await loadCo90(); renderCenter(); }; });
    var coQ = $('coQ');
    if (coQ) { coQ.oninput = async function () { CC.coQ = coQ.value; if (CC.coQ.trim().length < 2) return; var r = await sb.rpc('co90_find_person', { p_q: CC.coQ.trim() }); CC.coHits = r.data || []; renderCenter(); var q2 = $('coQ'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }; }
    $('centerBody').querySelectorAll('[data-cohit]').forEach(function (b) { b.onclick = async function () { var pid = parseInt(b.getAttribute('data-cohit'), 10), pk = CC.coPick; if (!pk) return; b.disabled = true;
      if (pk.kind === 'member') await sb.from('co90_members').insert({ group_id: pk.g, person_id: pid, org_id: S.me.org_id });
      else await sb.from('co90_groups').update(pk.kind === 'mentor' ? { mentor_person_id: pid } : { national_person_id: pid }).eq('id', pk.g);
      CC.coPick = null; CC.coHits = []; CC.coQ = ''; await loadCo90(); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-sday]').forEach(function (b) { b.onclick = function () { CC.sdate = shiftDate(CC.sdate, parseInt(b.getAttribute('data-sday'), 10)); CC.pick = null; loadSchedule().then(renderCenter); }; });
    $('centerBody').querySelectorAll('[data-svenue]').forEach(function (b) { b.onclick = function () { CC.pick = b.getAttribute('data-svenue'); CC.pickFields = []; renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-sblock]').forEach(function (b) { b.onclick = function () { CC.block = b.getAttribute('data-sblock'); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-sfield]').forEach(function (b) { b.onclick = function () { var f = b.getAttribute('data-sfield'); var i = CC.pickFields.indexOf(f); if (i >= 0) CC.pickFields.splice(i, 1); else CC.pickFields.push(f); renderCenter(); }; });
    $('centerBody').querySelectorAll('[data-unassign]').forEach(function (b) { b.onclick = async function () { b.disabled = true; await sb.from('coach_assignments').delete().eq('id', parseInt(b.getAttribute('data-unassign'), 10)); await loadSchedule(); renderCenter(); }; });
    var cq = $('coachQ');
    if (cq) {
      var drawPicks = function () {
        var q = cq.value.trim().toLowerCase();
        var list = CC.coaches.filter(function (c) { return !q || (c.first_name + ' ' + c.last_name).toLowerCase().indexOf(q) >= 0; });
        list.sort(function (a, b) { var aa = (CC.avail[String(a.person_id)] || {})[CC.block] ? 0 : 1, bb = (CC.avail[String(b.person_id)] || {})[CC.block] ? 0 : 1; return aa - bb || a.last_name.localeCompare(b.last_name); });
        list = list.slice(0, 14);
        $('coachPicks').innerHTML = list.map(function (c) { var av = (CC.avail[String(c.person_id)] || {})[CC.block]; return '<button class="chip-btn' + (av ? ' avail' : '') + '" data-assign="' + c.person_id + '">' + (av ? '\u2713 ' : '') + esc(c.first_name + ' ' + c.last_name) + (c.coaching_title ? ' <small>' + esc(c.coaching_title) + '</small>' : '') + '</button>'; }).join('');
        $('coachPicks').querySelectorAll('[data-assign]').forEach(function (b) {
          b.onclick = async function () {
            b.disabled = true;
            var r = await sb.from('coach_assignments').insert({ org_id: S.me.org_id, date: CC.sdate, person_id: parseInt(b.getAttribute('data-assign'), 10), venue: CC.pick, block: CC.block, fields: CC.pickFields.slice(), created_by: S.me.person_id });
            if (r.error) { b.disabled = false; return; }
            await loadSchedule(); renderCenter();
          };
        });
      };
      cq.oninput = drawPicks; drawPicks();
    }
    var run = $('aiRun');
    if (run) run.onclick = async function () {
      CC.from = $('aiFrom').value; CC.to = $('aiTo').value;
      run.disabled = true; run.textContent = t('aiRunning');
      try { var j = await post({ action: 'coachDrafts', from: CC.from, to: CC.to }); CC.drafts = j.drafts || []; }
      catch (e) { var m = $('aiMsg'); m.hidden = false; m.className = 'msg bad'; m.textContent = t('aiFailed') + ' ' + (e.message || ''); }
      renderCenter();
    };
    $('centerBody').querySelectorAll('[data-send]').forEach(function (b) {
      b.onclick = async function () {
        var d = CC.drafts[parseInt(b.getAttribute('data-send'), 10)];
        b.disabled = true; b.textContent = t('aiSending');
        try { await post({ action: 'sendCoachEmail', rowNum: d.rowNum, coach: d.coach, email: d.email, text: d.draft }); b.textContent = t('aiSent'); }
        catch (e) { b.disabled = false; b.textContent = t('aiSend') + ' ' + d.coach; }
      };
    });
  }
  function draftsHtml() {
    if (CC.drafts === null) return '';
    if (!CC.drafts.length) return '<div class="card"><div class="hint">' + esc(t('aiNone')) + '</div></div>';
    return CC.drafts.map(function (d, i) {
      return '<div class="card" style="gap:8px"><div><b>' + esc(d.coach) + '</b>' + (d.grade ? ' <span class="pill">' + esc(d.grade) + '</span>' : '') + (d.email ? '' : '<br><span class="hint" style="color:var(--badtext)">' + esc(t('aiNoEmail')) + '</span>') + '</div><div class="draft">' + esc(d.draft || '') + '</div>' + (d.email ? '<button class="btn outline small" data-send="' + i + '">' + esc(t('aiSend')) + ' ' + esc(d.coach) + '</button>' : '') + '</div>';
    }).join('');
  }

  // ── Command Center: operations (the board) ───────────────────────
  var OPS = { tab: 'board', date: '', venue: null, edit: null, games: [], checkins: [], help: [], bulletins: [], alerts: [], sound: false, _lastAttn: null };
  try { OPS.sound = localStorage.getItem('hub-ops-sound') === '1'; } catch (e) {}
  // Two short tones. Needs a tap first (the toggle) so the browser allows audio.
  function opsBeep() {
    try {
      var ac = opsBeep._ac || (opsBeep._ac = new (window.AudioContext || window.webkitAudioContext)());
      [0, 0.22].forEach(function (at, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = i ? 660 : 880; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0.0001, ac.currentTime + at);
        g.gain.exponentialRampToValueAtTime(0.3, ac.currentTime + at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + 0.18);
        o.start(ac.currentTime + at); o.stop(ac.currentTime + at + 0.2);
      });
    } catch (e) {}
  }
  function shiftDate(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return iso.length ? iso.slice(0, 0) + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') : iso; }
  async function loadOps_() {
    if (!OPS.date) OPS.date = todayStr();
    if (OPS.focus == null) { try { OPS.focus = localStorage.getItem('hub-focus') === '1'; } catch (e) { OPS.focus = false; } }
    var r = await Promise.all([
      fetchAll(function () { return sb.from('games').select('game_id,site_id,kickoff,field,age_group,competition,cr,ar1,ar2,fourth,venue,status,game_num,hq_role,hq_staff,home,away').eq('date', OPS.date).not('status', 'in', '(C,X,canceled_no_pay)').order('venue').order('kickoff'); }),
      fetchAll(function () { return sb.from('checkins').select('ref_name,game_id,created_at').eq('date', OPS.date).order('created_at'); }),
      sb.from('emergencies').select('id,src_key,created_at,ref_name,venue,field,reason,status,ack_by').gte('created_at', OPS.date + 'T00:00:00').lte('created_at', OPS.date + 'T23:59:59').order('created_at', { ascending: false }),
      sb.from('announcements').select('id,src_key,created_at,start_date,end_date,venue,event_id,title,body,severity,active,posted_by,on_signin').order('created_at', { ascending: false }).limit(40),
      sb.from('staff_messages').select('id,from_name,to_venue,date,body,created_at').eq('date', OPS.date).order('created_at', { ascending: false }).limit(100),
      sb.from('alerts').select('id,kind,game_id,ref_name,position,game_date,venue,field,kickoff,age_group,detail,status,seen_by').gte('game_date', todayStr()).order('game_date').order('kickoff').limit(300),
      sb.from('late_notices').select('id,game_id,ref_name,venue,field,eta_min,created_at,ack_by,ack_at').eq('date', OPS.date),
      iCan('command_center') ? sb.rpc('unreported_games', { p_days: 7 }) : Promise.resolve({ data: null }),
      (iCan('command_center') || iCan('scheduling')) ? sb.rpc('assignr_pending') : Promise.resolve({ data: null }),
      sb.from('scores').select('game_id,home_score,away_score,status,entered_by,created_at').eq('date', OPS.date).limit(1000),
      iCan('command_center') && !INC_OFF ? sb.from('incidents').select(INC_COLS).order('created_at', { ascending: false }).limit(200) : Promise.resolve({ data: null, error: true })
    ]);
    if (r[10] && incMissing(r[10].error)) INC_OFF = true;
    OPS.inc = (r[10] && !r[10].error && r[10].data) || null;
    if (OPS.inc == null && OPS.tab === 'incidents') OPS.tab = 'board';
    OPS.scores = {}; ((r[9] && r[9].data) || []).forEach(function (x) { OPS.scores[String(x.game_id)] = x; });
    OPS.unreported = r[7] && r[7].data || null;
    OPS.e5 = r[8] && r[8].data || null;
    if (r[0].error) { OPS.error = r[0].error.message || String(r[0].error); return; }   // keep what we have, say why
    OPS.late = r[6].data || [];
    OPS.error = '';
    // The whole day, then the view the chosen assigning group leaves. Every
    // consumer reads OPS.games, so one filter covers the entire screen.
    OPS.gamesAll = r[0].data || [];
    OPS.games = OPS.group ? OPS.gamesAll.filter(function (g) { return g.site_id === OPS.group; }) : OPS.gamesAll;
    OPS.checkins = r[1].data || [];
    OPS.help = r[2].data || [];
    OPS.bulletins = r[3].data || [];
    OPS.msgs = r[4].data || [];
    OPS.alerts = r[5].data || [];
    var namesHere = {}; OPS.games.forEach(function (g) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { if (g[k]) namesHere[g[k]] = 1; }); });
    var nl = Object.keys(namesHere), qs = [];
    for (var i = 0; i < nl.length; i += 200) qs.push(sb.from('observations').select('ref_name').in('ref_name', nl.slice(i, i + 200)).in('cleanup_status', ['approved', 'edited']).limit(1000));
    OPS.seen = {};
    (await Promise.all(qs)).forEach(function (sn) { (sn.data || []).forEach(function (o) { OPS.seen[key(o.ref_name)] = 1; }); });
  }
  function isHQ(g) { return /ref(eree)?\s*hq|site coordinator|standby/i.test(String(g.field || '') + ' ' + String(g.age_group || '')) || (g.hq_role && g.hq_role !== ''); }
  function hqCardHtml(games) {
    var staff = [], seen = {};
    games.filter(isHQ).forEach(function (g) {
      var arr = []; try { arr = JSON.parse(g.hq_staff || '[]'); } catch (e) {}
      if (!arr.length) ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { if (g[k]) arr.push({ name: g[k], posAb: g.hq_role || (/standby/i.test(g.field + ' ' + g.age_group) ? 'Standby' : 'SC') }); });
      arr.forEach(function (p) { if (p.name && !seen[p.name]) { seen[p.name] = 1; staff.push(p); } });
    });
    if (!staff.length) return '';
    return '<div class="hqcard"><div class="disp" style="font-size:22px">' + esc(t('refereeHQ')) + '</div><div class="hint" style="margin-top:4px">' + esc(t('siteStaff')) + '</div><div class="chips" style="margin-top:6px">' + staff.map(function (p) { return '<span class="pill ok">' + esc(p.name) + ' <small>' + esc(p.posAb || '') + '</small></span>'; }).join('') + '</div></div>';
  }
  function searchHtml() {
    return '<div class="pad" style="padding-top:12px"><input id="opsFind" type="search" placeholder="' + esc(t('findRefHere')) + '" value="' + esc(OPS.find || '') + '" style="font:inherit;width:100%;padding:12px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div>';
  }
  function gameState(g) {
    var k = new Date(g.kickoff).getTime(), now = Date.now();
    if (now < k) return 'upcoming';
    if (now < k + 100 * 60000) return 'live';
    return 'done';
  }
  function slotsHtml(games, ins) {
    var find = (OPS.find || '').toLowerCase();
    var slots = {}, order = [];
    games.filter(function (g) { return !isHQ(g); }).forEach(function (g) {
      if (find && !['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return g[k] && g[k].toLowerCase().indexOf(find) >= 0; })) return;
      var k = clock(g.kickoff); if (!slots[k]) { slots[k] = []; order.push(k); }
      slots[k].push(g);
    });
    if (!order.length) return '<div class="card"><div class="hint">' + esc(t('opsNoGames')) + '</div></div>';
    var slotHtml = function (k) {
      var list = slots[k].sort(function (a, b) { return String(a.field).localeCompare(String(b.field), undefined, { numeric: true }); });
      return '<div class="slot"><div class="disp">' + esc(k) + '</div><div class="hint">' + list.length + ' ' + esc(t(list.length === 1 ? 'fieldOne' : 'fieldMany')) + '</div></div><div class="fields">' + list.map(function (g) {
        var open = OPS.edit === String(g.game_id) && !OPS.editForm, st = gameState(g);
        var crew = ['cr', 'ar1', 'ar2', 'fourth'].filter(function (x) { return g[x]; });
        var dots = crew.map(function (x) { var n = g[x]; var tbd = /^(tbd|open|none)$/i.test(n); return '<span class="dot' + (tbd ? ' none' : ins[key(n)] ? ' in' : '') + '"></span>'; }).join('');
        var body = !open ? '' : '<div style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px;display:flex;flex-direction:column;gap:6px">' +
          '<div class="hint">' + esc(g.age_group || '') + (g.game_num ? ', ' + esc(g.game_num) : '') + (g.home ? '. ' + esc(g.home) + ' v ' + esc(g.away || '') : '') + '</div>' +
          crew.map(function (x) { var n = g[x], at = ins[key(n)]; return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span><b' + (OPS.seen && !OPS.seen[key(n)] && !/^(tbd|open|none)$/i.test(n) ? ' style="color:var(--badtext)"' : '') + '>' + refLink(n) + '</b> <span class="hint">' + esc(t('role.' + x)) + '</span></span>' + (at ? '<span class="state in">' + esc(clock(at)) + '</span>' : (iCan('scheduling') || iCan('command_center') ? '<button class="btn outline small" data-checkin="' + esc(n) + '" data-gid="' + esc(g.game_id) + '">' + esc(t('staffCheckin')) + '</button>' : '<span class="state out">' + esc(t('notIn')) + '</span>')) + '</div>'; }).join('') +
          (iCan('scheduling') ? '<button class="btn outline small" data-switch="' + esc(g.game_id) + '">' + esc(t('change')) + '</button>' : '') + '</div>';
        return '<div class="fcard' + (st === 'live' ? ' live' : '') + (open ? ' open' : '') + '" data-fcard="' + esc(g.game_id) + '"><div class="fname">' + esc(g.field || '') + '</div><div class="dots">' + dots + '</div><div class="fstate' + (st === 'live' ? ' live' : '') + '">' + esc(t('state_' + st)) + '</div>' + body + '</div>';
      }).join('') + '</div>';
    };
    // Finished time slots fold away so the live and next ones are at the top.
    var finished = order.filter(function (k) { return slots[k].every(function (g) { return gameState(g) === 'done'; }); });
    var active = order.filter(function (k) { return finished.indexOf(k) < 0; });
    return active.map(slotHtml).join('') + (finished.length ? fold('ops-finished-' + OPS.date, t('finishedSlots'), finished.length, finished.map(slotHtml).join(''), !active.length) : '');
  }
  function inSet() { var s = {}; OPS.checkins.forEach(function (c) { s[key(c.ref_name)] = c.created_at; }); return s; }
  // Needs attention: only the games where something is wrong right now.
  // A crew member not checked in with kickoff inside 45 minutes or the
  // game under way, an open slot, an open Help call, or an open
  // protection alert. Finished games never. Everything green is hidden,
  // so a Site Coordinator at twenty fields sees only the fields to walk to.
  var ATTN_WARN = 30, ATTN_ALERT = 15, ATTN_MINS = 30;
  function lateFor(name, g) { return (OPS.late || []).filter(function (l) { return key(l.ref_name) === key(name) && (String(l.game_id) === String(g.game_id) || l.venue === g.venue); })[0]; }
  function attentionItems(games, ins) {
    var now = Date.now(), out = [];
    var helpByVenue = {}; OPS.help.forEach(function (h) { if (h.status === 'open') (helpByVenue[h.venue] = helpByVenue[h.venue] || []).push(h); });
    games.forEach(function (g) {
      if (isHQ(g) || isCoachSlot(g)) return;
      var st = gameState(g); if (st === 'done') return;
      var k = new Date(g.kickoff).getTime(), minsTo = (k - now) / 60000, soon = st === 'live' || minsTo <= ATTN_WARN, urgent = st === 'live' || minsTo <= ATTN_ALERT;
      var missing = [], open = [], late = [];
      ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (x) { var n = g[x]; if (!n) return; if (/^(tbd|open|none)$/i.test(n)) open.push(t('role.' + x)); else if (!ins[key(n)]) { var l = lateFor(n, g); if (l) late.push({ name: n, role: t('role.' + x), l: l }); else missing.push({ name: n, role: t('role.' + x) }); } });
      var alerts = OPS.alerts.filter(function (a) { return a.status === 'open' && String(a.game_id) === String(g.game_id); });
      var help = (helpByVenue[g.venue] || []).filter(function (h) { return !h.field || key(h.field) === key(g.field); });
      var why = [];
      var nameLink = function (n) { return '<a class="refname" href="#ref/' + encodeURIComponent(n) + '">' + esc(n) + '</a>'; };
      if (soon && missing.length) why.push({ kind: urgent ? 'missing' : 'warn', html: esc(t(urgent ? 'attnMissing' : 'attnWarn').replace('{n}', missing.length)) + ' ' + missing.map(function (m) { return nameLink(m.name) + ' (' + esc(m.role) + ')'; }).join(', ') });
      late.forEach(function (x) { why.push({ kind: x.l.ack_at ? 'late-ok' : 'late', html: esc((x.l.ack_at ? t('attnLateAcked') : t('attnLate')).replace('{n}', x.l.eta_min || '').replace('{t}', clock(x.l.created_at))).replace('{name}', nameLink(x.name)), late: x.l }); });
      if (open.length) why.push({ kind: 'open', text: t('attnOpen') + ' ' + open.join(', ') });
      if (help.length) why.push({ kind: 'help', text: t('attnHelp') + ' ' + help.map(function (h) { return h.reason || ''; }).join(', ') });
      if (alerts.length) why.push({ kind: 'alert', text: t('attnAlert') + ' ' + alerts.map(function (a) { return a.detail || a.kind || ''; }).join('; ') });
      if (why.length) out.push({ g: g, st: st, mins: Math.round(minsTo), why: why, severe: !!(help.length || (urgent && missing.length)) });
    });
    out.sort(function (a, b) { return (b.severe - a.severe) || (new Date(a.g.kickoff) - new Date(b.g.kickoff)); });
    return out;
  }
  function attentionHtml(games, ins, showVenue) {
    var items = attentionItems(games, ins);
    if (!items.length) return '<div class="card" style="border-color:var(--green);text-align:center;gap:4px"><div class="disp" style="font-size:30px;color:var(--green)">' + esc(t('attnClear')) + '</div><div class="hint">' + esc(t('attnClearHint').replace('{m}', ATTN_MINS)) + '</div></div>';
    var glyph = { missing: 'r', help: 'r', alert: 'r', warn: 'y', late: 'y', open: 'y', 'late-ok': '' };
    return '<div class="pad hint" style="padding-top:10px">' + esc(t('attnLead').replace('{n}', items.length).replace('{m}', ATTN_MINS)) + '</div>' + items.map(function (it) {
      var g = it.g;
      var mini = miniMapHtml(g.venue, g.field);
      var main = '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span class="disp" style="font-size:26px">' + esc(clock(g.kickoff)) + '</span><span class="hint">' + (it.st === 'live' ? esc(t('state_live')) : it.mins <= 0 ? '' : esc(t('inMins').replace('{n}', it.mins))) + '</span></div>' +
        '<div><b>' + esc(g.field || '') + '</b>' + (showVenue ? ' <span class="hint">' + esc(g.venue || '') + '</span>' : '') + ' <span class="hint">' + esc(g.age_group || '') + '</span>' + (mini ? '' : ' <a class="chip-btn small" style="text-decoration:none;margin-left:6px" href="#map/' + encodeURIComponent(g.venue || '') + '/' + encodeURIComponent(g.field || '') + '">' + esc(t('map')) + '</a>') + '</div>' +
        it.why.map(function (w) { return '<div class="why ' + w.kind + '"><span class="cardglyph ' + (glyph[w.kind] || '') + '"></span><span>' + (w.html || esc(w.text)) + (w.kind === 'late' ? ' <button class="btn outline small" data-late-ack="' + w.late.id + '">' + esc(t('lateAck')) + '</button>' : '') + '</span></div>'; }).join('');
      return '<div class="card attn' + (it.severe ? ' severe' : '') + '" data-attn="' + esc(g.game_id) + '" data-attn-venue="' + esc(g.venue || '') + '"><div class="attnrow"><div class="attnmain">' + main + '</div>' +
        (mini ? '<a class="mmlink" href="#map/' + encodeURIComponent(g.venue || '') + '/' + encodeURIComponent(g.field || '') + '" aria-label="' + esc(t('map')) + '" onclick="event.stopPropagation()">' + mini + '<span class="mmword">' + esc(t('map')) + '</span></a>' : '') +
        '</div></div>';
    }).join('');
  }
  // Every name on a crew today, this venue first, for the switch form's typeahead.
  function swNames(venue) {
    var here = {}, all = {};
    OPS.games.forEach(function (g) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { var n = g[k]; if (!n || /^(tbd|open|none)$/i.test(n)) return; (g.venue === venue ? here : all)[n] = 1; }); });
    (OPS.checkins || []).forEach(function (c) { if (c.ref_name && !here[c.ref_name]) all[c.ref_name] = 1; });
    return Object.keys(here).sort().concat(Object.keys(all).filter(function (n) { return !here[n]; }).sort());
  }
  // One row per person for the Assignr premium group: approved applications
  // plus certified role qualifiers (176), the higher tier winning for anyone
  // on both, Tier 3 first then by name.
  function premExportRows() {
    var by = {};
    (OPS.prem || []).filter(function (a) { return a.status === 'approved'; }).forEach(function (a) {
      by[a.person_id] = { tier: a.tier_approved || a.tier || 0, name: a.name, email: a.email, ussf_id: a.ussf_id, season: a.season, basis: 'Application' };
    });
    (OPS.premRole || []).filter(function (x) { return x.registered; }).forEach(function (x) {
      var cur = by[x.person_id];
      if (!cur || x.tier > cur.tier) by[x.person_id] = { tier: x.tier, name: x.name, email: x.email, ussf_id: x.ussf_id, season: x.season, basis: 'Role: ' + (x.role || '') };
    });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (x, y) { return (y.tier - x.tier) || String(x.name || '').localeCompare(String(y.name || '')); });
  }
  // ── Incident reports (269, 2026.12.18-h). Filed on incident.html into
  // the database; read here by everyone with the Command Center so a
  // Site Coordinator or the Director of Referee Operations can follow
  // up. A send-off starts with a one game sit out on that team's next
  // game; only a holder of Setup changes it.
  var INC_OFF = false;   // the database has no incident reports yet: stop asking for the rest of this visit
  function incMissing(e) { return !!e && /^(PGRST202|PGRST205|42P01|42883)$/.test(String(e.code || '')); }
  var INC_COLS = 'id,created_at,filed_by_name,game_id,game_date,kickoff,game_num,venue,field,competition,home,away,type,code,person_name,person_num,person_team,team_name,minute,half,narrative,witnesses,extra,status,reviewed_by,reviewed_at,sitout_games,sitout_set_by';
  function incTypeWords(x) { var k = 'incType.' + x.type, w = t(k); return (w === k ? (x.type || '') : w) + (x.code ? ' ' + x.code : ''); }
  function incidentsHtml() {
    var rows = (OPS.inc || []).slice().sort(function (a, b) { return (a.status === 'reviewed') - (b.status === 'reviewed') || String(b.created_at).localeCompare(String(a.created_at)); });
    var canSit = iCan('setup') && !S.me.previewing, canRev = !S.me.previewing;
    if (!rows.length) return '<div class="pad lead" style="padding-top:12px">' + esc(t('incLead')) + '</div><div class="card"><div class="hint">' + esc(t('incNone')) + '</div></div>';
    return '<div class="pad lead" style="padding-top:12px">' + esc(t('incLead')) + '</div>' + rows.map(function (x) {
      var done = x.status === 'reviewed', ex = x.extra && typeof x.extra === 'object' ? x.extra : {};
      var exLines = Object.keys(ex).filter(function (k) { var v = ex[k]; return v !== '' && v != null && v !== false && typeof v !== 'object'; }).map(function (k) { return '<div class="hint"><b>' + esc(k.replace(/_/g, ' ')) + ':</b> ' + esc(ex[k] === true ? t('yes') : String(ex[k])) + '</div>'; }).join('');
      var sit = canSit ? '<label class="hint" for="incSit' + x.id + '" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + esc(t('incSitLabel')) + ' <select id="incSit' + x.id + '" data-inc-sit="' + x.id + '" data-was="' + x.sitout_games + '" style="font:inherit;padding:8px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' + [0, 1, 2, 3, 4, 5].concat(x.sitout_games > 5 ? [x.sitout_games] : []).map(function (n) { return '<option value="' + n + '"' + (n === x.sitout_games ? ' selected' : '') + '>' + esc(n === 0 ? t('incSitNone') : n === 1 ? t('incSitOne') : t('incSitMany').replace('{n}', n)) + '</option>'; }).join('') + '</select></label>'
        : (x.sitout_games > 0 ? '<div class="hint"><b>' + esc(t('incSitLabel')) + '</b> ' + esc(x.sitout_games === 1 ? t('incSitOne') : t('incSitMany').replace('{n}', x.sitout_games)) + '</div>' : '');
      return '<div class="card" style="gap:6px' + (done ? ';opacity:.6' : ';border-color:var(--gold)') + '">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><b>' + esc(incTypeWords(x)) + '</b><span class="hint" style="white-space:nowrap">' + esc(dayShort(todayStr(new Date(x.created_at)))) + '</span></div>' +
        (x.person_name ? '<div><b>' + esc(x.person_name) + '</b>' + (x.person_num ? ' #' + esc(x.person_num) : '') + (x.team_name || x.person_team ? ', ' + esc(x.team_name || x.person_team) : '') + (x.minute ? ', ' + esc(t('incMinute').replace('{m}', x.minute)) : '') + '</div>' : '') +
        '<div class="hint">' + (x.game_id ? esc((x.game_num ? x.game_num + ', ' : '') + (x.home || '') + ' v ' + (x.away || '') + ', ' + [x.venue, x.field].filter(Boolean).join(' ')) + (x.game_date ? ', ' + esc(dayShort(String(x.game_date))) : '') : esc(t('incNoGame'))) + '. ' + esc(t('incFiledBy').replace('{who}', x.filed_by_name || '')) + '</div>' +
        fold('inc' + x.id, t('incRead'), '', '<div class="pad" style="padding-top:8px;padding-bottom:10px"><div style="white-space:pre-wrap">' + esc(x.narrative || '') + '</div>' + (x.witnesses ? '<div class="hint" style="padding-top:8px"><b>' + esc(t('incWitnesses')) + '</b> ' + esc(x.witnesses) + '</div>' : '') + exLines + '</div>', false) +
        (x.team_name || x.sitout_games > 0 ? sit : '') +
        (done ? '<div class="hint">' + esc(t('incReviewedBy').replace('{who}', x.reviewed_by || '')) + '</div>' : '') +
        (canRev ? '<div class="actions no-print" style="padding:4px 0 0"><button class="btn ' + (done ? 'outline' : 'primary') + ' small" data-inc-rev="' + x.id + '" data-to="' + (done ? 'open' : 'reviewed') + '">' + esc(t(done ? 'incReopen' : 'incMarkReviewed')) + '</button></div>' : '') +
        '</div>';
    }).join('') + '<div class="msg" id="incMsg" hidden style="margin:10px 20px 0"></div>';
  }
  function wireIncidents(root) {
    var send = async function (el, id, status, sit) {
      el.disabled = true;
      var r = null; try { r = await sb.rpc('incident_review', { p_id: id, p_status: status, p_sitout: sit, p_note: null }); } catch (e) { r = { error: e }; }
      if (r.error || !(r.data && r.data.ok)) { el.disabled = false; if (el.tagName === 'SELECT' && el.getAttribute('data-was') != null) el.value = el.getAttribute('data-was'); say('incMsg', t('incFail') + (r.error ? ' (' + String(r.error.message || '').slice(0, 120) + ')' : r.data && r.data.err ? ' (' + r.data.err + ')' : ''), 'bad'); return; }
      var q = await sb.from('incidents').select(INC_COLS).order('created_at', { ascending: false }).limit(200);
      if (!q.error) OPS.inc = q.data || [];
      renderOps();
    };
    root.querySelectorAll('[data-inc-rev]').forEach(function (b) { b.onclick = function () { send(b, parseInt(b.getAttribute('data-inc-rev'), 10), b.getAttribute('data-to'), null); }; });
    root.querySelectorAll('[data-inc-sit]').forEach(function (sel) { sel.onchange = function () { send(sel, parseInt(sel.getAttribute('data-inc-sit'), 10), null, parseInt(sel.value, 10)); }; });
  }
  // On the referee's game screen: who sits this game out (from a report
  // on an earlier game of that team), and the reports this person filed
  // on this game. Nothing shows until 269 has run.
  async function gameIncLoad(g) {
    if (INC_OFF) return;
    var r = null;
    try { r = await Promise.all([sb.rpc('game_sitouts', { p_game: g.game_id }), sb.from('incidents').select('id,type,code,person_name,status,created_at').eq('game_id', g.game_id).eq('filed_by', S.me.person_id).order('created_at')]); } catch (e) { return; }
    if ((r[0] && incMissing(r[0].error)) || (r[1] && incMissing(r[1].error))) { INC_OFF = true; return; }
    if (!S.game || String(S.game.game_id) !== String(g.game_id) || !$('gameBody')) return;
    var sit = (r[0] && !r[0].error && r[0].data) || [], mine = (r[1] && !r[1].error && r[1].data) || [];
    var old = $('gameSit'); if (old) old.remove();
    if (sit.length) $('gameBody').insertAdjacentHTML('afterbegin', '<div class="card" id="gameSit" style="gap:6px;border-color:var(--red)"><b>' + esc(t('sitTitle')) + '</b>' + sit.map(function (x) {
      return '<div><b>' + esc(x.person_name || t('sitUnnamed')) + '</b>' + (x.person_num ? ' #' + esc(x.person_num) : '') + ', ' + esc(x.team_name || '') + '<br><span class="hint">' + esc(t('sitFrom').replace('{what}', incTypeWords(x)).replace('{when}', x.from_date ? dayShort(String(x.from_date)) : '')) + (x.games > 1 ? ' ' + esc(t('sitNth').replace('{n}', x.nth).replace('{of}', x.games)) : '') + '</span></div>';
    }).join('') + '<div class="hint">' + esc(t('sitHint')) + '</div></div>');
    var box = $('gameInc'); if (box) box.innerHTML = mine.length ? '<div class="hint" style="margin:8px 24px 0"><b>' + esc(t('incMine')) + '</b>' + mine.map(function (x) { return '<br>' + esc(incTypeWords(x)) + (x.person_name ? ', ' + esc(x.person_name) : '') + '. ' + esc(t(x.status === 'reviewed' ? 'incMineReviewed' : 'incMineFiled')); }).join('') + '</div>' : '';
  }
  // Scores the crews have sent for the day on the board: where a score
  // goes after a referee presses Send, and which finished games have none.
  function scoresCardHtml() {
    var now = Date.now(), sc = OPS.scores || {};
    var gs = (OPS.games || []).filter(function (g) { return !isHQ(g) && !isCoachSlot(g) && new Date(g.kickoff).getTime() < now; });
    if (!gs.length) return '';
    var have = gs.filter(function (g) { var x = sc[String(g.game_id)]; return x && x.home_score != null; }).length;
    return fold('opsscores', t('opsScoresTitle'), have + ' / ' + gs.length, '<div class="pad" style="padding-top:8px;padding-bottom:10px"><div class="hint" style="padding-bottom:8px">' + esc(t('opsScoresHint')) + '</div>' + gs.map(function (g) {
      var x = sc[String(g.game_id)], ok = x && x.home_score != null;
      return '<div class="rowline"><div><b>' + clock(g.kickoff) + ', ' + esc(g.venue || '') + (g.field ? ' ' + esc(fieldShort(g.field)) : '') + '</b><br><span class="hint">' + esc(g.home || '') + ' v ' + esc(g.away || '') + (ok && x.entered_by ? '. ' + esc(x.entered_by) : '') + '</span></div>' +
        (ok ? '<b class="disp" style="font-size:24px;white-space:nowrap">' + esc(x.home_score) + ' : ' + esc(x.away_score) + '</b>' : '<span class="pill" style="white-space:nowrap">' + esc(t('opsScoreNone')) + '</span>') + '</div>';
    }).join('') + '</div>', false);
  }
  function renderOps() {
    var t0 = Date.now();
    try { return renderOps_(); } finally { var ms = Date.now() - t0; if (ms > 400 && !renderOps.told) { renderOps.told = true; logErr('slow board paint ' + ms + ' ms', 'tab ' + OPS.tab + ', games ' + (OPS.games || []).length + ', alerts ' + (OPS.alerts || []).length + ', focus ' + !!OPS.focus + ', nodes ' + (($('opsBody') || {}).getElementsByTagName ? $('opsBody').getElementsByTagName('*').length : 0)); } }
  }
  function renderOps_() {
    // Thumbnails need the venue layouts; fetch once, then repaint.
    if (!MAPS.all) ensureMaps().then(function () { if (location.hash.indexOf('#ops') === 0) renderOps(); });
    var tabs = iCan('people') ? ['board', 'staff', 'protection', 'retain', 'premium', 'bulletins', 'matrix', 'feedback'] : ['board', 'staff', 'protection', 'retain', 'bulletins', 'matrix', 'feedback'];
    // Incident reports (269) sit right after the board; the tab shows only once the database has them.
    if (OPS.inc != null) tabs.splice(1, 0, 'incidents');
    var incOpen = (OPS.inc || []).filter(function (x) { return x.status !== 'reviewed'; }).length;
    var openAlerts = OPS.alerts.filter(function (a) { return a.status === 'open'; }).length, msgCount = (OPS.msgs || []).length;
    var head = '<div class="tabs">' + tabs.map(function (k) { return '<button class="chip-btn' + (OPS.tab === k ? ' on' : '') + '" data-otab="' + k + '">' + esc(t('tab' + k.charAt(0).toUpperCase() + k.slice(1))) + (k === 'protection' && openAlerts ? ' ' + openAlerts : '') + (k === 'staff' && msgCount ? ' ' + msgCount : '') + (k === 'incidents' && incOpen ? ' ' + incOpen : '') + (k === 'premium' ? premBadge() : '') + '</button>'; }).join('') + '</div>';
    // Her A4: filter the whole screen to one assigning group when the day
    // mixes several (a three event weekend). Hidden when only one group plays.
    var SITE_NAMES = { 20901: 'CSA', 21036: 'MLS NEXT', 23484: 'Elite', 23652: 'EAL', 25138: 'WPSL', 90000: 'Hub' };
    var sites = {}; (OPS.gamesAll || []).forEach(function (g) { if (g.site_id != null) sites[g.site_id] = (sites[g.site_id] || 0) + 1; });
    var siteIds = Object.keys(sites).map(Number).sort(function (a, b) { return sites[b] - sites[a]; });
    if (siteIds.length > 1) {
      head += '<div class="chips" style="padding:0 20px 8px"><button class="chip-btn small' + (!OPS.group ? ' on' : '') + '" data-ogroup="">' + esc(t('opsAllGroups')) + '</button>' +
        siteIds.map(function (id) { return '<button class="chip-btn small' + (OPS.group === id ? ' on' : '') + '" data-ogroup="' + id + '">' + esc(SITE_NAMES[id] || String(id)) + ' ' + sites[id] + '</button>'; }).join('') + '</div>';
    }
    var body = '';
    if (OPS.tab === 'board') {
      var ins = inSet(), venues = {};
      // Referee HQ and coach slots are staff, not games: they count on the
      // Staff tab, never in a venue's game or crew numbers.
      var realGames = 0;
      OPS.games.forEach(function (g) {
        var v = venues[g.venue] = venues[g.venue] || { name: g.venue, games: 0, slots: 0, in: 0, help: 0 };
        if (isHQ(g) || isCoachSlot(g)) return;
        v.games++; realGames++;
        ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (k) { if (g[k]) { v.slots++; if (ins[key(g[k])]) v.in++; } });
      });
      OPS.help.forEach(function (h) { if (h.status === 'open' && venues[h.venue]) venues[h.venue].help++; });
      var vlist = Object.keys(venues).sort().map(function (k) { return venues[k]; });
      var totIn = 0, totSlots = 0; vlist.forEach(function (v) { totIn += v.in; totSlots += v.slots; });
      var open = OPS.help.filter(function (h) { return h.status === 'open'; }).length;
      var un = OPS.unreported;
      var unCard = (un && un.total) ? fold('unrep', t('unrepTitle'), un.total, '<div class="hint">' + esc(t('unrepHint')) + '</div>' + (un.rows || []).map(function (u) { return '<div class="rowline"><div><b>' + esc(dayShort(u.date)) + ', ' + esc(u.venue || '') + '</b><br><span class="hint">' + esc(u.competition || '') + '</span></div><span class="pill bad">' + u.missing + '</span></div>'; }).join('')) : '';
      // E5: Hub edits to Assignr games wait here until someone confirms they
      // were typed into Assignr too. The API is read-only; hands are the sync.
      var e5Card = (OPS.e5 && OPS.e5.length) ? fold('e5', t('e5Title'), OPS.e5.length, '<div class="hint">' + esc(t('e5Hint')) + '</div>' + OPS.e5.map(function (g) {
        var crew = ['cr', 'ar1', 'ar2', 'fourth'].map(function (k) { return g[k]; }).filter(Boolean).join(', ');
        return '<div class="rowline"><div><b>' + esc(dayShort(g.date)) + ', ' + clock(g.kickoff) + ', ' + esc(g.venue || '') + (g.field ? ' ' + esc(g.field) : '') + '</b>' + (String(g.status || '') === 'C' ? ' <span class="pill bad">' + esc(t('asgCanceledBadge')) + '</span>' : '') + '<br><span class="hint">' + esc(g.game_num || '') + (g.competition ? ', ' + esc(g.competition) : '') + (crew ? '. ' + esc(crew) : '') + (g.edited_at ? '. ' + esc(t('e5Edited')) + ' ' + esc(ago(g.edited_at)) : '') + '</span></div><button class="btn outline small" data-e5="' + g.game_id + '">' + esc(t('e5Mark')) + '</button></div>';
      }).join('')) : '';
      body = (OPS.error ? '<div class="msg bad" style="margin:10px 20px 0">' + esc(t('loadFailed')) + ' ' + esc(OPS.error) + '</div>' : '') + '<div class="datebar"><button class="iconbtn" data-day="-1" aria-label="Previous day">&#8249;</button><div class="d">' + esc(dayLong(OPS.date)) + '</div><button class="iconbtn" data-day="1" aria-label="Next day">&#8250;</button></div>' +
        '<div class="stats" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><b>' + vlist.length + '</b><i>' + esc(t('stVenues')) + '</i></div><div class="stat"><b>' + realGames + '</b><i>' + esc(t('stGames')) + '</i></div><div class="stat green"><b>' + totIn + '</b><i>' + esc(t('stCheckedIn')) + ' / ' + totSlots + '</i></div><div class="stat' + (open ? ' red' : '') + '"><b>' + open + '</b><i>' + esc(t('stHelpOpen')) + '</i></div></div>';
      var attnCount = vlist.length ? attentionItems(OPS.games, ins).length : 0;
      if (vlist.length) {
        // A new item needing attention can ring the tablet at Referee HQ.
        if (OPS.sound && OPS._lastAttn != null && attnCount > OPS._lastAttn) opsBeep();
        OPS._lastAttn = attnCount;
        body += '<div class="pad" style="padding-top:12px"><div class="chips"><button class="chip-btn' + (OPS.focus ? ' on' : '') + '" data-focus="1">' + esc(t('attnTab')) + (attnCount ? ' ' + attnCount : '') + '</button><button class="chip-btn' + (!OPS.focus ? ' on' : '') + '" data-focus="0">' + esc(t('attnAll')) + '</button><button class="chip-btn' + (OPS.sound ? ' on' : '') + '" id="opsSnd">\uD83D\uDD14 ' + esc(t(OPS.sound ? 'opsSndOn' : 'opsSndOff')) + '</button></div></div>';
      }
      if (!vlist.length) body += '<div class="card"><div class="hint">' + esc(t('noGamesDay')) + '</div></div>';
      else if (OPS.focus) body += attentionHtml(OPS.venue ? OPS.games.filter(function (g) { return g.venue === OPS.venue; }) : OPS.games, ins, !OPS.venue) + (OPS.venue ? '<div class="pad" style="padding-top:12px"><button class="btn outline small" data-venue="">' + esc(t('allVenues')) + '</button></div>' : '');
      else if (!OPS.venue && vlist.length > 4) {
        body += '<div class="pad" style="padding-top:12px"><select id="opsVenueSel" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('allVenuesPick')) + '</option>' + vlist.map(function (v) { return '<option value="' + esc(v.name) + '">' + esc(v.name) + ' (' + v.in + '/' + v.slots + (v.help ? ', ' + v.help + ' ' + esc(t('helpOpenAt')) : '') + ')</option>'; }).join('') + '</select></div>' +
          vlist.map(function (v) {
            return '<a class="venue" href="#" data-venue="' + esc(v.name) + '"><div class="t">' + esc(v.name) + '</div><div class="m"><span>' + v.games + ' ' + esc(t('stGames')) + '</span><span class="in">' + v.in + ' / ' + v.slots + ' ' + esc(t('stCheckedIn')) + '</span>' + (v.help ? '<span class="help">' + v.help + ' ' + esc(t('helpOpenAt')) + '</span>' : '') + '</div></a>';
          }).join('');
      }
      else if (!OPS.venue) {
        body += vlist.map(function (v) {
          return '<a class="venue" href="#" data-venue="' + esc(v.name) + '"><div class="t">' + esc(v.name) + '</div><div class="m"><span>' + v.games + ' ' + esc(t('stGames')) + '</span><span class="in">' + v.in + ' / ' + v.slots + ' ' + esc(t('stCheckedIn')) + '</span>' + (v.help ? '<span class="help">' + v.help + ' ' + esc(t('helpOpenAt')) + '</span>' : '') + '</div></a>';
        }).join('');
      } else {
        var games = OPS.games.filter(function (g) { return g.venue === OPS.venue; });
        var helps = OPS.help.filter(function (h) { return h.venue === OPS.venue; });
        body += '<div class="pad" style="padding-top:12px;display:flex;gap:8px"><button class="btn outline small" data-venue="">' + esc(t('allVenues')) + '</button><a class="btn outline small" href="#map/' + encodeURIComponent(OPS.venue) + '/">' + esc(t('map')) + '</a></div><div class="disp h2">' + esc(OPS.venue) + '</div>' +
          (helps.length ? helps.map(function (h) { return '<div class="card" style="border-color:' + (h.status === 'open' ? 'var(--red)' : 'var(--line)') + '"><b>' + esc(h.reason || '') + '</b><div class="hint">' + esc(h.ref_name || '') + ', ' + esc(h.field || '') + ', ' + esc(clock(h.created_at)) + (h.status !== 'open' ? ', ' + esc(h.status) + (h.ack_by ? ' ' + esc(h.ack_by) : '') : '') + '</div>' + (h.status === 'open' && iCan('scheduling') ? '<div class="actions" style="padding:0"><button class="btn outline small" data-ack="enroute" data-key="' + h.id + '">' + esc(t('ackEnroute')) + '</button><button class="btn go small" data-ack="handled" data-key="' + h.id + '">' + esc(t('ackHandled')) + '</button></div>' : (h.status === 'open' ? '<div class="hint" style="color:var(--badtext)">' + esc(t('ackInOld')) + '</div>' : '')) + '</div>'; }).join('') : '') +
          hqCardHtml(games) + searchHtml() + slotsHtml(games, ins) +
          '<div class="list" style="display:' + (OPS.editForm ? '' : 'none') + '">' + games.filter(function (g) { return !OPS.editForm || String(g.game_id) === String(OPS.edit); }).map(function (g) {
            var crew = ['cr', 'ar1', 'ar2', 'fourth'].filter(function (k) { return g[k]; }).map(function (k) { var at = ins[key(g[k])]; return '<span class="' + (at ? 'in' : 'out') + '">' + esc(g[k]) + (at ? ' ' + esc(clock(at)) : (iCan('scheduling') || iCan('command_center') ? ' <button class="linkbtn" style="display:inline;min-height:0;padding:0 4px;color:var(--green);text-decoration:underline" data-checkin="' + esc(g[k]) + '" data-gid="' + esc(g.game_id) + '">' + esc(t('staffCheckin')) + '</button>' : '')) + '</span>'; }).join(', ');
            var edit = OPS.edit === String(g.game_id);
            var warn = OPS.alerts.filter(function (a) { return a.status === 'open' && String(a.game_id) === String(g.game_id); });
            var form = !edit ? '' : '<div class="card" style="margin:8px 0 0;gap:8px">' +
              '<datalist id="swNames">' + swNames(g.venue).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>' +
              ['cr', 'ar1', 'ar2', 'fourth'].map(function (k) { return '<label class="hint" for="sw-' + k + '">' + esc(t('role.' + k)) + '</label><input id="sw-' + k + '" list="swNames" autocomplete="off" value="' + esc(g[k] || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; }).join('') +
              '<label class="hint" for="sw-field">' + esc(t('fieldLabel')) + '</label><input id="sw-field" value="' + esc(g.field || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
              '<div class="actions" style="padding:0"><button class="btn primary" data-save-switch="' + esc(g.game_id) + '">' + esc(t('saveChanges')) + '</button><button class="btn outline" data-cancel-switch="1">' + esc(t('neverMind')) + '</button></div><div class="msg bad" id="sw-msg" hidden></div></div>';
            return '<div class="item" style="flex-direction:column;align-items:stretch;gap:2px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div class="when"><div class="disp">' + esc(clock(g.kickoff)) + '</div><div class="sub">' + esc(g.field || '') + ', ' + esc(g.age_group || '') + (g.game_num ? ', ' + esc(g.game_num) : '') + '</div></div>' + (iCan('scheduling') && !edit ? '<button class="linkbtn" data-switch="' + esc(g.game_id) + '">' + esc(t('change')) + '</button>' : '') + '</div><div class="crewline">' + crew + '</div>' + (warn.length ? '<div class="hint" style="color:#8A6A00;font-weight:700">' + esc(t('alertOnGame').replace('{n}', warn.length)) + '</div>' : '') + form + '</div>';
          }).join('') + '</div>';
      }
          body += scoresCardHtml() + unCard + e5Card;
    } else if (OPS.tab === 'staff') {
      var venuesToday = {}; OPS.games.forEach(function (g) { if (g.venue) venuesToday[g.venue] = 1; });
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('staffLead2')) + '</div>' +
        '<div class="card" style="gap:8px"><select id="smTo" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('smAll')) + '</option>' + Object.keys(venuesToday).sort().map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + '</option>'; }).join('') + '</select>' +
        '<textarea id="smBody" placeholder="' + esc(t('smPlaceholder')) + '" style="min-height:90px"></textarea><button class="btn primary" id="smSend">' + esc(t('smSend')) + '</button><div class="msg" id="smMsg" hidden></div></div>' +
        ((OPS.msgs || []).length ? (OPS.msgs || []).map(function (m) { return '<div class="card" style="gap:4px"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(m.from_name || '') + '</b><span class="hint">' + esc(clock(m.created_at)) + '</span></div><div class="hint">' + esc(m.to_venue ? t('smToVenue') + ' ' + m.to_venue : t('smAll')) + '</div><div style="font-size:16px;line-height:1.45">' + esc(m.body) + '</div></div>'; }).join('') : '<div class="card"><div class="hint">' + esc(t('smNone')) + '</div></div>');
    } else if (OPS.tab === 'protection') {
      var open = OPS.alerts.filter(function (a) { return a.status === 'open'; }), seen = OPS.alerts.filter(function (a) { return a.status !== 'open'; });
      var row = function (a) {
        var d = a.detail || {};
        return '<div class="card" style="gap:6px;border-color:' + (a.status === 'open' ? 'var(--gold)' : 'var(--line)') + '"><div style="display:flex;justify-content:space-between;gap:8px"><div><b>' + refLink(a.ref_name) + '</b> <span class="hint">' + esc(t('role.' + (a.position || 'cr'))) + '</span><br><span class="hint">' + esc(a.age_group) + ', ' + esc(dayLong(a.game_date)) + ', ' + esc(clock(a.kickoff)) + ', ' + esc(a.venue || '') + (a.field ? ', ' + esc(a.field) : '') + '</span></div>' + (a.status !== 'open' ? '<span class="pill">' + esc(t('alert' + a.status.charAt(0).toUpperCase() + a.status.slice(1))) + (a.seen_by ? ' ' + esc(a.seen_by) : '') + '</span>' : '') + '</div>' +
          '<div style="font-size:15px">' + esc(t('alertAgeMsg').replace('{group}', d.group_age >= 99 ? t('adult') : 'U' + d.group_age).replace('{age}', d.referee_age)) + '</div>' +
          (a.status === 'open' ? '<div class="actions" style="padding:0"><button class="btn outline small" data-alert="seen" data-id="' + a.id + '">' + esc(t('alertSeenBtn')) + '</button><button class="btn outline small" data-alert="dismissed" data-id="' + a.id + '">' + esc(t('alertDismissBtn')) + '</button></div>' : '') + '</div>';
      };
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('protectionLead')) + '</div><div class="pad" style="padding-top:10px"><button class="btn outline small" id="alertRefresh">' + esc(t('alertRefresh')) + '</button></div>' +
        '<div class="disp h2">' + esc(t('alertsOpen')) + ' ' + open.length + '</div>' + (open.length ? open.map(row).join('') : '<div class="card"><div class="hint">' + esc(t('noneHere')) + '</div></div>') +
        (seen.length ? '<div class="disp h2">' + esc(t('alertsHandled')) + '</div>' + seen.slice(0, 20).map(row).join('') : '');
    } else if (OPS.tab === 'retain') {
      var never = CC.cov.filter(function (r) { return r.notes === 0 && r.games >= 3; }).slice(0, 40);
      var cut = iso(new Date(Date.now() - 30 * 86400000));
      var quiet = CC.cov.filter(function (r) { return r.last_game && r.last_game < cut && !r.next_game; }).sort(function (a, b) { return b.games - a.games; }).slice(0, 40);
      var rows = function (list) { return list.length ? list.map(function (r) { return '<div class="rowline"><div><b>' + refLink(r.name) + '</b><br><span class="hint">' + esc(t('lastGame')) + ' ' + esc(r.last_game ? dayLong(r.last_game) : '') + (r.next_game ? '. <b>' + esc(t('refNext')) + '</b> ' + esc(dayLong(r.next_game)) + ', ' + esc(r.next_venue || '') : '') + '</span></div><div class="n">' + r.games + '</div></div>'; }).join('') : '<div class="hint">' + esc(t('noneHere')) + '</div>'; };
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('retainLead')) + '</div><div class="disp h2">' + esc(t('retainNever')) + '</div><div class="pad">' + rows(never) + '</div><div class="disp h2">' + esc(t('retainQuiet')) + '</div><div class="pad">' + rows(quiet) + '</div>';
    } else if (OPS.tab === 'matrix') {
      // Her accountability table: officials carried per league and age
      // group. Required counts join in once the crew worksheet is back.
      var mx = OPS.mx;
      var mr = OPS.mxRange || 'season';
      OPS.mxOpen = OPS.mxOpen || {};
      // One row per league, age groups folded inside. A Req typed on the
      // league row sets every age group under it in one write; expand to
      // override a single age group where the format differs.
      var cell9 = 'padding:6px;text-align:right';
      var reqInp = function (attrs, val, ph) { return '<input type="number" min="0" max="4" inputmode="numeric" value="' + (val == null ? '' : val) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + ' ' + attrs + ' style="width:46px;font:inherit;padding:6px;border:1px solid var(--muted);border-radius:6px;background:var(--surface);color:var(--ink);text-align:right">'; };
      var groups = {};
      (mx || []).forEach(function (r2) { var k = r2.competition || ''; (groups[k] = groups[k] || []).push(r2); });
      var gk = Object.keys(groups).map(function (k) {
        var rows = groups[k], tot = { games: 0, with3: 0, with2: 0, with1: 0, with0: 0, short: 0, reqs: {}, anyReq: false };
        rows.forEach(function (r2) { tot.games += +r2.games; tot.with3 += +r2.with3; tot.with2 += +r2.with2; tot.with1 += +r2.with1; tot.with0 += +r2.with0; if (r2.required != null) { tot.anyReq = true; tot.short += +r2.short; } tot.reqs[r2.required == null ? 'x' : r2.required] = 1; });
        var rk = Object.keys(tot.reqs);
        tot.oneReq = rk.length === 1 && rk[0] !== 'x' ? Number(rk[0]) : null;
        tot.mixed = rk.length > 1;
        return { comp: k, rows: rows, tot: tot };
      }).sort(function (a, b) { return (b.tot.anyReq ? b.tot.short : b.tot.with0) - (a.tot.anyReq ? a.tot.short : a.tot.with0) || b.tot.games - a.tot.games; });
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('mxLead')) + '</div>' +
        '<div class="chips pad" style="padding-top:8px">' + [['season', 'mxSeason'], ['30', 'mx30']].map(function (p2) { return '<button class="chip-btn small' + (mr === p2[0] ? ' on' : '') + '" data-mxrange="' + p2[0] + '">' + esc(t(p2[1])) + '</button>'; }).join('') + '</div>' +
        (mx == null ? '<div class="pad hint">' + esc(t('loadingReview')) + '</div>' :
         !gk.length ? '<div class="card"><div class="hint">' + esc(t('mxNone')) + '</div></div>' :
         '<div class="pad" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr><th style="padding:6px;text-align:left">' + esc(t('mxLeague')) + '</th><th style="' + cell9 + '">' + esc(t('mxGames')) + '</th><th style="' + cell9 + '">3</th><th style="' + cell9 + '">2</th><th style="' + cell9 + '">1</th><th style="' + cell9 + ';color:var(--badtext)">0</th><th style="' + cell9 + '">' + esc(t('mxReq')) + '</th><th style="' + cell9 + ';color:var(--badtext)">' + esc(t('mxShort')) + '</th></tr></thead><tbody>' +
         gk.map(function (g3) {
           var open = !!OPS.mxOpen[g3.comp], tt = g3.tot;
           var lead = '<tr style="border-top:2px solid var(--line);cursor:pointer" data-mxfold="' + esc(g3.comp) + '"><td style="padding:8px 6px"><b>' + (open ? '\u2212' : '+') + ' ' + esc(g3.comp || '?') + '</b> <span class="hint">' + g3.rows.length + '</span></td>' +
             '<td style="' + cell9 + ';font-weight:700">' + tt.games + '</td><td style="' + cell9 + '">' + tt.with3 + '</td><td style="' + cell9 + '">' + tt.with2 + '</td><td style="' + cell9 + ';color:var(--goldtext)">' + tt.with1 + '</td><td style="' + cell9 + ';font-weight:800;color:' + (tt.with0 > 0 ? 'var(--badtext)' : 'var(--muted)') + '">' + tt.with0 + '</td>' +
             '<td style="' + cell9 + '">' + reqInp('data-mxreqall data-comp="' + esc(g3.comp) + '"', tt.oneReq, tt.mixed ? t('mxMixed') : '') + '</td>' +
             '<td style="' + cell9 + ';font-weight:800;color:' + (tt.anyReq && tt.short > 0 ? 'var(--badtext)' : 'var(--muted)') + '">' + (tt.anyReq ? tt.short : '') + '</td></tr>';
           var kids = open ? g3.rows.map(function (r2) {
             return '<tr style="border-top:1px solid var(--line)"><td style="padding:6px 6px 6px 22px"><span class="hint">' + esc(r2.age_group || '?') + '</span></td><td style="' + cell9 + '">' + r2.games + '</td><td style="' + cell9 + '">' + r2.with3 + '</td><td style="' + cell9 + '">' + r2.with2 + '</td><td style="' + cell9 + ';color:var(--goldtext)">' + r2.with1 + '</td><td style="' + cell9 + ';font-weight:800;color:' + (r2.with0 > 0 ? 'var(--badtext)' : 'var(--muted)') + '">' + r2.with0 + '</td>' +
               '<td style="' + cell9 + '">' + reqInp('data-mxreq data-comp="' + esc(r2.competition || '') + '" data-age="' + esc(r2.age_group || '') + '"', r2.required) + '</td>' +
               '<td style="' + cell9 + ';font-weight:800;color:' + (r2.short > 0 ? 'var(--badtext)' : 'var(--muted)') + '">' + (r2.required == null ? '' : r2.short) + '</td></tr>';
           }).join('') : '';
           return lead + kids;
         }).join('') + '</tbody></table></div>' +
         '<div class="pad hint">' + esc(t('mxReqHint2')) + '</div><div class="msg" id="mxMsg" hidden style="margin:0 20px"></div>');
    } else if (OPS.tab === 'incidents') {
      body = incidentsHtml();
    } else if (OPS.tab === 'feedback') {
      var fb = OPS.fb;
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('fbReadLead')) + '</div>' +
        (fb == null ? '<div class="pad hint">' + esc(t('loadingReview')) + '</div>' :
         !fb.length ? '<div class="card"><div class="hint">' + esc(t('fbNone')) + '</div></div>' :
         fb.map(function (x) { return '<div class="card" style="gap:6px' + (x.done_at ? ';opacity:.55' : '') + '"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(x.name || '') + '</b><span class="hint">' + esc(dayShort(String(x.created_at).slice(0, 10))) + ', ' + esc(x.screen || '') + '</span></div><div>' + esc(x.body || '') + '</div>' + (x.done_at ? '<div class="hint">' + esc(t('fbDoneBy').replace('{by}', x.done_by || '')) + '</div>' : '<div class="actions" style="padding:0"><button class="btn outline small" data-fbdone="' + x.id + '">' + esc(t('fbDone')) + '</button></div>') + '</div>'; }).join(''));
    } else if (OPS.tab === 'premium') {
      var pq = OPS.prem;
      var chk = function (c) { if (!c) return ''; return (('registered' in c) ? (c.registered ? '✓ ' : '✗ ') + esc(t('premRegShort')) + ' · ' : '') + esc(t('premCenters').replace('{n}', c.centers || 0)) + (c.drl ? ' · DRL' : '') + (c.advanced ? ' · ' + esc(t('premAdvanced')) : '') + (c.fitness_date ? ' · ' + esc(t('premFitPass')) + ' ' + esc(dayShort(c.fitness_date)) : '') + ' · ' + esc(t('premEvals').replace('{n}', c.evals || 0)); };
      var approvedN = (pq || []).filter(function (a) { return a.status === 'approved'; }).length;
      var pr = OPS.premRole || [];
      var prOk = pr.filter(function (x) { return x.registered; }), prWait = pr.filter(function (x) { return !x.registered; });
      var exportN = premExportRows().length;
      var roleCard = function (x) { return '<div class="card" style="gap:4px"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + refLink(x.name || '') + '</b><span class="pill ok">' + esc(t('premTier').replace('{n}', x.tier)) + '</span></div><div class="hint">' + esc(x.role || '') + '</div></div>'; };
      var roleSec = OPS.premRole == null ? '' :
        '<div class="pad" style="padding-bottom:0"><b>' + esc(t('premRoleHead')) + '</b></div><div class="pad hint" style="padding-top:4px">' + esc(t('premRoleLead')) + '</div>' +
        (!pr.length ? '<div class="pad hint">' + esc(t('premRoleNone')) + '</div>' :
          '<div class="pad">' + prOk.map(roleCard).join('') + '</div>' +
          (prWait.length ? fold('prem-role-wait', t('premRoleWait').replace('{s}', (prWait[0] && prWait[0].season) || ''), prWait.length, prWait.map(roleCard).join(''), false) : ''));
      var premCard = function (a) {
           var edu = (a.education || []).map(function (e) { return '<div class="hint">• ' + esc(e.text || '') + '</div>'; }).join('');
           return '<div class="card" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + refLink(a.name || '') + '</b><span class="pill' + (a.status === 'approved' ? ' ok' : a.status === 'denied' ? ' bad' : '') + '">' + esc(t('premTier').replace('{n}', a.status === 'approved' && a.tier_approved ? a.tier_approved : a.tier)) + ' · ' + esc(t('premSt.' + a.status)) + '</span></div>' +
             '<div class="hint">' + chk(a.check) + '</div>' + edu +
             (a.dg_note ? '<div class="hint"><b>' + esc(t('premDg')) + ':</b> ' + esc(a.dg_note) + '</div>' : '') +
             (a.note ? '<div class="hint"><b>' + esc(t('premOpsNote')) + ':</b> ' + esc(a.note) + '</div>' : '') +
             (a.status === 'submitted' ? '<div class="chips no-print"><button class="chip-btn small" data-prem-ok="' + a.id + '" data-tier="' + a.tier + '">' + esc(t('premApprove')) + '</button><button class="chip-btn small" data-prem-no="' + a.id + '">' + esc(t('premDeny')) + '</button></div>' : '') + '</div>';
      };
      var premWait = (pq || []).filter(function (a) { return a.status === 'submitted'; }), premRest = (pq || []).filter(function (a) { return a.status !== 'submitted'; });
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('premQueueLead')) + '</div>' +
        (pq == null ? '<div class="pad hint">' + esc(t('loadingReview')) + '</div>' : '') +
        (premWait.length ? '<div class="pad" style="padding-bottom:0"><b>' + esc(t('premWaitHead').replace('{n}', premWait.length)) + '</b>' + premWait.map(premCard).join('') + '</div>' : '') +
        (exportN ? '<div class="pad no-print" style="padding-top:0"><button class="btn outline small" id="premCsv">' + esc(prOk.length ? t('premExportAll').replace('{n}', exportN) : t('premExport').replace('{n}', exportN)) + '</button></div>' : '') +
        roleSec +
        '<div class="pad">' +
        (pq == null || premWait.length ? '' : !pq.length ? '<div class="hint">' + esc(t('noneHere')) + '</div>' : '') +
        (premRest.length && premWait.length ? '<b>' + esc(t('premDecidedHead')) + '</b>' : '') +
        premRest.map(premCard).join('') + '</div>';
      if (pq != null && pq.length && !premRest.length) body = body.slice(0, body.lastIndexOf('<div class="pad">'));
    } else {
      var today = todayStr();
      body = '<div class="pad lead" style="padding-top:12px">' + esc(t('bulletinsLead')) + '</div>' +
        '<div class="card" style="gap:10px"><b>' + esc(t('newBulletin')) + '</b><label class="hint" for="bulTitle">' + esc(t('bulTitle')) + '</label><input id="bulTitle" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><label class="hint" for="bulBody">' + esc(t('bulBody')) + '</label><textarea id="bulBody" style="min-height:90px"></textarea>' +
        '<div class="grid2"><div><label class="hint" for="bulFrom">' + esc(t('bulFrom')) + '</label><input id="bulFrom" type="date" value="' + today + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div><div><label class="hint" for="bulTo">' + esc(t('bulTo')) + '</label><input id="bulTo" type="date" value="' + today + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div></div>' +
        '<button class="btn primary" id="bulPost">' + esc(t('bulPost')) + '</button><div class="msg" id="bulMsg" hidden></div></div>' +
        (function () { var past = [], now = []; OPS.bulletins.forEach(function (b) { var over = !b.active || (b.end_date && b.end_date < today); (over ? past : now).push(b); }); return now.map(bulCard).join('') + (past.length ? fold('bul-past', t('pastBulletins'), past.length, past.map(bulCard).join(''), false) : ''); })();
    }
    function bulCard(b) {
          var today = todayStr();
          var state = !b.active ? 'over' : (b.end_date && b.end_date < today) ? 'over' : (b.start_date && b.start_date > today) ? 'future' : 'live';
          return '<div class="card" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(b.title || '') + '</b><span class="pill' + (state === 'live' ? ' ok' : '') + '">' + esc(t(state === 'live' ? 'bulletinLive' : state === 'future' ? 'bulletinFuture' : 'bulletinOver')) + '</span></div><div style="font-size:15px">' + esc(b.body || '') + '</div><div class="hint">' + esc(b.start_date || '') + (b.end_date && b.end_date !== b.start_date ? ' to ' + esc(b.end_date) : '') + (b.venue ? ', ' + esc(b.venue) : '') + (b.posted_by ? ', ' + esc(b.posted_by) : '') + '</div>' + (b.active && state !== 'over' ? '<div class="chips no-print"><button class="chip-btn small' + (b.on_signin ? ' on' : '') + '" data-bul-signin="' + b.id + '|' + (b.on_signin ? 0 : 1) + '">' + esc(t('bulSignin')) + '</button><button class="btn outline small" data-clear="' + b.id + '">' + esc(t('bulClear')) + '</button></div>' : '') + '</div>';
    }
    $('opsBody').innerHTML = head + body;
    $('opsBody').querySelectorAll('[data-otab]').forEach(function (b) { b.onclick = function () { OPS.tab = b.getAttribute('data-otab'); if (OPS.tab === 'retain' && !CC.cov.length) { loadCenter().then(renderOps); return; } if (OPS.tab === 'premium' && OPS.prem == null) { renderOps(); sb.rpc('premium_queue').then(function (r) { OPS.prem = r.data || []; renderOps(); }); sb.rpc('premium_role_qualifiers').then(function (r) { OPS.premRole = r.data || []; renderOps(); }, function () { OPS.premRole = []; renderOps(); }); return; } if (OPS.tab === 'matrix' && OPS.mx == null) { renderOps(); loadMatrix(); return; } if (OPS.tab === 'feedback' && OPS.fb == null) { renderOps(); sb.from('feedback').select('id,name,screen,body,created_at,done_at,done_by').order('created_at', { ascending: false }).limit(60).then(function (r) { OPS.fb = r.data || []; renderOps(); }); return; } renderOps(); }; });
    function loadMatrix() {
      var mr = OPS.mxRange || 'season';
      var from = mr === '30' ? new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10) : todayStr().slice(0, 4) + '-01-01';
      sb.rpc('scheduling_matrix', { p_from: from, p_to: todayStr() }).then(function (r) { OPS.mx = r.data || []; renderOps(); }, function () { OPS.mx = []; renderOps(); });
    }
    $('opsBody').querySelectorAll('[data-mxrange]').forEach(function (b) { b.onclick = function () { OPS.mxRange = b.getAttribute('data-mxrange'); OPS.mx = null; renderOps(); loadMatrix(); }; });
    $('opsBody').querySelectorAll('[data-mxfold]').forEach(function (r4) { r4.onclick = function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-mxreqall')) return; var k = r4.getAttribute('data-mxfold'); OPS.mxOpen = OPS.mxOpen || {}; OPS.mxOpen[k] = !OPS.mxOpen[k]; renderOps(); }; });
    $('opsBody').querySelectorAll('[data-mxreqall]').forEach(function (inp) { inp.onclick = function (e) { e.stopPropagation(); }; inp.onchange = async function () {
      var v = inp.value === '' ? null : parseInt(inp.value, 10);
      if (v == null) return;
      var comp = inp.getAttribute('data-comp');
      var by = S.me.first_name + ' ' + S.me.last_name;
      var rows = (OPS.mx || []).filter(function (r5) { return (r5.competition || '') === comp; }).map(function (r5) { return { org_id: S.me.org_id, competition: comp, age_group: r5.age_group || '', required: v, set_by: by, updated_at: new Date().toISOString() }; });
      var r = await sb.from('crew_requirements').upsert(rows, { onConflict: 'org_id,competition,age_group' });
      if (r.error) { say('mxMsg', r.error.message, 'bad'); return; }
      OPS.mx = null; loadMatrix();
    }; });
    $('opsBody').querySelectorAll('[data-mxreq]:not([data-mxreqall])').forEach(function (inp) { inp.onchange = async function () {
      var v = inp.value === '' ? null : parseInt(inp.value, 10);
      var comp = inp.getAttribute('data-comp'), age = inp.getAttribute('data-age');
      var by = S.me.first_name + ' ' + S.me.last_name;
      var r = v == null
        ? await sb.from('crew_requirements').delete().eq('org_id', S.me.org_id).eq('competition', comp).eq('age_group', age)
        : await sb.from('crew_requirements').upsert({ org_id: S.me.org_id, competition: comp, age_group: age, required: v, set_by: by, updated_at: new Date().toISOString() }, { onConflict: 'org_id,competition,age_group' });
      if (r.error) { say('mxMsg', r.error.message, 'bad'); return; }
      OPS.mx = null; loadMatrix();
    }; });
    wireIncidents($('opsBody'));
    $('opsBody').querySelectorAll('[data-fbdone]').forEach(function (b) { b.onclick = async function () { b.disabled = true; var r = await sb.from('feedback').update({ done_at: new Date().toISOString(), done_by: S.me.first_name + ' ' + S.me.last_name }).eq('id', parseInt(b.getAttribute('data-fbdone'), 10)); if (r.error) { b.disabled = false; return; } OPS.fb = null; sb.from('feedback').select('id,name,screen,body,created_at,done_at,done_by').order('created_at', { ascending: false }).limit(60).then(function (r2) { OPS.fb = r2.data || []; renderOps(); }); }; });
    // The approved list in Assignr's working shape: one row per referee with
    // the tier that was approved, for the premium pay group work before March 1.
    var pcsv = $('premCsv'); if (pcsv) pcsv.onclick = function () {
      var rows = premExportRows();
      var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      var csv = 'Tier,Premium per match,Name,Email,USSF ID,Basis\n' + rows.map(function (a) {
        var tn = a.tier;
        return [tn, tn === 1 ? '$5.00' : tn === 2 ? '$7.50' : tn === 3 ? '$10.00' : '', a.name || '', a.email || '', a.ussf_id || '', a.basis].map(q).join(',');
      }).join('\n') + '\n';
      var season = (rows[0] && rows[0].season) || '';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' }));
      aEl.download = 'premium-pay-' + (season || 'approved') + '-assignr.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 2000);
    };
    $('opsBody').querySelectorAll('[data-prem-ok]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var r = await sb.from('premium_apps').update({ status: 'approved', tier_approved: parseInt(b.getAttribute('data-tier'), 10), reviewed_by: S.me.person_id, reviewed_at: new Date().toISOString(), emailed_at: null }).eq('id', parseInt(b.getAttribute('data-prem-ok'), 10));
      if (r.error) { b.disabled = false; window.alert(r.error.message); return; }
      var q = await sb.rpc('premium_queue'); OPS.prem = q.data || []; renderOps();
    }; });
    $('opsBody').querySelectorAll('[data-prem-no]').forEach(function (b) { b.onclick = async function () {
      var why = window.prompt(t('premDenyWhy')); if (why === null) return;
      b.disabled = true;
      var r = await sb.from('premium_apps').update({ status: 'denied', note: why.trim() || null, reviewed_by: S.me.person_id, reviewed_at: new Date().toISOString(), emailed_at: null }).eq('id', parseInt(b.getAttribute('data-prem-no'), 10));
      if (r.error) { b.disabled = false; window.alert(r.error.message); return; }
      var q = await sb.rpc('premium_queue'); OPS.prem = q.data || []; renderOps();
    }; });
    $('opsBody').querySelectorAll('[data-day]').forEach(function (b) { b.onclick = function () { OPS.date = shiftDate(OPS.date, parseInt(b.getAttribute('data-day'), 10)); OPS.venue = null; loadOps().then(renderOps); }; });
    $('opsBody').querySelectorAll('[data-focus]').forEach(function (b) { b.onclick = function () { OPS.focus = b.getAttribute('data-focus') === '1'; try { localStorage.setItem('hub-focus', OPS.focus ? '1' : '0'); } catch (e) {} renderOps(); }; });
    $('opsBody').querySelectorAll('[data-bul-signin]').forEach(function (b) { b.onclick = async function () {
      var p = b.getAttribute('data-bul-signin').split('|'), id = parseInt(p[0], 10), on = p[1] === '1';
      b.disabled = true;
      var r = await sb.rpc('bulletin_signin', { p_id: id, p_on: on });
      if (r.error || r.data !== true) { b.disabled = false; return; }
      (OPS.bulletins || []).forEach(function (x) { if (x.id === id) x.on_signin = on; });
      renderOps();
    }; });
    $('opsBody').querySelectorAll('[data-ogroup]').forEach(function (b) { b.onclick = function () {
      var v = b.getAttribute('data-ogroup');
      OPS.group = v ? parseInt(v, 10) : null;
      OPS.games = OPS.group ? (OPS.gamesAll || []).filter(function (g) { return g.site_id === OPS.group; }) : (OPS.gamesAll || []);
      OPS.venue = ''; OPS._lastAttn = null;
      renderOps();
    }; });
    $('opsBody').querySelectorAll('[data-e5]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true;
      var r = await sb.rpc('assignr_mark', { p_game: parseInt(b.getAttribute('data-e5'), 10) });
      if (r.error || r.data !== true) { b.disabled = false; return; }
      OPS.e5 = (OPS.e5 || []).filter(function (g) { return String(g.game_id) !== b.getAttribute('data-e5'); });
      renderOps();
    }; });
    var osd = $('opsSnd'); if (osd) osd.onclick = function () {
      OPS.sound = !OPS.sound;
      try { localStorage.setItem('hub-ops-sound', OPS.sound ? '1' : '0'); } catch (e) {}
      if (OPS.sound) opsBeep();
      renderOps();
    };
    $('opsBody').querySelectorAll('[data-late-ack]').forEach(function (b) { b.onclick = async function (e) { e.stopPropagation(); b.disabled = true; var r = await sb.from('late_notices').update({ ack_by: S.me.first_name + ' ' + S.me.last_name, ack_at: new Date().toISOString() }).eq('id', parseInt(b.getAttribute('data-late-ack'), 10)); if (r.error) { b.disabled = false; return; } loadOps().then(renderOps); }; });
    $('opsBody').querySelectorAll('[data-attn] a.refname').forEach(function (a) { a.onclick = function () { REF.venue = a.closest('[data-attn]').getAttribute('data-attn-venue'); REF.from = '#ops'; }; });
    $('opsBody').querySelectorAll('[data-attn]').forEach(function (b) { b.onclick = function (e) { if (e.target.closest && e.target.closest('a,button')) return; OPS.focus = false; OPS.venue = b.getAttribute('data-attn-venue') || null; OPS.edit = b.getAttribute('data-attn'); OPS.editForm = false; renderOps(); var el = $('opsBody').querySelector('[data-fcard="' + OPS.edit + '"]'); if (el) el.scrollIntoView({ block: 'center' }); }; });
    $('opsBody').querySelectorAll('[data-venue]').forEach(function (b) { b.onclick = function (e) { e.preventDefault(); OPS.venue = b.getAttribute('data-venue') || null; OPS.edit = null; renderOps(); window.scrollTo(0, 0); }; });
    var ovs = $('opsVenueSel'); if (ovs) ovs.onchange = function () { OPS.venue = ovs.value || null; OPS.edit = null; renderOps(); window.scrollTo(0, 0); };
    $('opsBody').querySelectorAll('[data-fcard]').forEach(function (c) { c.onclick = function (e) { if (e.target.closest && e.target.closest('button')) return; var id = c.getAttribute('data-fcard'); OPS.edit = OPS.edit === id ? null : id; OPS.editForm = false; renderOps(); }; });
    var of = $('opsFind'); if (of) { of.oninput = function () { OPS.find = of.value; clearTimeout(OPS.findT); OPS.findT = setTimeout(function () { renderOps(); var x = $('opsFind'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 250); }; }
    $('opsBody').querySelectorAll('[data-switch]').forEach(function (b) { b.onclick = function () { OPS.edit = b.getAttribute('data-switch'); OPS.editForm = true; renderOps(); }; });
    $('opsBody').querySelectorAll('[data-cancel-switch]').forEach(function (b) { b.onclick = function () { OPS.edit = null; OPS.editForm = false; renderOps(); }; });
    $('opsBody').querySelectorAll('[data-save-switch]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-save-switch'), g = OPS.games.filter(function (x) { return String(x.game_id) === id; })[0];
        if (!g) return;
        b.disabled = true; b.textContent = t('saving');
        var crew = { CR: $('sw-cr') ? $('sw-cr').value.trim() : '', AR1: $('sw-ar1') ? $('sw-ar1').value.trim() : '', AR2: $('sw-ar2') ? $('sw-ar2').value.trim() : '', FOURTH: $('sw-fourth') ? $('sw-fourth').value.trim() : '' };
        var field = $('sw-field').value.trim();
        try {
          // Database-first (129): one transaction writes the switch log and
          // the game row; edited = true keeps the sync off and feeds the
          // Enter in Assignr fold. The office email retired with the sheet.
          var changed = ['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return (g[k] || '') !== crew[k.toUpperCase()]; });
          if (changed) {
            var r1 = await sb.rpc('crew_switch', { p_game: g.game_id, p_crew: crew, p_reason: '', p_notes: '' });
            if (r1.error || !(r1.data && r1.data.ok)) throw new Error(r1.error ? r1.error.message : (r1.data && r1.data.err) || 'refused');
          }
          if (field && field !== (g.field || '')) {
            var r2 = await sb.rpc('move_field', { p_game: g.game_id, p_field: field, p_reason: '' });
            if (r2.error || !(r2.data && r2.data.ok)) throw new Error(r2.error ? r2.error.message : (r2.data && r2.data.err) || 'refused');
          }
          OPS.edit = null; OPS.editForm = false; await loadOps(); renderOps();
        } catch (e) { b.disabled = false; b.textContent = t('saveChanges'); var m = $('sw-msg'); if (m) { m.hidden = false; m.textContent = t('reviewFailed') + ' ' + (e.message || ''); } }
      };
    });
    var sms = $('smSend');
    if (sms) sms.onclick = async function () {
      var text = $('smBody').value.trim(); if (!text) return;
      sms.disabled = true;
      var r = await sb.from('staff_messages').insert({ org_id: S.me.org_id, from_person: S.me.person_id, from_name: S.me.first_name + ' ' + S.me.last_name, to_venue: $('smTo').value || null, date: OPS.date, body: text });
      if (r.error) { sms.disabled = false; say('smMsg', r.error.message, 'bad'); return; }
      await loadOps(); renderOps();
    };
    var ar = $('alertRefresh');
    if (ar) ar.onclick = async function () { ar.disabled = true; await sb.rpc('refresh_protection_alerts', { days_ahead: 14 }); await loadOps(); renderOps(); };
    $('opsBody').querySelectorAll('[data-alert]').forEach(function (b) {
      b.onclick = async function () { b.disabled = true; var r = await sb.rpc('mark_alert', { p_id: parseInt(b.getAttribute('data-id'), 10), p_status: b.getAttribute('data-alert') }); if (r.error) { b.disabled = false; return; } await loadOps(); renderOps(); };
    });
    $('opsBody').querySelectorAll('[data-checkin]').forEach(function (b) {
      b.onclick = async function () {
        var name = b.getAttribute('data-checkin'), g = OPS.games.filter(function (x) { return String(x.game_id) === b.getAttribute('data-gid'); })[0];
        if (!g) return;
        b.disabled = true; b.textContent = t('checkingIn');
        // Straight to the database, like the referee's own tap. The old
        // sheet route surfaced the check-in only when the mirror ran.
        try {
          var hr = await sb.rpc('staff_checkin', { p_game: g.game_id, p_name: name });
          if (hr.error || !hr.data) throw new Error(hr.error ? hr.error.message : 'refused');
          await loadOps(); renderOps();
        } catch (e) {
          b.disabled = false; b.textContent = t('staffCheckinFailed');
          setTimeout(function () { b.textContent = t('staffCheckin'); }, 2500);
        }
      };
    });
    $('opsBody').querySelectorAll('[data-ack]').forEach(function (b) {
      b.onclick = async function () {
        var eid = parseInt(b.getAttribute('data-key'), 10);
        b.disabled = true;
        try {
          var ar = await sb.rpc('emergency_ack', { p_id: eid, p_status: b.getAttribute('data-ack') });
          if (ar.error || !(ar.data && ar.data.ok)) throw new Error(ar.error ? ar.error.message : 'refused');
          await loadOps(); renderOps();
        } catch (e) { b.disabled = false; }
      };
    });
    var postBtn = $('bulPost');
    if (postBtn) postBtn.onclick = async function () {
      var title = $('bulTitle').value.trim(), text = $('bulBody').value.trim();
      if (!title && !text) return;
      postBtn.disabled = true; postBtn.textContent = t('bulPosting');
      try {
        var pr = await sb.rpc('post_bulletin', { p_title: title, p_body: text, p_start: $('bulFrom').value, p_end: $('bulTo').value, p_severity: 'info' });
        if (pr.error || !(pr.data && pr.data.ok)) throw new Error(pr.error ? pr.error.message : (pr.data && pr.data.err) || 'refused');
        await loadOps(); renderOps();
        var m = $('bulMsg'); if (m) { m.hidden = false; m.className = 'msg good'; m.textContent = t('bulPosted'); }
      } catch (e) { postBtn.disabled = false; postBtn.textContent = t('bulPost'); var mm = $('bulMsg'); mm.hidden = false; mm.className = 'msg bad'; mm.textContent = t('reviewFailed') + ' ' + (e.message || ''); }
    };
    $('opsBody').querySelectorAll('[data-clear]').forEach(function (b) {
      b.onclick = async function () {
        var bid = parseInt(b.getAttribute('data-clear'), 10);
        b.disabled = true;
        try {
          var cr = await sb.rpc('clear_bulletin', { p_id: bid });
          if (cr.error || !(cr.data && cr.data.ok)) throw new Error(cr.error ? cr.error.message : 'refused');
          await loadOps(); renderOps();
        } catch (e) { b.disabled = false; }
      };
    });
  }

  // ── People: titles on a person's card ────────────────────────────
  var PP = { q: '', results: [], person: null, held: [], catalog: [], timer: null };
  async function loadCatalog() {
    if (PP.catalog.length) return;
    var r = await sb.from('titles').select('code,label,family,rank,from_license').order('family').order('rank', { ascending: false });
    PP.catalog = r.data || [];
  }
  function canEmail() { return iCan('private') || iCan('setup'); }
  async function searchPeople(q) {
    PP.q = q;
    if (q.length < 2) { PP.results = []; renderPeople(); return; }
    var parts = q.split(/\s+/).filter(Boolean);
    // No date of birth here: the search only needs to know who is under
    // 18, and the birth date itself belongs behind Private details (192).
    var query = sb.from('people').select('id,first_name,last_name,city,ussf_id').limit(20);
    // Josh finds Joshua, Duhl Josh finds Joshua Duhl, mid-name pieces match.
    var tok = function (v) { return String(v).replace(/[,()]/g, ' ').trim(); };
    if (parts.length >= 2) {
      var a0 = tok(parts[0]), b0 = tok(parts.slice(1).join(' '));
      query = query.or('and(first_name.ilike.' + a0 + '*,last_name.ilike.' + b0 + '*),and(first_name.ilike.' + b0 + '*,last_name.ilike.' + a0 + '*)');
    } else {
      var t0 = tok(parts[0]);
      query = query.or('last_name.ilike.*' + t0 + '*,first_name.ilike.*' + t0 + '*');
    }
    busy(true); var r = await query.order('last_name').order('first_name'); busy(false);
    if (PP.q !== q) return;
    PP.results = r.data || [];
    // Who is a minor, as a yes or no. No birth date is ever read here.
    var pids = PP.results.map(function (x) { return x.id; });
    if (pids.length) {
      var mr = await sb.rpc('people_minors', { p_ids: pids }), kids = null;
      if (!mr.error && mr.data) kids = mr.data;
      else { var ag = await sb.from('people_age').select('person_id,green_badge').in('person_id', pids); if (!ag.error) kids = (ag.data || []).filter(function (x) { return x.green_badge; }).map(function (x) { return x.person_id; }); }
      if (kids) { var gm = {}; kids.forEach(function (x) { gm[String(x)] = true; }); PP.results.forEach(function (x) { x.minor = !!gm[String(x.id)]; }); }
      // Someone who keeps their details private: no email (284).
      var kr = await sb.rpc('people_kept_private', { p_ids: pids });
      if (!kr.error && Array.isArray(kr.data)) PP.results.forEach(function (x) { x.kept = kr.data.map(String).indexOf(String(x.id)) >= 0; });
      // Emails come back only for those who may see them (283).
      if (canEmail()) {
        var er = await sb.rpc('people_emails', { p_ids: pids }), el = er.error ? null : er.data;
        if (!el) { er = await sb.from('people').select('id,email').in('id', pids); el = er.data; }
        var em = {}; (el || []).forEach(function (x) { em[String(x.id)] = x.email; }); PP.results.forEach(function (x) { x.email = em[String(x.id)] || ''; });
      }
      // The grade on each card (203). A database without it just shows no grade.
      var gr = await sb.rpc('people_grades', { p_ids: pids });
      if (gr && !gr.error) { var gg = {}; (gr.data || []).forEach(function (x) { gg[String(x.person_id)] = x; }); PP.results.forEach(function (x) { var y = gg[String(x.id)]; x.grade = y ? y.grade + (y.season ? ' ' + y.season : '') : ''; }); }
      if (PP.q !== q) return;
    }
    renderPeople();
  }
  // Areas for the open person, tolerant of a database without 192.
  async function loadAreas(personId) {
    PP.areas = null;
    if (!iCan('people')) return;
    try {
      var x = await Promise.all([sb.rpc('area_list', { p_person: personId }), PP.areaOpts ? Promise.resolve({ data: PP.areaOpts }) : sb.rpc('area_options')]);
      if (!x[0].error && !x[1].error && x[1].data) { PP.areas = x[0].data || []; PP.areaOpts = x[1].data; }
    } catch (e) { PP.areas = null; }
  }
  async function openPerson(id) {
    var p = PP.results.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!p) return;
    PP.person = p;
    var r = await sb.from('person_titles').select('title_code,source').eq('person_id', p.id);
    PP.held = r.data || [];
    try { var aw = await sb.from('awards').select('id,code,label,season').eq('person_id', p.id).order('season', { ascending: false }); PP.awards = aw.data || []; } catch (e) { PP.awards = []; }
    try { var al = await sb.rpc('list_emails', { p_person: p.id }); PP.aliases = al.data || []; } catch (e2) { PP.aliases = []; }
    try { var ce = await sb.rpc('person_certs', { p_person: p.id }); PP.certs = ce.data || null; } catch (e3) { PP.certs = null; }
    PP.writer = null;
    await loadAreas(p.id);
    if (iCan('review')) { try { var wr = await sb.rpc('writer_ok_get', { p_person: p.id }); PP.writer = wr.data || null; } catch (e4) { PP.writer = null; } }
    await loadCatalog();
    // The card belongs under the tapped name, not at the bottom of a
    // long result list.
    var card = personCardHome(), row = $('peopleResults').querySelector('[data-person="' + p.id + '"]');
    if (card && row) row.insertAdjacentElement('afterend', card);
    renderPerson();
  }
  function renderPeople() {
    var pcHome = $('peopleResults');
    var pcNode = $('personCard');
    if (pcNode && pcNode.parentElement !== pcHome.parentElement) { pcNode.innerHTML = ''; pcHome.insertAdjacentElement('afterend', pcNode); }
    $('peopleResults').innerHTML = PP.q.length < 2 ? '' : (PP.results.length ? '<div class="list">' + PP.results.map(function (p) {
      return '<a class="item" href="#" data-person="' + p.id + '"><div><b>' + esc(p.first_name + ' ' + p.last_name) + '</b><br><span class="hint">' + esc([p.city, p.grade, idTail(p.ussf_id)].filter(Boolean).join(' · ')) + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
    }).join('') + '</div>' : '<div class="card"><div class="hint">' + esc(t('noMatch')) + '</div></div>' + addPersonHtml(PP.q));
    var ap = $('addPersonBtn');
    if (ap) ap.onclick = async function () {
      var f = $('apFirst').value.trim(), l = $('apLast').value.trim(), e = $('apEmail').value.trim(), c = $('apCity').value.trim();
      if (!f || !l) { say('apMsg', t('addPersonNeed'), 'bad'); return; }
      ap.disabled = true; busy(true);
      var r = await sb.rpc('add_person', { p_first: f, p_last: l, p_email: e, p_city: c });
      busy(false);
      if (r.error) { ap.disabled = false; say('apMsg', r.error.message, 'bad'); return; }
      PP.results = [{ id: r.data, first_name: f, last_name: l, city: c }];
      PP.q = f + ' ' + l; $('peopleQ').value = PP.q;
      renderPeople(); openPerson(r.data);
    };
    $('peopleResults').querySelectorAll('[data-person]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); if (LINK.pick) { linkTo(parseInt(a.getAttribute('data-person'), 10), null); PP.q = ''; $('peopleQ').value = ''; return; } openPerson(a.getAttribute('data-person')); }; });
  }
  function addPersonHtml(q) {
    if (!iCan('people')) return '';
    var parts = (q || '').split(/\s+/).filter(Boolean), first = parts.length > 1 ? parts[0] : '', last = parts.length > 1 ? parts.slice(1).join(' ') : (parts[0] || '');
    var inp = function (id, v, ph, type) { return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(v) + '" placeholder="' + esc(ph) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    return '<div class="card" style="gap:8px"><b>' + esc(t('addPerson')) + '</b><div class="hint">' + esc(t('addPersonHint')) + '</div><div class="grid2">' + inp('apFirst', first, t('firstName')) + inp('apLast', last, t('lastName')) + '</div>' + inp('apEmail', '', t('emailLabel'), 'email') + inp('apCity', '', t('cityLabel')) + '<button class="btn outline" id="addPersonBtn">' + esc(t('addPersonGo')) + '</button><div class="msg" id="apMsg" hidden></div></div>';
  }
  // Every certification the Learning Center import holds for this person,
  // current first, each with its date, and the import's own date so nobody
  // mistakes a stale import for a lapse (177).
  // The Evaluation Writer switch (181): shown to reviewers on anyone who
  // can run evaluations. Reviewers always have the Writer, so their own
  // card says so and offers no switch.
  function writerHtml(w) {
    if (!w || !w.evaluates) return '';
    var line = w.reviewer ? t('wrReviewer') : w.ok ? t('wrOn').replace('{by}', w.by || '').replace('{d}', w.at ? dayShort(String(w.at).slice(0, 10)) : '') : t('wrOff');
    return '<div><div class="hint" style="font-weight:700">' + esc(t('wrTitle')) + '</div>' +
      '<div class="rowline"><div>' + esc(line) + '<div class="hint">' + esc(t('wrCounts').replace('{w}', w.written || 0).replace('{a}', w.approved || 0)) + '</div></div>' +
      (w.reviewer ? '' : '<button class="btn ' + (w.ok ? 'outline' : 'primary') + ' small" id="wrToggle">' + esc(w.ok ? t('wrTurnOff') : t('wrTurnOn')) + '</button>') + '</div></div>';
  }
  function certsHtml(c) {
    if (!c || !c.certs) return '';
    var row = function (x) {
      var when = x.current ? (x.expires ? t('certValidTo').replace('{d}', dayShort(x.expires)) : t('certSeason').replace('{s}', x.season || '')) :
        (x.expires ? t('certLapsed').replace('{d}', dayShort(x.expires)) : t('certSeason').replace('{s}', x.season || ''));
      return '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line)"><span>' + esc(x.license || '') + '<br><span class="hint">' + esc(when) + '</span></span><span class="pill' + (x.current ? ' ok' : ' bad') + '">' + esc(t(x.current ? 'certCurrent' : 'certExpired')) + '</span></div>';
    };
    return '<div><div class="hint" style="font-weight:700">' + esc(t('certTitle')) + '</div>' +
      (c.certs.length ? c.certs.map(row).join('') : '<div class="hint">' + esc(t('noneYet')) + '</div>') +
      (c.as_of ? '<div class="hint" style="margin-top:4px">' + esc(t('certAsOf').replace('{d}', dayShort(c.as_of))) + '</div>' : '') + '</div>';
  }
  // The person card lives after the results list, but an open card is
  // moved under the tapped row inside that list. Before the list is
  // rewritten the card is brought home, or made again if a rewrite took it.
  function personCardHome() {
    var ph = $('peopleResults'), c = $('personCard');
    if (!ph) return c;
    if (!c) { c = document.createElement('div'); c.id = 'personCard'; }
    if (c.previousElementSibling !== ph) ph.insertAdjacentElement('afterend', c);
    return c;
  }
  function renderPerson() {
    if (!$('personCard') && !personCardHome()) return;
    var p = PP.person; if (!p) { $('personCard').innerHTML = ''; return; }
    var byCode = {}; PP.catalog.forEach(function (c) { byCode[c.code] = c; });
    var lc = PP.held.filter(function (h) { return h.source !== 'manual'; }), co = PP.held.filter(function (h) { return h.source === 'manual'; });
    var givable = PP.catalog.filter(function (c) { return !c.from_license.length && !co.some(function (h) { return h.title_code === c.code; }); });
    var minor = !!p.minor;
    $('personCard').innerHTML = '<div class="card" style="gap:10px"><div><div class="disp" style="font-size:32px">' + esc(p.first_name + ' ' + p.last_name) + '</div><div class="hint">' + [esc(p.city || ''), minor ? esc(t('greenBadge')) : ''].filter(Boolean).join(', ') + '</div></div>' +
      certsHtml(PP.certs) +
      writerHtml(PP.writer) +
      (p.kept == null || !canEmail() ? (p.kept ? '<div class="hint">' + esc(t('keepShown')) + '</div>' : '') : '<div><div class="hint" style="font-weight:700">' + esc(t('keepStaff')) + '</div><div class="hint">' + esc(t(p.kept ? 'keepShown' : 'keepStaffHint')) + '</div><button class="btn outline small" id="ppKeep" style="margin-top:6px">' + esc(t(p.kept ? 'keepTurnOff' : 'keepTurnOn')) + '</button></div>') +
      (p.kept ? '' : privHtml('pp')) +
      areasHtml(PP.areas, PP.areaOpts) +
      '<div><div class="hint" style="font-weight:700">' + esc(t('lcTitles')) + '</div><div>' + (lc.length ? lc.map(function (h) { return '<span class="pill" style="margin:4px 4px 0 0">' + esc(byCode[h.title_code] ? byCode[h.title_code].label : h.title_code) + '</span>'; }).join('') : '<span class="hint">' + esc(t('noneYet')) + '</span>') + '</div></div>' +
      '<div><div class="hint" style="font-weight:700">' + esc(t('coTitles')) + '</div><div>' + (co.length ? co.map(function (h) { return '<span class="pill ok" style="margin:4px 4px 0 0">' + esc(byCode[h.title_code] ? byCode[h.title_code].label : h.title_code) + ' <button class="linkbtn" style="display:inline;min-height:0;padding:0 0 0 6px;color:inherit" data-take="' + esc(h.title_code) + '">' + esc(t('remove')) + '</button></span>'; }).join('') : '<span class="hint">' + esc(t('noneYet')) + '</span>') + '</div></div>' +
      '<div><div class="hint" style="font-weight:700">' + esc(t('addTitle')) + '</div><div class="chips" style="margin-top:6px">' + givable.map(function (c) { return '<button class="chip-btn" data-give="' + esc(c.code) + '">' + esc(c.label) + '</button>'; }).join('') + '</div></div>' +
      '<div><div class="hint" style="font-weight:700">' + esc(t('awTitle')) + '</div><div>' +
        ((PP.awards || []).length ? PP.awards.map(function (a) { return '<span class="pill ok" style="margin:4px 4px 0 0">' + esc(awLabel(a)) + ' ' + esc(String(a.season)) + ' <button class="linkbtn" style="display:inline;min-height:0;padding:0 0 0 6px;color:inherit" data-awtake="' + a.id + '">' + esc(t('remove')) + '</button></span>'; }).join('') : '<span class="hint">' + esc(t('noneYet')) + '</span>') + '</div>' +
        '<div class="go" style="margin-top:6px"><select id="awCode" style="font:inherit;flex:1;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
          ['roy_youth', 'roy_adult', 'larry_smith', 'custom'].map(function (c) { return '<option value="' + c + '">' + esc(t('aw.' + c)) + '</option>'; }).join('') + '</select>' +
        '<input id="awYear" type="number" value="' + new Date().getFullYear() + '" style="font:inherit;width:84px;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink);text-align:center">' +
        '<button class="btn outline" id="awGive">' + esc(t('awGiveBtn')) + '</button></div>' +
        '<input id="awLabel" placeholder="' + esc(t('awLabelPh')) + '" hidden style="font:inherit;width:100%;margin-top:6px;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"></div>' +
      (!canEmail() ? '' :
      '<div><div class="hint" style="font-weight:700">' + esc(t('signinHelp')) + '</div><div class="go" style="margin-top:6px"><input id="ppEmail" type="email" value="' + esc(p.email || '') + '" placeholder="' + esc(t('emailLabel')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline" id="ppEmailSave">' + esc(t('save')) + '</button></div>' +
        (iCan('setup') ? '<button class="btn outline small" id="ppCode" style="margin-top:8px">' + esc(t('signinCodeBtn')) + '</button><div id="ppCodeBox"></div>' : '') + '</div>' +
      '<div><div class="hint" style="font-weight:700">' + esc(t('aliasTitle')) + '</div><div class="hint">' + esc(t('aliasLead')) + '</div><div>' +
        ((PP.aliases || []).length ? PP.aliases.map(function (a) { return '<span class="pill" style="margin:4px 4px 0 0">' + esc(a.email) + ' <button class="linkbtn" style="display:inline;min-height:0;padding:0 0 0 6px;color:inherit" data-altake="' + a.id + '">' + esc(t('remove')) + '</button></span>'; }).join('') : '<span class="hint">' + esc(t('noneYet')) + '</span>') + '</div>' +
        '<div class="go" style="margin-top:6px"><input id="ppAliasEmail" type="email" placeholder="' + esc(t('aliasPh')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline" id="ppAliasAdd">' + esc(t('aliasAdd')) + '</button></div></div>') +
      '<div class="msg" id="ppMsg" hidden></div></div>';
    wirePriv($('personCard'), 'pp', p.id);
    var pk = $('ppKeep'); if (pk) pk.onclick = async function () {
      if (p.kept && !window.confirm(t('keepStaffOff'))) return;
      pk.disabled = true;
      var r = await sb.rpc('person_privacy_set', { p_person: p.id, p_on: !p.kept });
      if (r.error || typeof r.data !== 'boolean') { pk.disabled = false; say('ppMsg', t('keepFail'), 'bad'); return; }
      p.kept = r.data; if (p.kept) { p.email = ''; }
      await openPerson(p.id); say('ppMsg', t(p.kept ? 'keepOnTitle' : 'keepOffDone'), 'good');
    };
    if (PP.areas && PP.areaOpts) wireAreas(p.id, PP.areaOpts, async function () { await loadAreas(p.id); renderPerson(); });
    var wrT = $('wrToggle'); if (wrT) wrT.onclick = async function () {
      var on = !(PP.writer && PP.writer.ok);
      if (!window.confirm(on ? t('wrConfirmOn') : t('wrConfirmOff'))) return;
      wrT.disabled = true;
      var rr = await sb.rpc('set_writer_ok', { p_person: PP.person.id, p_ok: on });
      if (rr.error || rr.data !== 'ok') { wrT.disabled = false; window.alert((rr.error && rr.error.message) || rr.data || 'error'); return; }
      try { PP.writer = (await sb.rpc('writer_ok_get', { p_person: PP.person.id })).data || null; } catch (e5) {}
      renderPerson();
    };
    $('personCard').querySelectorAll('[data-give]').forEach(function (b) { b.onclick = async function () { b.disabled = true; var r = await sb.rpc('give_title', { p_person: p.id, p_code: b.getAttribute('data-give') }); if (r.error) { say('ppMsg', r.error.message, 'bad'); b.disabled = false; return; } await openPerson(p.id); say('ppMsg', t('titleGiven') + ': ' + b.textContent, 'good'); }; });
    var awSel = $('awCode'), awGv = $('awGive');
    if (awSel) awSel.onchange = function () { $('awLabel').hidden = awSel.value !== 'custom'; };
    if (awGv) awGv.onclick = async function () {
      awGv.disabled = true;
      var r = await sb.rpc('give_award', { p_person: p.id, p_code: awSel.value, p_season: parseInt($('awYear').value, 10) || new Date().getFullYear(), p_label: $('awLabel').value.trim() || null });
      if (r.error) { say('ppMsg', r.error.message, 'bad'); awGv.disabled = false; return; }
      await openPerson(p.id); say('ppMsg', t('awGiven'), 'good');
    };
    $('personCard').querySelectorAll('[data-awtake]').forEach(function (b) { b.onclick = async function () { b.disabled = true; var r = await sb.rpc('take_award', { p_id: parseInt(b.getAttribute('data-awtake'), 10) }); if (r.error) { say('ppMsg', r.error.message, 'bad'); b.disabled = false; return; } await openPerson(p.id); }; });
    var es = $('ppEmailSave');
    if (es) es.onclick = async function () { es.disabled = true; var r = await sb.rpc('set_person_email', { p_person: p.id, p_email: $('ppEmail').value.trim() }); es.disabled = false; if (r.error) { say('ppMsg', r.error.message, 'bad'); return; } p.email = $('ppEmail').value.trim().toLowerCase(); say('ppMsg', t('emailSaved'), 'good'); };
    var aa = $('ppAliasAdd');
    if (aa) aa.onclick = async function () {
      var em = ($('ppAliasEmail').value || '').trim(); if (!em) return;
      aa.disabled = true;
      var r = await sb.rpc('link_email', { p_person: p.id, p_email: em });
      aa.disabled = false;
      var d = r.data || {};
      if (r.error || !d.ok) { say('ppMsg', r.error ? r.error.message : t(d.err === 'in_use' ? 'aliasInUse' : 'aliasBad'), 'bad'); return; }
      await openPerson(p.id);
      say('ppMsg', t(d.claimed ? 'aliasLinkedClaimed' : 'aliasLinked'), 'good');
    };
    $('personCard').querySelectorAll('[data-altake]').forEach(function (b) { b.onclick = async function () { b.disabled = true; var r = await sb.rpc('unlink_email', { p_id: parseInt(b.getAttribute('data-altake'), 10) }); if (r.error || !(r.data || {}).ok) { say('ppMsg', r.error ? r.error.message : 'error', 'bad'); b.disabled = false; return; } await openPerson(p.id); }; });
    var pc = $('ppCode');
    if (pc) pc.onclick = async function () {
      var em = ($('ppEmail').value || p.email || '').trim().toLowerCase(); if (!em) { say('ppMsg', t('emailFirst'), 'bad'); return; }
      // The code is tied to the exact email it is minted for. A code made
      // for an address typed but never saved is a mismatch waiting to
      // happen on the next visit to this card.
      if (p.kept && !p.email) { say('ppMsg', t('keepNoCode'), 'bad'); return; }
      if (em !== String(p.email || '').trim().toLowerCase()) { say('ppMsg', t('signinCodeSaveFirst'), 'bad'); return; }
      // One live code at a time. A second tap inside a day (as long as a
      // code can now last) must be a deliberate choice, because it kills
      // the code already read out or emailed.
      var madeAt = CODE_MADE[em] || 0;
      if (Date.now() - madeAt < 86400000 && pc.dataset.confirm !== '1') {
        pc.dataset.confirm = '1'; pc.textContent = t('signinCodeAgainBtn'); return;
      }
      pc.dataset.confirm = ''; pc.disabled = true; pc.textContent = t('signinCodeMaking');
      try {
        var j = await post({ action: 'signinCode', email: em }); CODE_MADE[em] = Date.now();
        if (j.hash) { try { j.link = new URL('go.html?th=' + encodeURIComponent(j.hash), location.href).href; } catch (e) {} }
        $('ppCodeBox').innerHTML = '<div class="card" style="border-color:var(--gold);gap:4px;margin:8px 0 0"><div class="hint">' + esc(t('signinCodeRead')) + '</div><div class="disp" style="font-size:48px;letter-spacing:.12em">' + esc(j.code) + '</div><div class="hint">' + esc(t('signinCodeHow').replace('{email}', em)) + '</div>' +
          (j.link ? '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn outline small" id="ppCodeSms">' + esc(t('signinLinkSmsBtn')) + '</button><button class="btn outline small" id="ppCodeLink">' + esc(t('signinLinkCopy')) + '</button></div><div class="hint">' + esc(t('signinLinkHint')) + '</div><div class="msg" id="ppLinkMsg" hidden></div>' : '') + '</div>';
        var sm = $('ppCodeSms');
        if (sm) sm.onclick = async function () {
          sm.disabled = true;
          var rr = await sb.rpc('ops_text', { p_person: p.id, p_body: t('signinLinkSmsBody') + ' ' + j.link });
          var dd = (rr.data || {});
          if (rr.error || !dd.ok) {
            sm.disabled = false;
            var msg = dd.err === 'no_phone' ? t('contactNoPhone') : dd.err === 'minor' ? t('opsNeedGuardian') : dd.err === 'hours' ? t('opsMinorHours') : (rr.error && rr.error.message) || t('opsTextFail');
            var pm = $('ppLinkMsg'); if (pm) { pm.hidden = false; pm.className = 'msg bad'; pm.textContent = msg; }
            return;
          }
          sm.textContent = t('signinLinkSmsSent');
          var pg = $('ppLinkMsg'); if (pg) { pg.hidden = false; pg.className = 'msg good'; pg.textContent = t('signinLinkSmsGood'); }
        };
        var lb = $('ppCodeLink');
        if (lb) lb.onclick = async function () {
          var ok = false;
          try { await navigator.clipboard.writeText(j.link); ok = true; } catch (e) {}
          if (!ok) { try { window.prompt(t('signinLinkCopyManual'), j.link); ok = true; } catch (e2) {} }
          lb.textContent = ok ? t('signinLinkCopied') : t('signinLinkCopy');
        };
      }
      catch (e) { say('ppMsg', t('reviewFailed') + ' ' + (e.message || ''), 'bad'); }
      pc.disabled = false; pc.textContent = t('signinCodeBtn');
    };
    $('personCard').querySelectorAll('[data-take]').forEach(function (b) { b.onclick = async function () { var r = await sb.rpc('take_title', { p_person: p.id, p_code: b.getAttribute('data-take') }); if (r.error) { say('ppMsg', r.error.message, 'bad'); return; } await openPerson(p.id); say('ppMsg', t('titleTaken'), 'good'); }; });
  }

  // ── Setup: events ────────────────────────────────────────────────
  var SU = { events: [], venues: [], sites: [], leagues: [], ev: null, vq: '', check: null };
  var TOOLS = ['hub', 'coaching', 'checkin', 'scoreboard', 'scoreentry', 'rules', 'screports', 'incident'];
  function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24); }
  async function loadSetup_() {
    await loadSessions_();
    var e = await sb.from('events').select('id,name,type,year,start_date,end_date,site_id,league,venues,tools,url,accent,blurb,active,alert_emails,game_prefix,rules_url').order('start_date', { ascending: false }).limit(200);
    SU.events = e.data || [];
    VEN.rows = null; await loadVenues_();
    try { var su = await Promise.all([sb.from('sync_units').select('key,site_id,from_date,to_date,synced_at,games,pruned,ms,error').order('from_date'), sb.from('assignr_sites').select('site_id,name,active')]); SU.sync = su[0].data || []; SU.sites2 = su[1].data || []; } catch (e) { SU.sync = []; SU.sites2 = []; }
    try { var fz = await Promise.all([sb.from('fees').select('id,kind,purpose,amount_cents,active'), sb.from('payments').select('id,name,kind,purpose,amount_cents,status,created_at').order('created_at', { ascending: false }).limit(30)]); SU.fees = fz[0].data || []; SU.pays = fz[1].data || []; } catch (e) { SU.fees = []; SU.pays = []; }
    await loadRefunds();
    var from = shiftDate(todayStr(), -60), to = shiftDate(todayStr(), 60);
    var g = await fetchAll(function () { return sb.from('games').select('venue,site_id,competition').gte('date', from).lte('date', to).order('venue'); });
    var vs = {}, ss = {}, ls = {};
    (g.data || []).forEach(function (x) { if (x.venue) vs[x.venue] = (vs[x.venue] || 0) + 1; if (x.site_id) ss[x.site_id] = 1; if (x.competition) ls[x.competition] = (ls[x.competition] || 0) + 1; });
    SU.venues = Object.keys(vs).sort(); SU.sites = Object.keys(ss).sort(); SU.leagues = Object.keys(ls).sort(function (a, b) { return ls[b] - ls[a]; });
  }
  function blankEvent() { return { id: '', name: '', type: 'tournament', start_date: todayStr(), end_date: todayStr(), site_id: SU.sites[0] ? Number(SU.sites[0]) : 20901, league: '', venues: [], tools: ['hub', 'coaching', 'checkin', 'rules'], blurb: '', active: true, alert_emails: [], game_prefix: '', isNew: true }; }
  function evMissing(ev) {
    var m = [];
    if (!ev.name) m.push(t('evName')); if (!ev.id) m.push(t('evId'));
    if (!ev.start_date || !ev.end_date) m.push(t('evDates'));
    if (ev.active) {
      if (!ev.venues.length && ev.type !== 'league') m.push(t('evVenues'));
      if (!ev.venues.length && ev.type === 'league' && !ev.game_prefix && !ev.league) m.push(t('evLeagueMatch'));
      if (!ev.tools.length) m.push(t('evTools'));
    }
    return m;
  }
  function renderSetup() {
    var ev = SU.ev;
    if (!ev) {
      // Events and competitions with no rules yet: the list to chase.
      var noRules = SU.events.filter(function (e) { return e.active !== false && !e.rules_url; }).map(function (e) { return e.name || e.id; });
      var covered = {}; SU.events.forEach(function (e) { if (e.rules_url && e.league) covered[key(e.league)] = 1; if (e.rules_url && e.name) covered[key(e.name)] = 1; });
      var compNoRules = (SU.leagues || []).filter(function (c) { return !covered[key(c)] && !SU.events.some(function (e) { return e.rules_url && (key(e.name) === key(c) || (e.league && key(e.league) === key(c))); }); });
      // The competitions that matter (Director of Referee Operations, 20 Oct 2026); the rest sit in a fold and do not count.
      var KEY_COMPS = /advanced league|\bcal\b|\bmrl\b|mountain region|\bfrl\b|front range|south metro|\bsml\b|storm interbranch|\bsil\b|\becnl\b|\bdpl\b|girls academy|\bga\b/i;
      var compKey = compNoRules.filter(function (c) { return KEY_COMPS.test(c); }), compOther = compNoRules.filter(function (c) { return !KEY_COMPS.test(c); });
      var rulesCard = (noRules.length || compNoRules.length) ? fold('rules', t('rulesMissingTitle'), noRules.length + compKey.length, '<div class="hint">' + esc(t('rulesMissingHint')) + '</div>' +
        (noRules.length ? '<div><b>' + esc(t('rulesMissingEvents')) + '</b> ' + noRules.map(esc).join(', ') + '</div>' : '') +
        (compKey.length ? '<div><b>' + esc(t('rulesMissingComps')) + '</b> ' + compKey.map(esc).join(', ') + '</div>' : '') +
        (compOther.length ? fold('rulesOther', t('rulesMissingOther'), compOther.length, '<div class="hint">' + compOther.map(esc).join(', ') + '</div>', false) : ''), false) : '';
      var evItem = function (e) {
        return '<a class="item" href="#" data-ev="' + esc(e.id) + '"><div><b>' + esc(e.name || e.id) + '</b> <span class="pill' + (e.active ? ' ok' : '') + '">' + esc(e.active ? t('evOn') : t('evOff')) + '</span><br><span class="hint">' + esc(e.type || '') + ', ' + esc(e.start_date || '') + (e.end_date && e.end_date !== e.start_date ? ' to ' + esc(e.end_date) : '') + ', ' + esc((e.venues || []).join(', ')) + (e.game_prefix ? ', ' + esc(e.game_prefix) : '') + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
      };
      if (SES.open) { $('setupBody').innerHTML = sessionsSetupHtml(); wireSessionsSetup($('setupBody')); return; }
      if (VE.open != null) { $('setupBody').innerHTML = venueEditorHtml(); wireVenueEditor($('setupBody')); return; }
      var tdy = todayStr(), evDone = SU.events.filter(function (e) { return (e.end_date || e.start_date || '') < tdy; }), evOff = SU.events.filter(function (e) { return evDone.indexOf(e) < 0 && !e.active; }), evLive = SU.events.filter(function (e) { return evDone.indexOf(e) < 0 && e.active; }).sort(function (a, b) { return String(a.start_date || '').localeCompare(String(b.start_date || '')); });
      var evPick = '<div class="pad" style="padding-top:10px"><select id="evJump" aria-label="' + esc(t('evJump')) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('evJump')) + '</option>' + [[t('evCurrent'), evLive], [t('evOffTitle'), evOff], [t('evCompleted'), evDone]].map(function (grp) { return grp[1].length ? '<optgroup label="' + esc(grp[0]) + '">' + grp[1].map(function (e) { return '<option value="' + esc(e.id) + '">' + esc(e.name || e.id) + '</option>'; }).join('') + '</optgroup>' : ''; }).join('') + '</select></div>';
      var suFull = iCan('setup'), suEv = suFull || iCan('setup_events'), suVen = suFull || iCan('setup_venues'), suPay = !suFull && iCan('payments');
      $('setupBody').innerHTML = (suFull || suPay ? financeFoldHtml() : '') + (suEv ? rulesCard : '') + (suFull ? feesSetupHtml() : '') + (suEv ? sessionsSetupHtml() : '') + (!suEv ? '' : '<div class="disp h2">' + esc(t('setupEventsTitle')) + '</div><div class="pad" style="padding-top:12px"><button class="btn primary" id="evNew" style="width:100%">' + esc(t('newEvent')) + '</button></div>' + evPick + '<div class="list">' + evLive.map(evItem).join('') + '</div>' +
        (evOff.length ? fold('evoff', t('evOffTitle'), evOff.length, '<div class="list">' + evOff.map(evItem).join('') + '</div>', false) : '') +
        (evDone.length ? fold('evdone', t('evCompleted'), evDone.length, '<div class="list">' + evDone.map(evItem).join('') + '</div>', false) : '')) + (suVen ? venuesSetupHtml() : '') + (suFull ? importSetupHtml() + syncSetupHtml() : '') + changesSetupHtml();
      wireChanges();
      if (suEv) wireSessionsSetup($('setupBody')); if (suVen) wireVenuesSetup($('setupBody')); if (suFull) { wireFees($('setupBody')); wireImport($('setupBody')); } else if (suPay) wireFees($('setupBody'));
      if (suFull || suPay) { wireHours(); wireRefunds($('setupBody')); }
      if (!suEv) return;
      $('evNew').onclick = function () { SU.ev = blankEvent(); SU.check = null; renderSetup(); };
      $('evJump').onchange = function () { var src = SU.events.filter(function (x) { return x.id === $('evJump').value; })[0]; if (!src) return; SU.ev = JSON.parse(JSON.stringify(src)); SU.ev.venues = SU.ev.venues || []; SU.ev.tools = SU.ev.tools || []; SU.ev.alert_emails = SU.ev.alert_emails || []; SU.check = null; renderSetup(); };
      $('setupBody').querySelectorAll('[data-ev]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var src = SU.events.filter(function (x) { return x.id === a.getAttribute('data-ev'); })[0]; SU.ev = JSON.parse(JSON.stringify(src)); SU.ev.venues = SU.ev.venues || []; SU.ev.tools = SU.ev.tools || []; SU.ev.alert_emails = SU.ev.alert_emails || []; SU.check = null; renderSetup(); }; });
      return;
    }
    var inp = function (id, v, type, extra) { return '<input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(v == null ? '' : v) + '" ' + (extra || '') + ' style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">'; };
    var missing = evMissing(ev);
    $('setupBody').innerHTML =
      '<div class="pad" style="padding-top:12px"><button class="linkbtn" id="evBack" style="padding-left:0">&#8249; ' + esc(t('back')) + '</button></div>' +
      '<div class="card" style="gap:10px">' +
      '<label class="hint" style="font-weight:700" for="evName">' + esc(t('evName')) + '</label>' + inp('evName', ev.name) +
      '<label class="hint" style="font-weight:700" for="evId">' + esc(t('evId')) + '</label>' + inp('evId', ev.id, 'text', ev.isNew ? '' : 'disabled') +
      '<div class="hint" style="font-weight:700">' + esc(t('evType')) + '</div><div class="chips"><button class="chip-btn' + (ev.type !== 'league' ? ' on' : '') + '" data-type="tournament">' + esc(t('evTournament')) + '</button><button class="chip-btn' + (ev.type === 'league' ? ' on' : '') + '" data-type="league">' + esc(t('evLeague')) + '</button></div>' +
      '<div class="hint" style="font-weight:700">' + esc(t('evDates')) + '</div><div class="grid2">' + inp('evStart', ev.start_date, 'date') + inp('evEnd', ev.end_date, 'date') + '</div>' +
      '</div>' +
      '<div class="card" style="gap:10px"><div class="hint" style="font-weight:700">' + esc(t('evVenues')) + '</div><div class="hint">' + esc(t('evVenuesHint')) + '</div>' +
      (ev.venues.length ? '<div class="chips">' + ev.venues.map(function (v) { return '<button class="chip-btn on" data-venue="' + esc(v) + '" title="' + esc(t('remove')) + '">' + esc(v) + ' &times;</button>'; }).join('') + '</div>' : '<div class="hint">' + esc(t('evNoVenues')) + '</div>') +
      '<select id="evVenueAdd" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('evVenueAdd')) + '</option>' + SU.venues.filter(function (v) { return ev.venues.indexOf(v) < 0; }).map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + '</option>'; }).join('') + '</select>' +
      '<div class="hint" style="font-weight:700">' + esc(t('evPrefix')) + '</div><div class="hint">' + esc(t('evPrefixHint')) + '</div>' + inp('evPrefix', ev.game_prefix, 'text', 'placeholder="UCH"') + '<div class="chips" id="prefixPicks"></div>' +
      '<label class="hint" style="font-weight:700" for="evLeagueName">' + esc(t('evLeagueName')) + '</label><input id="evLeagueName" list="leagueList" value="' + esc(ev.league || '') + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><datalist id="leagueList">' + SU.leagues.slice(0, 60).map(function (l) { return '<option value="' + esc(l) + '">'; }).join('') + '</datalist>' +
      '<label class="hint" style="font-weight:700" for="evSite">' + esc(t('evSite')) + '</label><select id="evSite" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' + (SU.sites.indexOf(String(ev.site_id)) < 0 && ev.site_id ? '<option value="' + esc(ev.site_id) + '" selected>' + esc(ev.site_id) + '</option>' : '') + SU.sites.map(function (s) { return '<option value="' + esc(s) + '"' + (String(ev.site_id) === s ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('') + '</select>' +
      '<button class="btn outline small" id="evCheck">' + esc(t('evCheck')) + '</button><div class="msg" id="evCheckMsg" ' + (SU.check == null ? 'hidden' : '') + '>' + (SU.check ? esc(SU.check) : '') + '</div></div>' +
      '<div class="card" style="gap:10px"><div class="hint" style="font-weight:700">' + esc(t('evTools')) + '</div><div class="chips">' + TOOLS.map(function (k) { return '<button class="chip-btn' + (ev.tools.indexOf(k) >= 0 ? ' on' : '') + '" data-tool="' + k + '">' + esc(t('tools.' + k)) + '</button>'; }).join('') + '</div>' +
      '<label class="hint" style="font-weight:700" for="evAlerts">' + esc(t('evAlerts')) + '</label>' + inp('evAlerts', (ev.alert_emails || []).join(', ')) +
      '<label class="hint" style="font-weight:700" for="evBlurb">' + esc(t('evBlurb')) + '</label>' + inp('evBlurb', ev.blurb) +
      '<label class="hint" style="font-weight:700" for="evRules">' + esc(t('evRules')) + '</label>' + inp('evRules', ev.rules_url, 'text', 'placeholder="rules-uchealth.html or https://..."') + '<div class="hint">' + esc(t('evRulesHint')) + '</div>' +
      '<div class="chips"><button class="chip-btn' + (ev.active ? ' on' : '') + '" data-active="1">' + esc(t('evActive')) + '</button></div></div>' +
      '<div class="pad" style="padding-top:12px">' + (missing.length ? '<div class="hint" style="color:var(--badtext);font-weight:700;padding-bottom:8px">' + esc(t('evMissing')) + ' ' + esc(missing.join(', ')) + '</div>' : '') + '<button class="btn primary" id="evSave" style="width:100%"' + (missing.length ? ' disabled' : '') + '>' + esc(t('evSave')) + '</button><div class="msg" id="evMsg" hidden></div></div>';
    var read = function () {
      ev.name = $('evName').value.trim(); if (ev.isNew) ev.id = slug($('evId').value || ev.name);
      ev.start_date = $('evStart').value; ev.end_date = $('evEnd').value || ev.start_date;
      ev.game_prefix = $('evPrefix').value.trim().toUpperCase(); ev.league = $('evLeagueName').value.trim();
      ev.rules_url = $('evRules').value.trim(); ev.site_id = Number($('evSite').value) || ev.site_id; ev.alert_emails = $('evAlerts').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean); ev.blurb = $('evBlurb').value.trim();
    };
    $('evBack').onclick = function () { SU.ev = null; renderSetup(); };
    $('evName').oninput = function () { if (ev.isNew && !$('evId').dataset.touched) $('evId').value = slug($('evName').value); read(); };
    $('evId').oninput = function () { $('evId').dataset.touched = '1'; read(); };
    ['evStart', 'evEnd', 'evPrefix', 'evLeagueName', 'evSite', 'evAlerts', 'evBlurb', 'evRules'].forEach(function (id) { $(id).oninput = read; $(id).onchange = read; });
    $('evVenueAdd').onchange = function () { read(); var v = $('evVenueAdd').value; if (v && ev.venues.indexOf(v) < 0) ev.venues.push(v); SU.check = null; renderSetup(); };
    $('setupBody').querySelectorAll('[data-venue]').forEach(function (b) { b.onclick = function () { read(); var v = b.getAttribute('data-venue'), i = ev.venues.indexOf(v); if (i >= 0) ev.venues.splice(i, 1); else ev.venues.push(v); SU.check = null; renderSetup(); }; });
    $('setupBody').querySelectorAll('[data-tool]').forEach(function (b) { b.onclick = function () { read(); var k = b.getAttribute('data-tool'), i = ev.tools.indexOf(k); if (i >= 0) ev.tools.splice(i, 1); else ev.tools.push(k); renderSetup(); }; });
    $('setupBody').querySelectorAll('[data-type]').forEach(function (b) { b.onclick = function () { read(); ev.type = b.getAttribute('data-type'); renderSetup(); }; });
    $('setupBody').querySelectorAll('[data-active]').forEach(function (b) { b.onclick = function () { read(); ev.active = !ev.active; renderSetup(); }; });
    $('evCheck').onclick = async function () {
      read();
      if (!ev.venues.length || !ev.start_date) return;
      var r = await sb.from('games').select('game_num,venue').eq('date', ev.start_date).in('venue', ev.venues).limit(2000);
      var rows = r.data || [], pre = {};
      rows.forEach(function (g) { var m = /^([A-Za-z]{2,5})/.exec(String(g.game_num || '')); if (m) pre[m[1].toUpperCase()] = (pre[m[1].toUpperCase()] || 0) + 1; });
      var withP = ev.game_prefix ? rows.filter(function (g) { return String(g.game_num || '').toUpperCase().indexOf(ev.game_prefix) === 0; }).length : 0;
      SU.check = rows.length ? t('evCheckResult').replace('{g}', rows.length).replace('{p}', withP) : t('evCheckNone');
      renderSetup();
      $('prefixPicks').innerHTML = Object.keys(pre).sort(function (a, b) { return pre[b] - pre[a]; }).slice(0, 6).map(function (p) { return '<button class="chip-btn" data-prefix="' + esc(p) + '">' + esc(p) + ' <small>' + pre[p] + '</small></button>'; }).join('');
      $('prefixPicks').querySelectorAll('[data-prefix]').forEach(function (b) { b.onclick = function () { $('evPrefix').value = b.getAttribute('data-prefix'); read(); renderSetup(); }; });
    };
    $('evSave').onclick = async function () {
      read();
      if (evMissing(ev).length) { renderSetup(); return; }
      var b = $('evSave'); b.disabled = true; b.textContent = t('evSaving');
      try {
        await post({ action: 'saveTournament', id: ev.id, name: ev.name, type: ev.type, year: String(ev.start_date).slice(0, 4), startDate: ev.start_date, endDate: ev.end_date, siteId: ev.site_id, league: ev.league, venues: ev.venues, tools: ev.tools, url: ev.url || '', accent: ev.accent || '', blurb: ev.blurb, active: ev.active, alertEmails: ev.alert_emails, gamePrefix: ev.game_prefix });
        // The rules address lives only in the database.
        await sb.from('events').update({ rules_url: ev.rules_url || null }).eq('id', ev.id);
        await loadSetup(); SU.ev = null; renderSetup();
        $('setupBody').insertAdjacentHTML('afterbegin', '<div class="msg good" style="margin:12px 20px 0">' + esc(t('evSaved')) + '</div>');
      } catch (e) { b.disabled = false; b.textContent = t('evSave'); var m = $('evMsg'); m.hidden = false; m.className = 'msg bad'; m.textContent = t('reviewFailed') + ' ' + (e.message || ''); }
    };
  }

  // ── End of day ───────────────────────────────────────────────────
  // EOD.edit holds the report being corrected (tap a report to load it);
  // the backend keys on date + event + name, so filing again updates it.
  // EOD.pay is a day to print as a payroll sheet (everyone who filed).
  // When this device last minted a read-out code, by email. Guards the
  // generator against an accidental second tap killing a live code.
  var CODE_MADE = {};
  var EOD = { mine: [], all: [], date: '', venues: [], role: 'sc', edit: null, pay: null };
  function canEod() { return iCan('coaching') || iCan('scheduling') || iCan('command_center') || iCan('eod_view'); }
  function roleLabel(r) { var k = String(r || 'other').toLowerCase(), v = t('roles.' + k); return v === 'roles.' + k ? k.toUpperCase() : v; }
  async function eodVenuesFor(date) {
    var g = await fetchAll(function () { return sb.from('games').select('venue').eq('date', date).not('status', 'in', '(C,X,canceled_no_pay)').order('venue'); });
    var vs = {}; (g.data || []).forEach(function (x) { if (x.venue) vs[x.venue] = 1; });
    return Object.keys(vs).sort();
  }
  async function loadEod_() {
    var mine = await fetchAll(function () { return sb.from('eod_reports').select('id,date,event_id,venue,staff_name,role,time_in,time_out,hours,games_covered,incidents,notes').order('date', { ascending: false }).order('staff_name'); });
    var keys = S.me.nameKeys || [];
    EOD.error = mine.error ? (mine.error.message || String(mine.error)) : '';
    EOD.all = mine.data || [];
    EOD.mine = EOD.all.filter(function (r) { return keys.indexOf(key(r.staff_name)) >= 0; });
    // Approval stamps (145), fetched tolerantly so the screen is whole
    // before the migration runs.
    EOD.approvalCol = false;
    try {
      var aIds = EOD.all.map(function (r) { return r.id; }).filter(Boolean);
      for (var ai = 0; ai < aIds.length; ai += 200) {
        var aq = await sb.from('eod_reports').select('id,approved_by,approved_at').in('id', aIds.slice(ai, ai + 200));
        if (aq.error) break;
        EOD.approvalCol = true;
        var am = {}; (aq.data || []).forEach(function (x) { am[String(x.id)] = x; });
        EOD.all.forEach(function (r) { var x = am[String(r.id)]; if (x) { r.approved_by = x.approved_by; r.approved_at = x.approved_at; } });
      }
    } catch (eA) {}
    // Completed evaluations owed to a coach (145), equally tolerant.
    EOD.evalsPay = [];
    if (iCan('command_center')) { try { var ep = await sb.rpc('evals_to_pay'); if (!ep.error) EOD.evalsPay = ep.data || []; } catch (eE) {} }
    EOD.venues = await eodVenuesFor(EOD.date || todayStr());
    if (!EOD.role) EOD.role = iCan('command_center') || iCan('scheduling') ? 'sc' : 'coach';
  }
  async function loadEod() { return load(loadEod_()); }
  function eodArchive(row) {
    var venues = {}; EOD.all.forEach(function (r) { if (r.venue) venues[r.venue] = 1; });
    var vlist = Object.keys(venues).sort();
    var rows = EOD.all.filter(function (r) { return !EOD.vfilter || r.venue === EOD.vfilter; });
    var days = {}, order = [];
    rows.forEach(function (r) { var d = r.date || ''; if (!days[d]) { days[d] = []; order.push(d); } days[d].push(r); });
    return '<div class="pad no-print" style="padding-top:8px;display:flex;gap:8px"><select id="eodVenueFilter" aria-label="' + esc(t('allVenuesPick')) + '" style="font:inherit;width:100%;padding:10px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('allVenuesPick')) + '</option>' + vlist.map(function (v) { return '<option value="' + esc(v) + '"' + (EOD.vfilter === v ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('') + '</select><button class="btn outline small" id="eodPrint">' + esc(t('print')) + '</button></div><div class="pad no-print" style="padding-top:8px"><button class="btn primary small" id="eodPayAll" style="width:100%">' + esc(t('eodPayroll')) + '</button></div>' +
      (order.length ? order.map(function (d) {
        var list = days[d], hours = 0; list.forEach(function (r) { hours += Number(r.hours || 0); });
        var open = EOD.open === d;
        return '<div class="pad eod-day' + (open ? ' open' : '') + '"><button class="rowbtn" style="margin:8px 0 0;width:100%" data-eodday="' + esc(d) + '"><span><span class="t">' + esc(dayLong(d)) + (EOD.vfilter ? ', ' + esc(EOD.vfilter) : '') + '</span><br><span class="s">' + list.length + ' ' + esc(t(list.length === 1 ? 'eodReportOne' : 'eodReportMany')) + ', ' + hours.toFixed(1) + ' ' + esc(t('eodHours')) + '</span></span><span class="disp no-print" style="font-size:22px">' + (open ? '−' : '+') + '</span></button><div class="eod-rows">' + (open ? '<button class="btn outline small no-print" data-eodpay="' + esc(d) + '" style="margin:8px 0">' + esc(t('eodPayroll')) + '</button>' : '') + list.map(row).join('') + '</div></div>';
      }).join('') : '<div class="pad hint">' + esc(t('eodNone')) + '</div>');
  }
  function hhmm(v) { return v ? String(v).slice(0, 5) : ''; }
  // Payroll sheet: a date range and one venue or all, every report in it,
  // grouped by day with a total per day, then a total per person.
  function renderEodPay() {
    var P = EOD.pay, from = P.from, to = P.to, v = P.venue || '';
    // An event is its set of venues, so one report covers a tournament
    // running at several grounds; a person filter pulls one human's
    // hours across everything.
    var evSel = P.event ? (S.events || []).filter(function (x) { return String(x.id) === String(P.event); })[0] : null;
    var evVenues = evSel ? (evSel.venues || []) : null;
    var list = EOD.all.filter(function (r) { return r.date && r.date >= from && r.date <= to && (!v || r.venue === v) && (!evVenues || evVenues.indexOf(r.venue) >= 0) && (!P.person || key(r.staff_name) === P.person); });
    list.sort(function (a, b) { return (a.date || '').localeCompare(b.date || '') || (a.venue || '').localeCompare(b.venue || '') || (a.staff_name || '').localeCompare(b.staff_name || ''); });
    var venues = {}; EOD.all.forEach(function (r) { if (r.venue) venues[r.venue] = 1; });
    var vlist = Object.keys(venues).sort();
    var inp = 'font:inherit;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)';
    var cell = 'padding:7px 6px;border-bottom:1px solid var(--muted);text-align:left;vertical-align:top';
    var th = function (txt, right) { return '<th style="' + cell + (right ? ';text-align:right' : '') + '">' + esc(txt) + '</th>'; };
    var days = {}, order = [], total = 0, people = {};
    list.forEach(function (r) {
      var d = r.date; if (!days[d]) { days[d] = []; order.push(d); } days[d].push(r);
      var h = Number(r.hours || 0); total += h;
      var k = key(r.staff_name); if (!people[k]) people[k] = { name: r.staff_name, roles: {}, days: {}, hours: 0 };
      people[k].roles[roleLabel(r.role)] = 1; people[k].days[d] = 1; people[k].hours += h;
    });
    var plist = Object.keys(people).map(function (k) { return people[k]; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    // Who pays for the day: the event the report was filed under, or the
    // venue when it was filed without one. Hours roll up per payer.
    var evName = {}; (S.events || []).forEach(function (x) { evName[String(x.id)] = x.name; });
    var payers = {};
    list.forEach(function (r) {
      var pk = r.event_id && evName[String(r.event_id)] ? evName[String(r.event_id)] : (r.venue || t('eodNoEvent'));
      if (!payers[pk]) payers[pk] = { name: pk, people: {}, days: {}, hours: 0 };
      payers[pk].people[key(r.staff_name)] = 1; payers[pk].days[r.date] = 1; payers[pk].hours += Number(r.hours || 0);
    });
    var paylist = Object.keys(payers).map(function (k) { return payers[k]; }).sort(function (a, b) { return b.hours - a.hours || a.name.localeCompare(b.name); });
    var range = from === to ? dayLong(from) : dayLong(from) + ' ' + t('to') + ' ' + dayLong(to);
    var body = order.map(function (d) {
      var sub = 0; days[d].forEach(function (r) { sub += Number(r.hours || 0); });
      return '<tr><td colspan="6" style="' + cell + ';padding-top:14px;font-weight:800;border-bottom:2px solid var(--navy)">' + esc(dayLong(d)) + '</td></tr>' +
        days[d].map(function (r) { return '<tr><td style="' + cell + '"><b>' + esc(r.staff_name) + '</b></td><td style="' + cell + '">' + esc(roleLabel(r.role)) + '</td><td style="' + cell + '">' + esc(r.venue || '') + '</td><td style="' + cell + '">' + esc(hhmm(r.time_in)) + '</td><td style="' + cell + '">' + esc(hhmm(r.time_out)) + '</td><td style="' + cell + ';text-align:right">' + esc(r.hours != null ? Number(r.hours).toFixed(1) : '') + '</td></tr>'; }).join('') +
        (order.length > 1 ? '<tr><td colspan="5" style="' + cell + ';font-weight:700">' + esc(t('eodDayTotal')) + '</td><td style="' + cell + ';text-align:right;font-weight:700">' + sub.toFixed(1) + '</td></tr>' : '');
    }).join('');
    $('eodBody').innerHTML = '<div class="card no-print" style="gap:10px"><div class="hint" style="font-weight:700">' + esc(t('eodPayroll')) + '</div>' +
      '<div class="grid2"><div><label class="hint" style="font-weight:700" for="payFrom">' + esc(t('eodFrom')) + '</label><input id="payFrom" type="date" value="' + esc(from) + '" style="' + inp + ';width:100%"></div><div><label class="hint" style="font-weight:700" for="payTo">' + esc(t('eodTo')) + '</label><input id="payTo" type="date" value="' + esc(to) + '" style="' + inp + ';width:100%"></div></div>' +
      '<label class="hint" style="font-weight:700" for="payEvent">' + esc(t('eodEvent')) + '</label><select id="payEvent" style="' + inp + ';width:100%"><option value="">' + esc(t('allEventsPick')) + '</option>' + (S.events || []).map(function (x) { return '<option value="' + esc(x.id) + '"' + (String(x.id) === String(P.event || '') ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select>' +
      '<label class="hint" style="font-weight:700" for="payVenue">' + esc(t('eodVenue')) + '</label><select id="payVenue" style="' + inp + ';width:100%"><option value="">' + esc(t('allVenuesPick')) + '</option>' + vlist.map(function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>' +
      '<label class="hint" style="font-weight:700" for="payPerson">' + esc(t('eodPerson')) + '</label><select id="payPerson" style="' + inp + ';width:100%"><option value="">' + esc(t('allPeoplePick')) + '</option>' + (function () { var ns = {}; EOD.all.forEach(function (r) { if (r.staff_name) ns[key(r.staff_name)] = r.staff_name; }); return Object.keys(ns).sort(function (a, b) { return ns[a].localeCompare(ns[b]); }).map(function (k) { return '<option value="' + esc(k) + '"' + (k === (P.person || '') ? ' selected' : '') + '>' + esc(ns[k]) + '</option>'; }).join(''); })() + '</select>' +
      '<div style="display:flex;gap:8px"><button class="btn outline" id="eodPayBack">' + esc(t('back')) + '</button><button class="btn outline" id="eodPayGo">' + esc(t('go')) + '</button><button class="btn outline" id="eodPayCsv">' + esc(t('regCsv')) + '</button><button class="btn primary" id="eodPayPrint" style="flex:1">' + esc(t('print')) + '</button></div></div>' +
      '<div class="pad eod-pay"><div class="disp h2 print-keep" style="padding:0">' + esc(t('eodPayroll')) + '</div><div class="hint" style="margin-bottom:6px">' + esc(range) + (evSel ? ', ' + esc(evSel.name) : '') + (v ? ', ' + esc(v) : (evSel ? '' : ', ' + esc(t('allVenuesPick')))) + (P.person ? ', ' + esc((EOD.all.filter(function (r) { return key(r.staff_name) === P.person; })[0] || {}).staff_name || '') : '') + '. ' + list.length + ' ' + esc(t(list.length === 1 ? 'eodReportOne' : 'eodReportMany')) + ', ' + total.toFixed(1) + ' ' + esc(t('eodHours')) + '.' + (function () { if (!EOD.approvalCol || !iCan('command_center')) return ''; var pend = list.filter(function (r) { return !r.approved_at; }); var ah = 0, ph = 0; list.forEach(function (r) { if (r.approved_at) ah += Number(r.hours || 0); else ph += Number(r.hours || 0); }); return ' ' + esc(t('eodSplit').replace('{a}', ah.toFixed(1)).replace('{p}', ph.toFixed(1))) + (pend.length ? '</div><div class="no-print" style="margin-bottom:8px"><button class="btn primary small" id="eodApproveAll">' + esc(t('eodApproveAll').replace('{n}', pend.length)) + '</button><span class="msg" id="eodApproveMsg" hidden></span><div' : ''); })() + '</div>' +
      (list.length ? '<table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr>' + th(t('eodName')) + th(t('eodRole')) + th(t('eodVenue')) + th(t('eodIn')) + th(t('eodOut')) + th(t('eodHours'), 1) + '</tr></thead><tbody>' + body +
        '<tr><td colspan="5" style="' + cell + ';border-bottom:0;font-weight:800;padding-top:14px">' + esc(t('eodTotal')) + '</td><td style="' + cell + ';border-bottom:0;text-align:right;font-weight:800;padding-top:14px">' + total.toFixed(1) + '</td></tr></tbody></table>' +
        '<div class="disp h2 print-keep" style="padding:18px 0 6px">' + esc(t('eodByPerson')) + '</div><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr>' + th(t('eodName')) + th(t('eodRole')) + th(t('eodDays'), 1) + th(t('eodHours'), 1) + '</tr></thead><tbody>' +
        plist.map(function (p) { return '<tr><td style="' + cell + '"><b>' + esc(p.name) + '</b></td><td style="' + cell + '">' + esc(Object.keys(p.roles).join(', ')) + '</td><td style="' + cell + ';text-align:right">' + Object.keys(p.days).length + '</td><td style="' + cell + ';text-align:right;font-weight:700">' + p.hours.toFixed(1) + '</td></tr>'; }).join('') + '</tbody></table>' +
        (paylist.length > 1 ? '<div class="disp h2 print-keep" style="padding:18px 0 6px">' + esc(t('eodByPayer')) + '</div><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr>' + th(t('eodPayer')) + th(t('eodPeople'), 1) + th(t('eodDays'), 1) + th(t('eodHours'), 1) + '</tr></thead><tbody>' +
          paylist.map(function (p) { return '<tr><td style="' + cell + '"><b>' + esc(p.name) + '</b></td><td style="' + cell + ';text-align:right">' + Object.keys(p.people).length + '</td><td style="' + cell + ';text-align:right">' + Object.keys(p.days).length + '</td><td style="' + cell + ';text-align:right;font-weight:700">' + p.hours.toFixed(1) + '</td></tr>'; }).join('') + '</tbody></table>' : '')
        : '<div class="hint">' + esc(t('eodNone')) + '</div>') +
      '<div class="hint" style="margin-top:14px">' + esc(t('eodPayNote')) + '</div></div>';
    $('eodPayBack').onclick = function () { EOD.pay = null; renderEod(); };
    $('eodPayPrint').onclick = function () { window.print(); };
    $('eodPayCsv').onclick = function () {
      var q = function (x) { x = String(x == null ? '' : x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      var csv = 'Date,Name,Role,Payer,Venue,In,Out,Hours,Approved by\n' + list.map(function (r) {
        var pk = r.event_id && evName[String(r.event_id)] ? evName[String(r.event_id)] : (r.venue || '');
        return [r.date, r.staff_name, roleLabel(r.role), pk, r.venue || '', hhmm(r.time_in), hhmm(r.time_out), r.hours != null ? Number(r.hours).toFixed(2) : '', r.approved_by || ''].map(q).join(',');
      }).join('\n') + '\n';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
      aEl.download = 'hours-' + from + (to !== from ? '-to-' + to : '') + '.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 2000);
    };
    var ab = $('eodApproveAll'); if (ab) ab.onclick = async function () {
      ab.disabled = true;
      var ids = list.filter(function (r) { return !r.approved_at; }).map(function (r) { return r.id; });
      var r = await sb.rpc('eod_approve', { p_ids: ids });
      if (r.error) { ab.disabled = false; say('eodApproveMsg', r.error.message, 'bad'); return; }
      await loadEod(); renderEodPay();
    };
    var go = function () { var f = $('payFrom').value, tt = $('payTo').value; if (!f || !tt) return; if (tt < f) { var x = f; f = tt; tt = x; } EOD.pay = { from: f, to: tt, venue: $('payVenue').value, event: $('payEvent').value, person: $('payPerson').value }; renderEodPay(); };
    $('eodPayGo').onclick = go; $('payVenue').onchange = go; $('payEvent').onchange = go; $('payPerson').onchange = go;
    $('payFrom').onchange = go; $('payTo').onchange = go;
  }
  function renderEod() {
    if (EOD.pay) { renderEodPay(); return; }
    var today = todayStr(), roles = ['sc', 'sm', 'coach', 'mentor', 'admin'];
    var e = EOD.edit, venue = e ? (e.venue || '') : '';
    var vlist = EOD.venues.slice(); if (venue && vlist.indexOf(venue) < 0) vlist.unshift(venue);
    var inp = 'font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)';
    var venueOpts = function (list, sel) { return list.map(function (v) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('') + '<option value="">' + esc(t('other')) + '</option>'; };
    var venueField = '<select id="eodVenue" style="' + inp + '">' + venueOpts(vlist, venue) + '</select>';
    var canEditAny = !!S.me.real_admin && !S.me.previewing;
    var row = function (r) {
      var mine = (S.me.nameKeys || []).indexOf(key(r.staff_name)) >= 0, editable = mine || canEditAny;
      var body = '<div><b>' + esc(r.staff_name) + '</b> <span class="hint">' + esc(roleLabel(r.role)) + '</span><br><span class="hint">' + esc(dayLong(r.date)) + ', ' + esc(r.venue || '') + ', ' + esc(hhmm(r.time_in)) + ' to ' + esc(hhmm(r.time_out)) + (r.notes ? '. ' + esc(r.notes) : '') + '</span>' + (EOD.approvalCol && iCan('command_center') ? '<br><span class="hint" style="color:var(--' + (r.approved_at ? 'green' : 'goldtext') + ');font-weight:700">' + esc(r.approved_at ? t('eodApprovedBy').replace('{by}', r.approved_by || '') : t('eodAwait')) + '</span>' : '') + (editable ? '<br><span class="hint no-print" style="color:var(--navy);font-weight:700">' + esc(t('eodTapEdit')) + '</span>' : '') + '</div><div class="n">' + esc(r.hours != null ? r.hours : '') + '</div>';
      return editable ? '<button class="rowline rowbtn" style="width:100%;text-align:left" data-eodedit="' + r.id + '">' + body + '</button>' : '<div class="rowline">' + body + '</div>';
    };
    $('eodBody').innerHTML = (EOD.error ? '<div class="msg bad" style="margin:10px 20px 0">' + esc(t('loadFailed')) + ' ' + esc(EOD.error) + '</div>' : '') +
      '<div class="card no-print" style="gap:10px">' +
      (e ? '<div class="msg good" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>' + esc(t('eodEditing')) + ' <b>' + esc(e.staff_name) + '</b>, ' + esc(dayLong(e.date)) + '</span><button class="btn outline small" id="eodEditCancel">' + esc(t('cancel')) + '</button></div>' : '') +
      '<div class="hint" style="font-weight:700">' + esc(t('eodRole')) + '</div><div class="chips">' + roles.map(function (k) { return '<button class="chip-btn' + (EOD.role === k ? ' on' : '') + '" data-role="' + k + '">' + esc(t('roles.' + k)) + '</button>'; }).join('') + '</div>' +
      (canEditAny && !e ? '<label class="hint" style="font-weight:700" for="eodWho">' + esc(t('eodWho')) + '</label><input id="eodWho" value="' + esc(S.me.first_name + ' ' + S.me.last_name) + '" style="' + inp + '"><div class="hint">' + esc(t('eodWhoHint')) + '</div>' : '') +
      '<label class="hint" style="font-weight:700" for="eodDate">' + esc(t('eodDate')) + '</label><input id="eodDate" type="date" value="' + esc(e ? e.date : (EOD.date || today)) + '" style="' + inp + '">' +
      '<label class="hint" style="font-weight:700" for="eodVenue">' + esc(t('eodVenue')) + '</label>' + venueField + '<div class="hint" id="eodVenueHint">' + esc(t('eodVenueHint')) + '</div>' +
      '<div class="grid2"><div><label class="hint" style="font-weight:700" for="eodIn">' + esc(t('eodIn')) + '</label><input id="eodIn" type="time" value="' + esc(e ? hhmm(e.time_in) : '') + '" style="' + inp + '"></div><div><label class="hint" style="font-weight:700" for="eodOut">' + esc(t('eodOut')) + '</label><input id="eodOut" type="time" value="' + esc(e ? hhmm(e.time_out) : '') + '" style="' + inp + '"></div></div>' +
      '<div class="hint">' + esc(t('eodCounted')) + '</div>' +
      '<label class="hint" style="font-weight:700" for="eodNotes">' + esc(t('eodNotes')) + '</label><textarea id="eodNotes" placeholder="' + esc(t('eodNotesPlaceholder')) + '" style="min-height:100px">' + esc(e ? (e.notes || '') : '') + '</textarea>' +
      '<button class="btn primary" id="eodFile">' + esc(t(e ? 'eodUpdate' : 'eodFile')) + '</button><div class="msg" id="eodMsg" hidden></div></div>' +
      '<div class="pad no-print"><button class="rowbtn" style="margin:8px 0 0;width:100%" id="eodMineToggle"><span><span class="t">' + esc(t('eodMine')) + '</span><br><span class="s">' + EOD.mine.length + ' ' + esc(t(EOD.mine.length === 1 ? 'eodReportOne' : 'eodReportMany')) + '</span></span><span class="disp" style="font-size:22px">' + (EOD.mineOpen ? '\u2212' : '+') + '</span></button></div>' + (EOD.mineOpen ? '<div class="pad">' + (EOD.mine.length ? EOD.mine.slice(0, 10).map(row).join('') : '<div class="hint">' + esc(t('eodNone')) + '</div>') + '</div>' : '') +
      (iCan('command_center') && (EOD.evalsPay || []).length ? (function () {
        var tot = 0; EOD.evalsPay.forEach(function (x) { tot += Number(x.amount_cents || 0); });
        return fold('evalpay', t('evalPayTitle'), EOD.evalsPay.length,
          '<div class="hint">' + esc(t('evalPayHint')) + '</div>' +
          EOD.evalsPay.map(function (x) { return '<div class="rowline"><div><b>' + esc(x.coach_name || '') + '</b><br><span class="hint">' + esc(x.ref_name || '') + ', ' + esc(x.game_date ? dayLong(x.game_date) : '') + (x.venue ? ', ' + esc(x.venue) : '') + ', ' + esc(x.purpose || '') + '</span></div><div style="display:flex;gap:8px;align-items:center"><b>' + (x.amount_cents ? money(x.amount_cents) : '') + '</b><button class="btn outline small" data-evalpaid="' + x.id + '">' + esc(t('evalPayMark')) + '</button></div></div>'; }).join('') +
          '<div class="hint" style="font-weight:700;padding-top:6px">' + esc(t('evalPayTotal').replace('{n}', EOD.evalsPay.length)) + ' ' + money(tot) + '</div><div class="msg" id="evalPayMsg" hidden></div>', true);
      })() : '') +
      (iCan('command_center') ? '<div class="disp h2">' + esc(t('eodAll')) + '</div>' + eodArchive(row) : '');
    var pb = $('eodPrint'); if (pb) pb.onclick = function () { window.print(); };
    var vf = $('eodVenueFilter'); if (vf) vf.onchange = function () { EOD.vfilter = vf.value; EOD.date = $('eodDate').value; renderEod(); };
    $('eodMineToggle').onclick = function () { EOD.mineOpen = !EOD.mineOpen; EOD.date = $('eodDate').value; renderEod(); };
    $('eodBody').querySelectorAll('[data-evalpaid]').forEach(function (b) { b.onclick = async function () {
      if (!window.confirm(t('evalPayConfirm'))) return;
      b.disabled = true;
      var r = await sb.rpc('eval_mark_paid', { p_id: parseInt(b.getAttribute('data-evalpaid'), 10) });
      if (r.error) { b.disabled = false; say('evalPayMsg', r.error.message, 'bad'); return; }
      await loadEod(); renderEod();
    }; });
    var ec = $('eodEditCancel'); if (ec) ec.onclick = function () { EOD.edit = null; EOD.date = ''; renderEod(); };
    $('eodBody').querySelectorAll('[data-eodday]').forEach(function (b) { b.onclick = function () { var d = b.getAttribute('data-eodday'); EOD.open = EOD.open === d ? null : d; EOD.date = $('eodDate').value; renderEod(); }; });
    $('eodBody').querySelectorAll('[data-eodpay]').forEach(function (b) { b.onclick = function () { var d = b.getAttribute('data-eodpay'); EOD.pay = { from: d, to: d, venue: EOD.vfilter || '' }; renderEod(); }; });
    var pa = $('eodPayAll'); if (pa) pa.onclick = function () { var d = new Date(), t0 = new Date(d.getTime() - 6 * 864e5), f = t0.getFullYear() + '-' + String(t0.getMonth() + 1).padStart(2, '0') + '-' + String(t0.getDate()).padStart(2, '0'); EOD.pay = { from: f, to: todayStr(), venue: EOD.vfilter || '' }; renderEod(); };
    $('eodBody').querySelectorAll('[data-eodedit]').forEach(function (b) { b.onclick = function () {
      var id = b.getAttribute('data-eodedit'), r = null; EOD.all.forEach(function (x) { if (String(x.id) === id) r = x; });
      if (!r) return; EOD.edit = r; EOD.role = String(r.role || 'sc').toLowerCase(); if (roles.indexOf(EOD.role) < 0) EOD.role = EOD.role === 'other' ? 'admin' : 'sc'; EOD.date = r.date;
      eodVenuesFor(r.date).then(function (v) { EOD.venues = v; renderEod(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }; });
    $('eodBody').querySelectorAll('[data-role]').forEach(function (b) { b.onclick = function () { EOD.role = b.getAttribute('data-role'); EOD.date = $('eodDate').value; b.parentNode.querySelectorAll('.chip-btn').forEach(function (c) { c.classList.toggle('on', c === b); }); }; });
    // Venue list follows the date picked, not today: a report filed the
    // morning after still offers the venues that were running that day.
    $('eodDate').onchange = async function () {
      var d = $('eodDate').value; if (!d) return; EOD.date = d;
      var sel = $('eodVenue'), cur = sel.value;
      $('eodVenueHint').textContent = t('eodVenueLoading');
      try { EOD.venues = await eodVenuesFor(d); } catch (err) { EOD.venues = []; }
      var list = EOD.venues.slice(); if (cur && list.indexOf(cur) < 0) list.unshift(cur);
      sel.innerHTML = venueOpts(list, cur);
      $('eodVenueHint').textContent = EOD.venues.length ? t('eodVenueHint') : t('eodVenueNone');
    };
    $('eodFile').onclick = async function () {
      var tin = $('eodIn').value, tout = $('eodOut').value;
      if (!tin || !tout) { say('eodMsg', t('eodBothTimes'), 'bad'); return; }
      var b = $('eodFile'); b.disabled = true; b.textContent = t('eodFiling');
      var venue = $('eodVenue').value, ev = null;
      S.events.forEach(function (x) { if (!ev && (x.venues || []).some(function (v) { return key(v) === key(venue); })) ev = x; });
      var who = EOD.edit && canEditAny ? EOD.edit.staff_name : (S.me.first_name + ' ' + S.me.last_name);
      var whoEl = $('eodWho');
      if (!EOD.edit && canEditAny && whoEl && whoEl.value.trim()) who = whoEl.value.trim();
      try {
        var jr = await sb.rpc('hub_eod', { p: { event: ev ? ev.id : '', date: $('eodDate').value, venue: venue, staff_name: who, role: EOD.role, time_in: tin, time_out: tout, notes: $('eodNotes').value.trim() } });
        if (jr.error) throw new Error(jr.error.message);
        var j = jr.data || {};
        if (!j.ok) throw new Error('error');
        var wasEdit = !!EOD.edit; EOD.edit = null; EOD.date = '';
        await loadEod(); renderEod();
        say('eodMsg', t(wasEdit || j.updated ? 'eodUpdated' : 'eodFiled') + (j.hours != null ? ' ' + j.hours + ' ' + t('eodHours') + '.' : ''), 'good');
        $('eodMsg').scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (err) { b.disabled = false; b.textContent = t(EOD.edit ? 'eodUpdate' : 'eodFile'); say('eodMsg', t('reviewFailed') + ' ' + (err.message || ''), 'bad'); }
    };
  }

  // ── State view: the program by year (SRA / SYRA / SDRO / ADMIN) ───
  var ST = { rows: [], year: null, table: false };
  async function loadState_() {
    // 1,600+ rows now that ZIPs are in; the database hands back 1,000 per
    // request, so page through, or the far ZIPs silently vanish.
    var r = await fetchAll(function () { return sb.from('program_years').select('year,metric,segment,value,note').order('year').order('metric').order('segment'); });
    if (r.error) throw r.error;
    ST.rows = r.data || [];
    // Live season numbers from the same view the Coverage tab uses.
    try { var cov = await sb.rpc('coverage_rows'); ST.cov = cov.data || []; } catch (e) { ST.cov = []; }
    // Season in review's numbers for the last two questions. In January and
    // February the year just played is the one worth reading.
    var now0 = new Date(), py = now0.getFullYear() - (now0.getMonth() < 2 ? 1 : 0);
    if (!PILLS.ok) { var pc = await within(sb.rpc('pill_counts'), 8000); if (!pc.error && pc.data && pc.data.review != null) { PILLS.d = pc.data; PILLS.ok = true; PILLS.at = Date.now(); } }
    ST.prog = null; try { var pr0 = await sb.rpc('program_year', { p_year: py }); ST.prog = pr0 && !pr0.error && pr0.data && pr0.data.year ? pr0.data : null; } catch (e) { ST.prog = null; }
    try { var fs = await sb.rpc('fitness_summary'); ST.fit = fs.data || []; } catch (e) { ST.fit = []; }
    try { var er = await sb.rpc('err_recent'); ST.errs = er.data || []; } catch (e3) { ST.errs = []; }
    try { var ac = await sb.rpc('crest_academy_stats'); ST.acad = ac.data || null; } catch (e) { ST.acad = null; }
    try { var sn = await sb.from('registration_snapshots').select('season,taken_on,licensed,first_year,continuing,gap_return').order('taken_on'); ST.snaps = sn.data || []; } catch (e) { ST.snaps = []; }
    // ZIP centroids and the fields we use, static files in this folder.
    if (!ST.zips) { try { ST.zips = await fetch('zips.json?v=' + VERSION).then(function (x) { return x.json(); }); } catch (e) { ST.zips = {}; } }
    ST.venues = {}; try { (await loadVenues_()).forEach(function (v) { if (v.lat != null && v.lon != null) ST.venues[v.name] = [Number(v.lat), Number(v.lon)]; }); } catch (e) {}
  }
  // Colorado is a rectangle: lon -109.05 to -102.04, lat 37.0 to 41.0. Plain scaling is a map.
  function stMap(Y) {
    var W = 360, H = 206, L = -109.06, R = -102.04, T = 41.0, B = 36.99;
    var px = function (lon) { return (lon - L) / (R - L) * W; }, py = function (lat) { return (T - lat) / (T - B) * H; };
    var miles = function (a, b) { var dLat = (a[0] - b[0]) * 69, dLon = (a[1] - b[1]) * 69 * Math.cos(a[0] * Math.PI / 180); return Math.sqrt(dLat * dLat + dLon * dLon); };
    var radius = ST.radius || 25, pts = [], total = 0, near = 0, unknown = 0, byVenue = {};
    var vnames = Object.keys(ST.venues || {});
    vnames.forEach(function (v) { byVenue[v] = 0; });
    ST.rows.forEach(function (r) {
      if (r.year !== Y || r.metric !== 'zip') return;
      total += r.value; var z = ST.zips[r.segment]; if (!z) { unknown += r.value; return; }
      var isNear = false;
      vnames.forEach(function (v) { if (miles(z, ST.venues[v]) <= radius) { byVenue[v] += r.value; isNear = true; } });
      if (isNear) near += r.value;
      pts.push({ zip: r.segment, city: z[2], n: r.value, x: px(z[1]), y: py(z[0]), near: isNear });
    });
    if (!pts.length) return '';
    pts.sort(function (a, b) { return b.n - a.n; });
    // Search: a ZIP or a venue name. The match becomes the focus point.
    var q = (ST.q || '').trim(), focus = null, focusLabel = '', focusHtml = '';
    if (/^\d{5}$/.test(q)) { var fz = ST.zips[q]; if (fz) { focus = fz; focusLabel = q + ' ' + fz[2]; } }
    else if (q) { var qk = q.toLowerCase(); var hit = vnames.filter(function (v) { return v.toLowerCase().indexOf(qk) >= 0; })[0]; if (hit) { focus = ST.venues[hit]; focusLabel = hit; } }
    if (q && !focus) focusHtml = '<div class="msg bad">' + esc(t('stNoMatch')) + '</div>';
    if (focus) {
      var around = pts.filter(function (p) { var z = ST.zips[p.zip]; return miles(z, focus) <= radius; }).sort(function (a, b) { return b.n - a.n; });
      var sum = 0; around.forEach(function (p) { sum += p.n; });
      var here = /^\d{5}$/.test(q) ? pts.filter(function (p) { return p.zip === q; })[0] : null;
      focusHtml = '<div class="card" style="border-color:var(--gold);gap:4px;margin:8px 0 0"><b>' + esc(focusLabel) + '</b>' + (here ? '<div>' + esc(t('stZipHere').replace('{n}', fmtN(here.n)).replace('{y}', Y)) + '</div>' : (/^\d{5}$/.test(q) ? '<div>' + esc(t('stZipHere').replace('{n}', '0').replace('{y}', Y)) + '</div>' : '')) +
        '<div><b>' + fmtN(sum) + '</b> ' + esc(t('stWithin').replace('{r}', radius)) + '</div>' + hbars(around.slice(0, 10).map(function (p) { return { l: p.city + ' ' + p.zip, v: p.n }; }), sum) + '</div>';
    }
    var max = pts[0].n, rad = function (n) { return 2 + 14 * Math.sqrt(n / max); };
    var cities = [['Denver', 39.7392, -104.9903], ['Boulder', 40.015, -105.2705], ['Fort Collins', 40.5853, -105.0844], ['Colorado Springs', 38.8339, -104.8214], ['Pueblo', 38.2544, -104.6091], ['Grand Junction', 39.0639, -108.5506], ['Durango', 37.2753, -107.8801], ['Greeley', 40.4233, -104.7091], ['Alamosa', 37.4695, -105.87]];
    var cityLabels = cities.map(function (c) { return '<circle cx="' + px(c[2]) + '" cy="' + py(c[1]) + '" r="1.5" class="citydot"/><text x="' + (px(c[2]) + 4) + '" y="' + (py(c[1]) + 3) + '" class="city">' + esc(c[0]) + '</text>'; }).join('');
    var svg = '<svg class="chart map" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('stMapTitle')) + '"><rect x="0.5" y="0.5" width="' + (W - 1) + '" height="' + (H - 1) + '" class="state"/>' +
      pts.slice().reverse().map(function (p) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + rad(p.n).toFixed(1) + '" class="ref' + (p.near ? ' near' : '') + '"><title>' + esc(p.zip + ' ' + p.city + ': ' + p.n) + '</title></circle>'; }).join('') +
      vnames.map(function (v) { var c = ST.venues[v]; return '<g class="venue-pin"><circle cx="' + px(c[1]) + '" cy="' + py(c[0]) + '" r="' + (radius / 69 / (R - L) * W).toFixed(1) + '" class="ring"/><path d="M' + px(c[1]) + ' ' + py(c[0]) + ' l-4 -9 a4 4 0 1 1 8 0 z" class="pin"><title>' + esc(v) + '</title></path></g>'; }).join('') + (focus ? '<circle cx="' + px(focus[1]) + '" cy="' + py(focus[0]) + '" r="' + (radius / 69 / (R - L) * W).toFixed(1) + '" class="focusring"/><circle cx="' + px(focus[1]) + '" cy="' + py(focus[0]) + '" r="3" class="focusdot"/>' : '') + cityLabels + '</svg>';
    var top = pts.slice(0, 8);
    var vlist = vnames.map(function (v) { return { v: v, n: byVenue[v] }; }).sort(function (a, b) { return b.n - a.n; });
    return '<div class="card chartcard wide"><b>' + esc(t('stMapTitle')) + '</b><div class="hint">' + esc(t('stMapHint').replace('{y}', Y)) + '</div>' +
      '<div class="go"><input id="stQ" placeholder="' + esc(t('stSearchPh')) + '" value="' + esc(q) + '" style="font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)"><button class="btn outline" id="stQGo">' + esc(t('go')) + '</button></div>' + svg +
      '<div class="legend"><span><i class="sw" style="background:var(--c1)"></i>' + esc(t('stMapRefs')) + '</span><span><i class="sw" style="background:var(--c2)"></i>' + esc(t('stMapNear')) + '</span><span><i class="sw" style="background:var(--c3)"></i>' + esc(t('stMapField')) + '</span></div>' +
      '<div class="chips" style="margin-top:6px">' + [10, 25, 50].map(function (m) { return '<button class="chip-btn' + (radius === m ? ' on' : '') + '" data-radius="' + m + '">' + m + ' ' + esc(t('stMiles')) + '</button>'; }).join('') + '</div>' +
      focusHtml +
      '<div style="margin-top:6px"><b>' + fmtN(near) + '</b> ' + esc(t('stNearBody').replace('{p}', pct(near, total - unknown) || 0).replace('{r}', radius)) + '</div>' +
      hbars(vlist.map(function (x) { return { l: x.v, v: x.n }; }), 0) +
      '<div class="hint" style="margin-top:8px"><b>' + esc(t('stTopZips')) + '</b> ' + top.map(function (p) { return esc(p.city) + ' ' + p.zip + ' (' + fmtN(p.n) + ')'; }).join(', ') + '.' + (unknown ? ' ' + esc(t('stZipUnknown').replace('{n}', fmtN(unknown))) : '') + '</div>' +
      '<div class="hint">' + esc(t('stVenuesHint')) + '</div></div>';
  }
  async function loadState() { return load(loadState_()); }
  function stVal(y, m, s) { var v = null; ST.rows.forEach(function (r) { if (r.year === y && r.metric === m && r.segment === (s || 'all')) v = r.value; }); return v; }
  function stNote(y) { var n = ''; ST.rows.forEach(function (r) { if (r.year === y && r.metric === 'referees' && r.note) n = r.note; }); return n; }
  function stYears(m) { var ys = {}; ST.rows.forEach(function (r) { if (r.metric === m) ys[r.year] = 1; }); return Object.keys(ys).map(Number).sort(); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : null; }
  function fmtN(n) { return n == null ? '' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  // Small SVG charts. One axis each, thin marks, labels in ink, series in --c1/--c2/--c3.
  function svgBars(labels, values, opt) {
    opt = opt || {}; var W = 360, H = 190, L = 34, R = 8, T = 18, B = 26, n = values.length;
    var max = Math.max.apply(null, values.filter(function (v) { return v != null; }).concat([1]));
    var pw = (W - L - R) / n, bw = Math.max(4, pw - 3), ch = H - T - B;
    var ticks = [0, 0.5, 1].map(function (f) { return Math.round(max * f); });
    var out = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || '') + '">';
    ticks.forEach(function (tv) { var y = T + ch - ch * tv / max; out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" class="tick" text-anchor="end">' + fmtN(tv) + '</text>'; });
    values.forEach(function (v, i) {
      if (v == null) return;
      var x = L + i * pw + (pw - bw) / 2, h = ch * v / max, y = T + ch - h;
      var cls = opt.dim && opt.dim(i) ? ' dim' : '';
      out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="3" class="bb c1' + cls + '"><title>' + esc(labels[i] + ': ' + fmtN(v)) + '</title></rect>';
      if (!opt.labelsOn || opt.labelsOn(i, v)) out += '<text x="' + (x + bw / 2) + '" y="' + (y - 4) + '" class="val" text-anchor="middle">' + fmtN(v) + '</text>';
    });
    labels.forEach(function (l, i) { if (n > 8 && !opt.allLabels && i % 2 === 1 && i !== n - 1) return; out += '<text x="' + (L + i * pw + pw / 2) + '" y="' + (H - 8) + '" class="tick" text-anchor="middle">' + esc(String(l).replace(/^20(\d\d)$/, "'$1")) + '</text>'; });
    return out + '</svg>';
  }
  function svgStack(labels, series, opt) {
    opt = opt || {}; var W = 360, H = 190, L = 34, R = 8, T = 18, B = 26, n = labels.length;
    var totals = labels.map(function (_, i) { return series.reduce(function (a, s) { return a + (s.values[i] || 0); }, 0); });
    var max = Math.max.apply(null, totals.concat([1])), pw = (W - L - R) / n, bw = Math.max(4, Math.min(44, pw - 6)), ch = H - T - B;
    var out = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || '') + '">';
    [0, 0.5, 1].forEach(function (f) { var tv = Math.round(max * f), y = T + ch - ch * tv / max; out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" class="tick" text-anchor="end">' + fmtN(tv) + '</text>'; });
    labels.forEach(function (l, i) {
      var x = L + i * pw + (pw - bw) / 2, yTop = T + ch;
      series.forEach(function (s, k) {
        var v = s.values[i] || 0, h = ch * v / max; yTop -= h;
        out += '<rect x="' + x + '" y="' + (yTop + (k ? 2 : 0)) + '" width="' + bw + '" height="' + Math.max(0, h - (k ? 2 : 0)) + '" rx="2" class="bb c' + (k + 1) + '"><title>' + esc(l + ', ' + s.name + ': ' + fmtN(v)) + '</title></rect>';
        if (h > 16) out += '<text x="' + (x + bw / 2) + '" y="' + (yTop + h / 2 + 4) + '" class="inval" text-anchor="middle">' + fmtN(v) + '</text>';
      });
      out += '<text x="' + (x + bw / 2) + '" y="' + (yTop - 4) + '" class="val" text-anchor="middle">' + fmtN(totals[i]) + '</text>';
      out += '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" class="tick" text-anchor="middle">' + esc(String(l)) + '</text>';
    });
    out += '</svg><div class="legend">' + series.map(function (s, k) { return '<span><i class="sw c' + (k + 1) + '"></i>' + esc(s.name) + '</span>'; }).join('') + '</div>';
    return out;
  }
  function svgLines(labels, series, opt) {
    opt = opt || {}; var pc = opt.unit == null, W = 360, H = 190, L = pc ? 34 : 40, R = pc ? 44 : 58, T = 14, B = 26, n = labels.length, ch = H - T - B, pw = (W - L - R) / Math.max(1, n - 1);
    // Percents by default. With opt.unit = '' the values are counts: the scale fits them (17 Dec i).
    var top = 0; series.forEach(function (s) { s.values.forEach(function (v) { if (v != null && v > top) top = v; }); });
    var p10 = Math.pow(10, Math.floor(Math.log(Math.max(1, top)) / Math.LN10)), nice = [1, 2, 2.5, 5, 10].map(function (k) { return k * p10; }).filter(function (k) { return k >= top; })[0] || 10 * p10;
    var max = opt.max || (pc ? 100 : nice), show = function (v) { return pc ? v + '%' : fmtN(v); }, px = function (i) { return L + (opt.xs ? opt.xs[i] * (W - L - R) : i * pw); }, rad = !pc && n > 12 ? 2.5 : 4;
    var out = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || '') + '">';
    [0, max / 2, max].forEach(function (tv) { var y = T + ch - ch * tv / max; out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" class="tick" text-anchor="end">' + esc(show(tv)) + '</text>'; });
    labels.forEach(function (l, i) { if (opt.ticks && !opt.ticks[i]) return; out += '<text x="' + px(i) + '" y="' + (H - 8) + '" class="tick" text-anchor="middle">' + esc(String(l)) + '</text>'; });
    var ends = [];
    series.forEach(function (s, k) {
      var pts = [], last = null;
      s.values.forEach(function (v, i) { if (v == null) return; var x = px(i), y = T + ch - ch * v / max; pts.push(x + ',' + y); last = { x: x, y: y, v: v }; });
      if (!pts.length) return;
      out += '<polyline points="' + pts.join(' ') + '" class="line c' + (k + 1) + '"/>';
      s.values.forEach(function (v, i) { if (v == null) return; var x = px(i), y = T + ch - ch * v / max; out += '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" class="dot c' + (k + 1) + '"><title>' + esc(labels[i] + ', ' + s.name + ': ' + show(v)) + '</title></circle>'; });
      ends.push({ x: last.x, y: last.y, v: last.v, k: k });
    });
    // End labels: value only (the legend names the series), pushed apart so they never overlap.
    ends.sort(function (a, b) { return a.y - b.y; });
    for (var e = 1; e < ends.length; e++) if (ends[e].y - ends[e - 1].y < 13) ends[e].y = ends[e - 1].y + 13;
    ends.forEach(function (e) { out += '<text x="' + (e.x + 8) + '" y="' + (e.y + 4) + '" class="val"><tspan class="sw' + (e.k + 1) + '">\u25CF</tspan> ' + esc(show(e.v)) + '</text>'; });
    out += '</svg><div class="legend">' + series.map(function (s, k) { return '<span><i class="sw c' + (k + 1) + '"></i>' + esc(s.name) + '</span>'; }).join('') + '</div>';
    return out;
  }
  function hbars(items, total, suffix) {
    var max = Math.max.apply(null, items.map(function (i) { return i.v || 0; }).concat([1]));
    return '<div class="hbars">' + items.map(function (i) {
      return '<div class="hb"><div class="hl">' + esc(i.l) + (i.d != null ? ' <span class="delta ' + (i.d > 0 ? 'up' : i.d < 0 ? 'down' : '') + '">' + (i.d > 0 ? '+' : '') + fmtN(i.d) + '</span>' : '') + '</div><div class="ht"><i style="width:' + Math.round(100 * (i.v || 0) / max) + '%"></i></div><div class="hv">' + fmtN(i.v || 0) + (suffix || '') + (total ? ' <span class="hint">' + pct(i.v || 0, total) + '%</span>' : '') + '</div></div>';
    }).join('') + '</div>';
  }
  // Hub use (184): who has signed in, by group, with new sign-ins by week
  // and the referee coaches still to come in. The CSV lists every person
  // who has signed in with their first and latest sign-in.
  function usageHtml() {
    var u = ST.usage; if (!u || !u.groups) return '';
    var pct = function (a, b) { return b ? Math.round(1000 * a / b) / 10 + '%' : ''; };
    var rows = u.groups.map(function (g) {
      return '<tr><td><b>' + esc(t('use.' + g.key)) + '</b></td><td>' + g.on_file + '</td><td><b>' + g.signed_in + '</b> <span class="hint">' + pct(g.signed_in, g.on_file) + '</span></td><td>' + g.last30 + '</td><td>' + g.new30 + '</td><td>' + g.read_note + '</td><td>' + g.evaluated + '</td></tr>';
    }).join('');
    var wk = u.weeks || [], max = Math.max.apply(null, wk.map(function (w) { return w.n; }).concat([1]));
    var bars = wk.length ? '<div class="pad"><div class="hint" style="font-weight:700">' + esc(t('useWeeks')) + '</div>' + wk.map(function (w) {
      return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><span class="hint" style="width:64px;flex-shrink:0">' + esc(dayShort(w.week)) + '</span><div style="height:12px;border-radius:3px;background:var(--gold);width:' + Math.max(2, Math.round(70 * w.n / max)) + '%"></div><b>' + w.n + '</b></div>';
    }).join('') + '</div>' : '';
    var out = u.coaches_out || [];
    return '<div class="disp h2">' + esc(t('useTitle')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('useLead')) + '</div>' +
      '<div class="pad" style="overflow-x:auto"><table class="dt"><thead><tr><th></th><th>' + esc(t('useOnFile')) + '</th><th>' + esc(t('useSignedIn')) + '</th><th>' + esc(t('useLast30')) + '</th><th>' + esc(t('useNew30')) + '</th><th>' + esc(t('useReadNote')) + '</th><th>' + esc(t('useEvaluated')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      bars +
      (out.length ? fold('usecoaches', t('useCoachesOut'), out.length, '<div class="pad">' + out.map(function (n) { return '<div class="rowline"><div>' + esc(n) + '</div></div>'; }).join('') + '</div>', false) : '') +
      '<div class="pad no-print"><button class="btn outline small" id="useCsv">' + esc(t('useCsv')) + '</button></div>';
  }
  // Visits (185): drawn only for the two people the report answers.
  function visitsHtml() {
    var v = ST.visits; if (!v) return '';
    var days = (v.by_day || []).slice(-14), max = Math.max.apply(null, days.map(function (d) { return d.people; }).concat([1]));
    var bars = days.map(function (d) {
      return '<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><span class="hint" style="width:64px;flex-shrink:0">' + esc(dayShort(d.day)) + '</span><div style="height:12px;border-radius:3px;background:var(--green);width:' + Math.max(2, Math.round(70 * d.people / max)) + '%"></div><b>' + d.people + '</b><span class="hint">' + d.visits + '</span></div>';
    }).join('');
    var scr = (v.by_screen || []).map(function (x) { return '<tr><td>' + esc(x.screen) + '</td><td>' + x.people + '</td><td>' + x.visits + '</td></tr>'; }).join('');
    return '<div class="disp h2">' + esc(t('visTitle')) + '</div><div class="pad hint" style="padding-top:0">' + esc(t('visLead')) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + (v.people || 0) + '</b><i>' + esc(t('visPeople')) + '</i></div><div class="stat"><b>' + (v.visits || 0) + '</b><i>' + esc(t('visOpens')) + '</i></div></div>' +
      (bars ? '<div class="pad"><div class="hint" style="font-weight:700">' + esc(t('visByDay')) + '</div>' + bars + '</div>' : '<div class="pad hint">' + esc(t('visNone')) + '</div>') +
      (scr ? fold('visscreens', t('visByScreen'), (v.by_screen || []).length, '<div class="pad"><table class="dt"><thead><tr><th>' + esc(t('visScreen')) + '</th><th>' + esc(t('visPeople')) + '</th><th>' + esc(t('visOpens')) + '</th></tr></thead><tbody>' + scr + '</tbody></table></div>', false) : '') +
      ((v.who || []).length ? '<div class="pad no-print"><button class="btn outline small" id="visCsv">' + esc(t('visCsv')) + '</button></div>' : '');
  }
  // The yearly US Soccer State Referee Report, Colorado page (25-26, and 24-25
  // for the year before). Change these when the next report lands.
  var USSF = { ret: 54, retPrev: 57, nat: 60 };
  function renderState() {
    var fileYears = stYears('level'), allYears = stYears('referees');
    var topY = fileYears[fileYears.length - 1], open = openYear(topY, stVal(topY, 'referees'));
    var full = fileYears.filter(function (y) { return y !== open; });
    var latest = full[full.length - 1], prev = full[full.length - 2];
    if (!latest) { $('stateBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('ldPart')) + '</div></div>'; return; }
    if (!ST.year || fileYears.indexOf(ST.year) < 0) ST.year = latest;
    var Y = ST.year, P = full[full.indexOf(Y) - 1] || null;
    var tot = stVal(latest, 'referees'), totP = stVal(prev, 'referees');
    var tile = function (big, label, sub) { return '<div class="stat"><b>' + big + '</b><i>' + esc(label) + '</i>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>'; };
    var openN = open ? stVal(open, 'referees') : null;
    // The page asks five questions and answers each with one number. The
    // charts live below, in folds, one tap away.
    var P0 = ST.prog, N0 = function (v) { return Number(v) || 0; }, pick = function (k, o) { var x = t(k); Object.keys(o).forEach(function (q) { x = x.replace('{' + q + '}', o[q]); }); return x; };
    var ask = function (q, big, line, more) { return '<section class="card ask"><h2>' + esc(q) + '</h2><div class="ans"><b>' + big + '</b><p>' + esc(line) + '</p></div>' + (more || '') + '</section>'; };
    var askBar = function (l, v, cls) { return '<div class="ab"><span>' + esc(l) + '</span><i><u class="' + (cls || '') + '" style="width:' + Math.max(1, Math.min(100, v)) + '%"></u></i><b>' + v + '%</b></div>'; };
    var oy = open || Number(latest) + 1, reg = regCount(oy, open ? { n: openN, back: stVal(open, 'retained_from_prev'), first: stVal(open, 'new'), gap: stVal(open, 'gap_return') } : null, ST.snaps);
    var todo = [], ends = latest + '-12-31', gap = reg ? Math.round((tot - reg.back) / 100) * 100 : 0;
    if (reg && gap > 0) todo.push('<li>' + esc(pick(todayStr() <= ends ? 'sqTodoRenew' : 'sqTodoRenewed', { n: fmtN(gap), y: latest, o: oy })) + '</li>');
    var waiting = PILLS.ok ? N0(PILLS.d.review) : 0;   // the same count as on Your day and in Feedback review
    if (waiting) todo.push('<li>' + (iCan('review') ? '<a href="#review">' : '') + esc(pick(waiting === 1 ? 'sqTodoNote' : 'sqTodoNotes', { n: waiting })) + (iCan('review') ? '</a>' : '') + '</li>');
    var html = todo.length ? '<section class="card asktodo"><h2>' + esc(t('sqTodo')) + '</h2><ul>' + todo.join('') + '</ul></section>' : '';
    // 1. How many
    var five = allYears.filter(function (y) { return y !== open; }).slice(-5), fmax = Math.max.apply(null, five.map(function (y) { return N0(stVal(y, 'referees')); }).concat([1])), dt0 = tot - totP;
    html += ask(t('sqMany'), fmtN(tot), pick(dt0 < 0 ? 'sqManyDown' : dt0 > 0 ? 'sqManyUp' : 'sqManySame', { y: latest, n: fmtN(Math.abs(dt0)), p: prev }),
      '<div class="yrs">' + five.map(function (y) { var v = N0(stVal(y, 'referees')); return '<div><b>' + fmtN(v) + '</b><i style="height:' + Math.round(56 * v / fmax) + 'px"' + (y === latest ? ' class="now"' : '') + '></i><span>' + y + '</span></div>'; }).join('') + '</div>');
    // 2. Do they come back. US Soccer's own figures, so the state and the country are counted the same way.
    var fr = stVal(latest, 'first_year_retained'), fp = stVal(latest, 'first_year_pool'), rA = stVal(latest, 'retained_from_prev'), pA = stVal(latest, 'prev_total');
    var f1 = pct(fr, fp), f2 = fr != null && rA != null ? pct(rA - fr, pA - fp) : null;
    html += ask(t('sqBack'), USSF.ret + '%', pick('sqBackLine', { n: USSF.nat, p: USSF.retPrev }),
      f1 != null && f2 != null ? '<div class="abs">' + askBar(t('sqFirst'), f1, f1 < f2 ? 'low' : '') + askBar(t('sqRest'), f2) + '</div>' + (f1 < f2 ? '<p class="say">' + esc(t('sqBackSay')) + '</p>' : '') + '<p class="src">' + esc(pick('sqBackSrc', { a: USSF.ret, n: USSF.nat })) + '</p>' : '');
    // 3. Next year
    if (reg) html += ask(pick('sqNext', { o: oy }), fmtN(reg.n), pick('sqNextLine', { o: oy }) + (reg.week > 0 ? ' ' + pick('sqNextWeek', { n: fmtN(reg.week) }) : ''),
      '<div class="two' + (reg.gap ? ' three' : '') + '"><div><b>' + fmtN(reg.back) + '</b><span>' + esc(pick('sqNextBack', { y: latest })) + '</span></div><div><b>' + fmtN(reg.first) + '</b><span>' + esc(t('sqNextFirst')) + '</span></div>' + (reg.gap ? '<div><b>' + fmtN(reg.gap) + '</b><span>' + esc(t('sqNextGap')) + '</span></div>' : '') + '</div>' + (reg.on ? '<p class="src">' + esc(pick('sqAsOf', { d: dayLong(reg.on) })) + '</p>' : ''));
    // 4 and 5. Is anyone watching them, and who. Season in review's numbers.
    if (P0 && N0(P0.officials)) {
      var sp = pct(N0(P0.officials_with_feedback), N0(P0.officials));
      html += ask(t('sqSeen'), sp + '%', pick('sqSeenLine', { a: fmtN(N0(P0.officials_with_feedback)), b: fmtN(N0(P0.officials)), y: P0.year }), '<div class="abs">' + '<div class="ab solo"><i><u style="width:' + Math.max(1, sp) + '%"></u></i></div></div>');
      var co = (P0.coaches || []).slice().sort(function (a, b) { return N0(b.officials) - N0(a.officials) || N0(b.written) - N0(a.written); });
      var crow = function (c) { return '<tr><td>' + esc(c.name || '') + '</td><td class="n">' + N0(c.officials) + '</td><td class="n">' + esc(c.last ? new Date(c.last + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short', day: 'numeric' }) : '') + '</td></tr>'; };
      if (co.length) html += ask(t('sqWho'), fmtN(co.length), pick(co.length === 1 ? 'sqWhoOne' : 'sqWhoLine', { y: P0.year }),
        '<table class="dt"><thead><tr><th>' + esc(t('sqCoach')) + '</th><th class="n">' + esc(t('sqRefsSeen')) + '</th><th class="n">' + esc(t('sqLast')) + '</th></tr></thead><tbody>' + co.slice(0, 5).map(crow).join('') + '</tbody></table>' + '<a class="askgo" href="#program/' + P0.year + '">' + esc(t('sqAll')) + '</a>');
      html += '<section class="card ask"><h2>' + esc(pick('sqGrow', { y: P0.year })) + '</h2><div class="two"><div><b>' + fmtN(N0(P0.evals_complete)) + '</b><span>' + esc(t('sqEvals')) + '</span></div><div><b>' + fmtN(N0(P0.fitness_passed)) + '</b><span>' + esc(t('sqFit')) + '</span></div></div></section>';
    }
    // Everything else, folded. Each part collects its own cards.
    var simple = html, part = { trend: '', year: '', data: '' };
    html = '';
    // Official US Soccer State Referee Report, RY 25-26 Colorado page, received
    // 28 Oct 2026. Static by design; replace when the next annual report lands.
    html += '<div class="card half" style="border-color:var(--gold);gap:6px"><b>' + esc(t('ussfTitle').replace('{y}', '25-26')) + '</b>' +
      '<div class="stats" style="margin:0">' +
      '<div class="stat"><b>' + USSF.ret + '%</b><i>' + esc(t('ussfRet')) + '</i><div class="sub"><span class="delta down">' + esc(t('ussfNat').replace('{n}', USSF.nat)) + '</span></div></div>' +
      '<div class="stat"><b>3,066</b><i>' + esc(t('ussfLic')) + '</i><div class="sub"><span class="delta up">+0.2%</span></div></div>' +
      '<div class="stat"><b>1,559</b><i>' + esc(t('ussfYouth')) + '</i><div class="sub"><span class="delta down">-2.5%</span></div></div>' +
      '</div><div class="hint">' + esc(t('ussfSrc')) + '</div></div>';
    // The Academy pipeline: cohort sizes and who still holds a badge.
    // Positive numbers only by design; campaign tracking stays off screens.
    // 106 returns { years, students, active } with distinct people in the
    // totals; the bare array (103) summed class memberships and counted a
    // two-year student twice.
    var acYears = ST.acad && (ST.acad.years || (ST.acad.length ? ST.acad : null));
    if (acYears && acYears.length) {
      var acTot = 0, acAct = 0;
      acYears.forEach(function (a) { acTot += a.students; acAct += a.active; });
      if (ST.acad.students != null) { acTot = ST.acad.students; acAct = ST.acad.active; }
      html += '<div class="card half" style="gap:6px"><b>' + esc(t('acadTitle')) + '</b><div class="stats" style="margin:0">' +
        acYears.map(function (a) { return '<div class="stat"><b>' + fmtN(a.students) + '</b><i>' + esc(t('acadClass').replace('{y}', a.class_year)) + '</i></div>'; }).join('') +
        '</div><div>' + esc(t('acadActive').replace('{n}', fmtN(acAct)).replace('{t}', fmtN(acTot))) + '</div>' +
        '<div class="hint">' + esc(t('acadHint')) + '</div></div>';
    }
    // The open-year card moved into the hero; its note rides the hint line.
    // 1. Referees by year
    var trendYears = allYears.filter(function (y) { return y !== open; });
    var tv = trendYears.map(function (y) { return stVal(y, 'referees'); });
    var peak = Math.max.apply(null, tv);
    html += '<div class="disp h2">' + esc(t('stByYear')) + '</div><div class="card chartcard">' + svgBars(trendYears, tv, { label: t('stByYear'), labelsOn: function (i, v) { return i === 0 || i === tv.length - 1 || (v === peak && i < tv.length - 2); }, dim: function (i) { return stVal(trendYears[i], 'source', 'file') == null; } }) + '<div class="hint">' + esc(t('stByYearHint')) + '</div></div>';
    // 2. New vs returning
    var nrYears = full.filter(function (y) { return stVal(y, 'new') != null && stVal(y, 'returning') != null; });
    var split = nrYears.length && nrYears.every(function (y) { return stVal(y, 'continuing') != null; });
    if (nrYears.length) html += '<div class="disp h2">' + esc(t('stNewReturning')) + '</div><div class="card chartcard">' + svgStack(nrYears, split ?
      [{ name: t('stContinuing'), values: nrYears.map(function (y) { return stVal(y, 'continuing'); }) }, { name: t('stGapReturn'), values: nrYears.map(function (y) { return stVal(y, 'gap_return'); }) }, { name: t('stFirstTime'), values: nrYears.map(function (y) { return stVal(y, 'new'); }) }] :
      [{ name: t('stReturning'), values: nrYears.map(function (y) { return stVal(y, 'returning'); }) }, { name: t('stFirstTime'), values: nrYears.map(function (y) { return stVal(y, 'new'); }) }], { label: t('stNewReturning') }) + (split ? '<div class="hint">' + esc(t('stGapHint')) + '</div>' : '') + '</div>';
    // The coming season, week by week: every Learning Center load adds a point.
    var openY = open || Number(latest) + 1, snaps = (ST.snaps || []).filter(function (r) { return Number(r.season) === Number(openY); });
    if (snaps.length) {
      var last = snaps[snaps.length - 1], prevWeek = snaps.filter(function (r) { return r.taken_on <= new Date(Date.parse(last.taken_on) - 6 * 86400000).toISOString().slice(0, 10); }).pop();
      var labels = snaps.map(function (r) { return new Date(r.taken_on + 'T12:00:00').toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { day: 'numeric', month: 'short' }); });
      // Points sit where their dates fall, and only a few dates are written under them, never touching.
      var t0 = Date.parse(snaps[0].taken_on), t1 = Date.parse(last.taken_on), xs = snaps.map(function (r) { return t1 > t0 ? (Date.parse(r.taken_on) - t0) / (t1 - t0) : 0; });
      var ticks = xs.map(function () { return false; }), lastShown = -1; ticks[xs.length - 1] = true;
      xs.forEach(function (x, i) { if (i === xs.length - 1) return; if ((lastShown < 0 || x - xs[lastShown] >= 0.2) && 1 - x >= 0.2) { ticks[i] = true; lastShown = i; } });
      html += '<div class="card chartcard" style="gap:6px"><b>' + esc(t('stPace').replace('{y}', openY)) + '</b><div class="hint">' + esc(t('stPaceLine').replace('{n}', fmtN(last.licensed)).replace('{d}', dayLong(last.taken_on)) + (prevWeek && prevWeek !== last ? ' ' + esc(t('stPaceWeek').replace('{n}', fmtN(last.licensed - prevWeek.licensed))) : '')) + '</div>' +
        (snaps.length > 1 ? svgLines(labels, [{ name: t('stReferees').replace('{y}', openY), short: '', values: snaps.map(function (r) { return r.licensed; }) }, { name: t('stContinuing'), short: '', values: snaps.map(function (r) { return r.continuing; }) }, { name: t('stFirstTime'), short: '', values: snaps.map(function (r) { return r.first_year; }) }], { label: t('stPace').replace('{y}', openY), unit: '', xs: xs, ticks: ticks }) : '') + '</div>';
    }
    // Who comes back: of the referees who left after a year, the share that ever registered again.
    var lvYears = full.filter(function (y) { return stVal(y, 'leavers') != null && Number(y) <= Number(latest) - 2; });
    if (lvYears.length) html += '<div class="card half" style="gap:6px"><b>' + esc(t('stLeavers')) + '</b>' + hbars(lvYears.map(function (y) { return { l: String(y) + ', ' + fmtN(stVal(y, 'leavers')) + ' ' + t('stLeft') + ', ' + fmtN(stVal(y, 'leavers_back')) + ' ' + t('stCameBack'), v: pct(stVal(y, 'leavers_back'), stVal(y, 'leavers')) }; }), 0, '%') + '<div class="hint">' + esc(t('stLeaversHint')) + '</div></div>';
    // 3. Retention
    var rYears = full.filter(function (y) { return stVal(y, 'prev_total') != null; });
    if (rYears.length) html += '<div class="disp h2">' + esc(t('stRetentionTitle')) + '</div><div class="card chartcard">' + svgLines(rYears, [
      { name: t('stRetAll'), short: t('stRetAllShort'), values: rYears.map(function (y) { return pct(stVal(y, 'retained_from_prev'), stVal(y, 'prev_total')); }) },
      { name: t('stRetFirst'), short: t('stRetFirstShort'), values: rYears.map(function (y) { return pct(stVal(y, 'first_year_retained'), stVal(y, 'first_year_pool')); }) },
      { name: t('stRetU18'), short: t('stRetU18Short'), values: rYears.map(function (y) { return pct(stVal(y, 'u18_retained'), stVal(y, 'u18_pool')); }) }
    ], { label: t('stRetentionTitle') }) + '<div class="hint">' + esc(t('stRetentionHint')) + '</div></div>';
    // Notes on the data: any year that carries one, in order
    var noted = allYears.filter(function (y) { return stNote(y); });
    if (noted.length) html += '<div class="card half" style="gap:4px"><b>' + esc(t('stDataNotes')) + '</b>' + noted.map(function (y) { return '<div class="hint"><b>' + y + '</b> ' + esc(stNote(y)) + '</div>'; }).join('') + '</div>';
    part.trend = html; html = '';
    // 4. One year in detail
    var yt = stVal(Y, 'referees');
    var d = function (m, s) { var a = stVal(Y, m, s), b = P ? stVal(P, m, s) : null; return a != null && b != null ? a - b : null; };
    html += '<div class="disp h2">' + esc(t('stDetail')) + '</div><div class="pad"><div class="chips">' + fileYears.map(function (y) { return '<button class="chip-btn' + (Y === y ? ' on' : '') + '" data-styear="' + y + '">' + y + '</button>'; }).join('') + '</div><div class="hint" style="padding-top:6px">' + esc(fmtN(yt)) + ' ' + esc(t('stRefereesIn')) + ' ' + Y + (P ? '. ' + esc(t('stDeltaHint')).replace('{y}', P) : '') + '</div></div>' +
      '<div class="card half" style="gap:6px"><b>' + esc(t('stAge')) + '</b>' + hbars([['u18', t('ageU18')], ['18_24', '18 to 24'], ['25_39', '25 to 39'], ['40_54', '40 to 54'], ['55plus', '55+']].map(function (b) { return { l: b[1], v: stVal(Y, 'age', b[0]), d: d('age', b[0]) }; }), yt) + '</div>' +
      '<div class="card half" style="gap:6px"><b>' + esc(t('stGender')) + '</b>' + hbars([['m', t('genderM')], ['f', t('genderF')], ['other', t('genderOther')]].map(function (b) { return { l: b[1], v: stVal(Y, 'gender', b[0]), d: d('gender', b[0]) }; }), yt) + '</div>' +
      '<div class="card half" style="gap:6px"><b>' + esc(t('stLevel')) + '</b>' + hbars([['grassroots', t('lvlGrassroots')], ['regional', t('lvlRegional')], ['national', t('lvlNational')]].map(function (b) { return { l: b[1], v: stVal(Y, 'level', b[0]), d: d('level', b[0]) }; }), yt) + '</div>' +
      '<div class="card half" style="gap:6px"><b>' + esc(t('stStaff')) + '</b>' + hbars([['assignor', t('stAssignors')], ['mentor', t('stMentors')], ['coach', t('stCoaches')], ['instructor', t('stInstructors')]].map(function (b) { return { l: b[1], v: stVal(Y, 'staff', b[0]) || 0, d: d('staff', b[0]) }; }), 0) + '<div class="hint">' + esc(t('stStaffHint')) + '</div></div>';
    // This season, live: licensed vs working, and the feedback reach
    if (ST.cov && ST.cov.length) {
      var worked = ST.cov.length, seen = ST.cov.filter(function (r) { return r.notes > 0; }).length, rel = 0, rd = 0;
      ST.cov.forEach(function (r) { rel += r.released || 0; rd += r.read || 0; });
      html += '<div class="disp h2">' + esc(t('stSeason')) + '</div><div class="stats two">' + tile(fmtN(worked), t('stWorked'), tot ? '<span class="hint">' + pct(worked, tot) + '% ' + esc(t('stOfLicensed')) + '</span>' : '') + tile(fmtN(seen), t('stSeen'), '<span class="hint">' + pct(seen, worked) + '% ' + esc(t('stOfWorking')) + '</span>') + tile(fmtN(rel), t('stReleased'), '') + tile(rel ? pct(rd, rel) + '%' : '0%', t('stReadShare'), '') + '</div><div class="pad hint" style="padding-top:8px">' + esc(t('stSeasonHint')) + '</div>';
    }
    // Fitness tests, by standard, for the year in view
    var fitRows = (ST.fit || []).filter(function (r) { return Number(r.year) === Number(Y); });
    if (fitRows.length) html += '<div class="card half" style="gap:6px"><b>' + esc(t('stFitness')) + '</b>' + hbars(fitRows.map(function (r) { return { l: t('fitStd.' + stdKey(r)) + ', ' + t('sesPassed').toLowerCase() + (Number(r.tested) ? ' (' + pct(Number(r.passed), Number(r.tested)) + '% ' + t('stOfTested').replace('{n}', r.tested) + ')' : ''), v: Number(r.passed) }; }), Number(Y)) + '</div>';
    // Where they are, experience, ethnicity, compliance, registration month
    var regions = [['denver', t('regDenver')], ['north', t('regNorth')], ['springs', t('regSprings')], ['foothills', t('regFoothills')], ['west', t('regWest')], ['mountains', t('regMountains')], ['boulder', t('regBoulder')], ['pueblo', t('regPueblo')], ['south', t('regSouth')], ['southwest', t('regSouthwest')], ['plains', t('regPlains')], ['outside', t('regOutside')]];
    var regItems = regions.map(function (b) { return { l: b[1], v: stVal(Y, 'region', b[0]) || 0, d: d('region', b[0]) }; }).filter(function (i) { return i.v; }).sort(function (a, b) { return b.v - a.v; });
    if (regItems.length) html += '<div class="card half" style="gap:6px"><b>' + esc(t('stWhere')) + '</b>' + hbars(regItems, yt) + '<div class="hint">' + esc(t('stWhereHint')) + '</div></div>';
    html += stMap(Y);
    if (stVal(Y, 'experience', 'first') != null) html += '<div class="card half" style="gap:6px"><b>' + esc(t('stExperience')) + '</b>' + hbars([['first', t('expFirst')], ['1_3', t('exp13')], ['4_9', t('exp49')], ['10plus', t('exp10')]].map(function (b) { return { l: b[1], v: stVal(Y, 'experience', b[0]) || 0, d: d('experience', b[0]) }; }), yt) + '</div>';
    if (stVal(Y, 'ethnicity', 'white') != null) {
      var ethItems = [['white', t('ethWhite')], ['hispanic', t('ethHispanic')], ['two_or_more', t('ethTwo')], ['black', t('ethBlack')], ['asian', t('ethAsian')], ['native', t('ethNative')], ['hawaiian', t('ethHawaiian')], ['no_answer', t('ethNoAnswer')]].map(function (b) { return { l: b[1], v: stVal(Y, 'ethnicity', b[0]) || 0, d: d('ethnicity', b[0]) }; }).filter(function (i) { return i.v; });
      html += '<div class="card half" style="gap:6px"><b>' + esc(t('stEthnicity')) + '</b>' + hbars(ethItems, yt) + '<div class="hint">' + esc(t('stEthnicityHint')) + '</div></div>';
    }
    var adults = stVal(Y, 'adults');
    if (adults) {
      var bg = stVal(Y, 'adults_bgc_clear'), ssv = stVal(Y, 'adults_safesport_valid'), ipsv = stVal(Y, 'ips_valid');
      html += '<div class="card half" style="gap:6px"><b>' + esc(t('stCompliance')) + '</b><div class="hint">' + esc(t('stAdultsCount').replace('{n}', fmtN(adults)).replace('{m}', fmtN(stVal(Y, 'minor', 'yes') || 0))) + '</div>' +
        hbars([{ l: t('cmpBgc'), v: bg }, { l: t('cmpSafeSport'), v: ssv }], adults) +
        '<div class="hint" style="margin-top:6px">' + esc(t('stEveryone')) + '</div>' + hbars([{ l: t('cmpIps'), v: ipsv }, { l: t('cmpSafeCleared'), v: stVal(Y, 'safe_soccer', 'cleared') || 0 }, { l: t('cmpSafePhase'), v: (stVal(Y, 'safe_soccer', 'phase_1') || 0) + (stVal(Y, 'safe_soccer', 'phase_2') || 0) }], yt) + '</div>';
    }
    var months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'], mv = months.map(function (m) { return stVal(Y, 'issue_month', m) || 0; });
    if (mv.some(function (v) { return v; })) html += '<div class="card chartcard"><b>' + esc(t('stWhen')) + '</b>' + svgBars(months.map(function (m) { return t('mon.' + m); }), mv, { label: t('stWhen'), allLabels: true, labelsOn: function (i, v) { return v === Math.max.apply(null, mv); } }) + '<div class="hint">' + esc(t('stWhenHint')) + '</div></div>';
    part.year = html; html = '';
    // Table view
    html += '<div class="pad"><button class="btn outline small" id="stTable">' + esc(t(ST.table ? 'stHideTable' : 'stShowTable')) + '</button></div>' +
      (ST.table ? '<div class="pad"><table class="dt"><thead><tr><th>' + esc(t('stYear')) + '</th><th>' + esc(t('stRefereesCol')) + '</th><th>' + esc(t('stFirstTime')) + '</th><th>' + esc(t('stRetAllShort')) + '</th><th>' + esc(t('ageU18')) + '</th></tr></thead><tbody>' + allYears.map(function (y) { var r = pct(stVal(y, 'retained_from_prev'), stVal(y, 'prev_total')); return '<tr><td>' + y + (y === open ? '*' : '') + '</td><td>' + fmtN(stVal(y, 'referees')) + '</td><td>' + fmtN(stVal(y, 'new')) + '</td><td>' + (r == null ? '' : r + '%') + '</td><td>' + fmtN(stVal(y, 'age', 'u18')) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
      '<div class="pad hint" style="padding-top:12px">' + esc(t('stSources')) + '</div>';
    html += usageHtml();
    html += visitsHtml();
    if ((ST.errs || []).length) {
      html += '<div class="pad"><details class="fold"><summary>' + esc(t('errFold').replace('{n}', ST.errs.length)) + '</summary>' + ST.errs.map(function (x) {
        return '<div class="hint" style="margin-top:8px"><b>' + esc(x.msg || '') + '</b><br>' + esc((x.version || '') + ' · ' + t('errTimes').replace('{n}', x.n) + ' · ' + (x.screens || '') + ' · ' + String(x.last_at || '').slice(0, 16).replace('T', ' ')) + '</div>';
      }).join('') + '</details></div>';
    } else {
      html += '<div class="pad hint">' + esc(t('errNone')) + '</div>';
    }
    part.data = html;
    $('stateBody').innerHTML = simple + '<div class="disp h2">' + esc(t('sqMore')) + '</div>' +
      fold('st-trend', t('sqMoreTrend'), '', '<div class="stgrid">' + part.trend + '</div>', false) +
      fold('st-year', t('sqMoreYear').replace('{y}', Y), '', '<div class="stgrid">' + part.year + '</div>', false) +
      fold('st-data', t('sqMoreData'), '', '<div class="stgrid">' + part.data + '</div>', false);
    var vcsv = $('visCsv'); if (vcsv) vcsv.onclick = function () {
      var q = function (x) { x = String(x == null ? '' : x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      var csv = 'Name,Days active,Latest day,Screen opens\n' + (ST.visits.who || []).map(function (x) { return [x.name, x.days, x.last_day || '', x.visits].map(q).join(','); }).join('\n') + '\n';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
      aEl.download = 'hub-visits-' + ST.visits.from + '-to-' + ST.visits.to + '.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 2000);
    };
    var ucsv = $('useCsv'); if (ucsv) ucsv.onclick = async function () {
      ucsv.disabled = true;
      var r = await sb.rpc('hub_usage_people'); ucsv.disabled = false;
      if (r.error) { window.alert(r.error.message); return; }
      var q = function (x) { x = String(x == null ? '' : x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      var yn = function (b) { return b ? 'yes' : ''; };
      var csv = 'Name,Referee,Coach or mentor,Referee coach,First sign-in,Latest sign-in\n' + (r.data || []).map(function (x) { return [x.name, yn(x.referee), yn(x.coach), yn(x.referee_coach), x.first_sign_in || '', x.latest_sign_in || ''].map(q).join(','); }).join('\n') + '\n';
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
      aEl.download = 'hub-sign-ins-' + new Date().toISOString().slice(0, 10) + '.csv';
      document.body.appendChild(aEl); aEl.click();
      setTimeout(function () { URL.revokeObjectURL(aEl.href); aEl.remove(); }, 2000);
    };
    $('stateBody').querySelectorAll('[data-styear]').forEach(function (b) { b.onclick = function () { ST.year = parseInt(b.getAttribute('data-styear'), 10); renderState(); }; });
    $('stTable').onclick = function () { ST.table = !ST.table; renderState(); };
    $('stateBody').querySelectorAll('[data-radius]').forEach(function (b) { b.onclick = function () { ST.radius = parseInt(b.getAttribute('data-radius'), 10); renderState(); }; });
    var sq = $('stQ'); if (sq) { var goQ = function () { ST.q = sq.value; renderState(); var el = $('stQ'); if (el) el.scrollIntoView({ block: 'center' }); }; $('stQGo').onclick = goQ; sq.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); goQ(); } }; }
  }

  // ── A referee's card: from any name, anywhere ────────────────────
  function canSeeRef() { return iCan('coaching') || iCan('notes_read') || iCan('review') || iCan('command_center'); }
  function refLink(name) {
    if (!name || !canSeeRef() || /^(tbd|open|none)$/i.test(name)) return esc(name || '');
    return '<a class="refname" href="#ref/' + encodeURIComponent(name) + '">' + esc(name) + '</a>';
  }
  // Every future game a name is on, across every assigning group.
  async function upcomingFor(name, days, keys) {
    // Match every linked spelling when the caller has them (the
    // person's own list), not just the canonical one. A game crewed
    // under a variant spelling is still this person's game.
    var today = todayStr(), until = iso(new Date(Date.now() + (days || 60) * 86400000));
    var qs = (keys && keys.length ? keys : [name]).map(function (k) { return String(k).replace(/[,()]/g, ' ').trim(); }).filter(Boolean);
    var parts = [];
    qs.forEach(function (q) { ['cr', 'ar1', 'ar2', 'fourth'].forEach(function (c) { parts.push(c + '.ilike.' + q); }); });
    var r = await fetchAll(function () { return sb.from('games').select('game_id,date,kickoff,field,age_group,venue,competition,cr,ar1,ar2,fourth,status,site_id').gte('date', today).lte('date', until).not('status', 'in', '(C,X,canceled_no_pay)').or(parts.join(',')).order('date').order('kickoff'); });
    return r.data || [];
  }
  var COACH_NAMES = null;
  function coachNameOf(pid) { if (!pid) return ''; var c = (COACH_NAMES || []).filter(function (x) { return String(x.person_id) === String(pid); })[0]; return c ? c.first_name + ' ' + c.last_name : t('evalCoachWord'); }
  async function loadCoachNames() { if (COACH_NAMES) return; try { var c = await sb.from('coaches').select('person_id,first_name,last_name'); COACH_NAMES = c.data || []; } catch (e) { COACH_NAMES = []; } }
  function upcomingHtml(list, name, keys) {
    var ks = (keys && keys.length ? keys : [name]).map(key);
    var isMe = function (n) { return ks.indexOf(key(n)) >= 0; };
    if (!list.length) return '<div class="card"><div class="hint">' + esc(t('upNone')) + '</div></div>';
    var days = {}, order = [];
    list.forEach(function (g) { if (!days[g.date]) { days[g.date] = []; order.push(g.date); } days[g.date].push(g); });
    return order.map(function (d) {
      return '<div class="pad" style="padding-top:12px"><div class="hint" style="font-weight:700">' + esc(dayLong(d)) + '</div></div><div class="list" style="padding-top:8px">' + days[d].map(function (g) {
        var role = isMe(g.cr) ? 'CR' : isMe(g.ar1) ? 'AR1' : isMe(g.ar2) ? 'AR2' : '4th';
        var ck = { CR: 'cr', AR1: 'ar1', AR2: 'ar2', '4th': 'fourth' }[role];
        var noteBtn = iCan('coaching') && g.date <= todayStr() ? '<a class="btn outline small" style="margin:6px 0 0" href="#coach/game/' + esc(g.game_id) + '/' + ck + '">' + esc(t('leaveNote')) + '</a>' : '';
        var rq = (ER.mine || []).filter(function (q) { return String(q.game_id) === String(g.game_id) && (q.status === 'requested' || q.status === 'assigned'); })[0];
        var rqLine = rq ? '<div class="pill' + (rq.status === 'assigned' ? ' ok' : '') + '" style="margin-top:6px">' + esc(t('evalPurpose.' + rq.purpose)) + ': ' + esc(rq.status === 'assigned' ? t('evalCoachAssigned').replace('{c}', coachNameOf(rq.coach_person_id)) : t('evalWaitingShort')) + '</div>' : '';
        return '<a class="item" href="#game/' + esc(g.game_id) + '"><div><div class="when"><div class="disp">' + esc(clock(g.kickoff)) + '</div><div class="sub">' + esc(role) + ', ' + esc(g.age_group || '') + '</div></div><div class="hint">' + esc(g.venue || '') + (g.field ? ', ' + esc(g.field) : '') + (g.competition ? '. ' + esc(g.competition) : '') + '</div>' + rqLine + noteBtn + '</div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
      }).join('') + '</div>';
    }).join('');
  }
  function co90RefHtml(c, pid) {
    if (!c || !c.group_name) return '';
    var canSet = iCan('coaching') || iCan('review');
    var bySlot = {}; (c.points || []).forEach(function (p) { bySlot[p.slot] = p; });
    var rows = [1, 2, 3].map(function (sl) {
      var p = bySlot[sl];
      var editing = REF.scSlot === sl;
      return '<div style="padding:4px 0;border-top:1px solid var(--line)">' +
        (p ? '<span class="pill" style="margin-right:6px">' + esc(areaWord(p.area)) + '</span>' + esc(p.point) + ' <span class="hint">' + esc(p.set_by || '') + '</span>' : '<span class="hint">' + esc(t('scEmpty')) + '</span>') +
        (canSet ? ' <button class="linkbtn" data-scslot="' + sl + '">' + esc(t('co90Set')) + '</button>' : '') +
        (editing ? '<div class="chips" style="padding-top:6px">' + ['laws', 'reading', 'fitness', 'presence'].map(function (a) { return '<button class="chip-btn small' + (REF.scArea === a ? ' on' : '') + '" data-scarea="' + a + '" title="' + esc(areaR90(a)) + '">' + esc(areaWord(a)) + '</button>'; }).join('') + '</div>' +
          '<input id="scText" placeholder="' + esc(t('scPointHint')) + '" value="' + esc(REF.scText || '') + '" style="font:inherit;width:100%;margin-top:6px;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)">' +
          '<div class="actions" style="padding:6px 0 0"><button class="btn outline small" data-scsave="' + sl + '">' + esc(t('save')) + '</button></div>' : '') + '</div>';
    }).join('');
    return '<div class="card" style="gap:6px;border-color:var(--gold)"><b>' + esc(/^co90/i.test(c.group_name) ? c.group_name : 'CO90 \u00b7 ' + c.group_name) + '</b>' +
      '<div class="hint">' + esc(t('co90Mentor')) + ': ' + esc(c.mentor || t('co90None')) + '. ' + esc(t('co90National')) + ': ' + esc(c.national || t('co90None')) + '.</div>' +
      '<div class="hint" style="font-weight:700">' + esc(t('scTitle')) + '</div><div class="hint">' + esc(t('scHint')) + ' ' + esc(t('scR90Hint')) + '</div>' + rows + '</div>';
  }
  function wireSeasonCard(name, pid) {
    $('refBody').querySelectorAll('[data-scslot]').forEach(function (b) { b.onclick = function () { REF.scSlot = parseInt(b.getAttribute('data-scslot'), 10); REF.scArea = null; REF.scText = ''; renderRef(name); }; });
    $('refBody').querySelectorAll('[data-scarea]').forEach(function (b) { b.onclick = function () { REF.scArea = b.getAttribute('data-scarea'); var x = $('scText'); REF.scText = x ? x.value : REF.scText; renderRef(name); }; });
    $('refBody').querySelectorAll('[data-scsave]').forEach(function (b) { b.onclick = async function () { var x = $('scText'); var txt = (x && x.value || '').trim(); if (!txt || !REF.scArea) return; b.disabled = true; await sb.rpc('co90_set_point', { p_person: pid, p_slot: parseInt(b.getAttribute('data-scsave'), 10), p_area: REF.scArea, p_point: txt }); REF.scSlot = null; renderRef(name); }; });
  }
  // ── One-to-one text from the program number (A7). The database enforces the
  // guardian rule for minors; this only decides what the card shows.
  function opsTextHtml(ct) {
    if (!iCan('command_center') && !iCan('people')) return '';
    var ok = !ct.minor || ct.guardian_ok;
    var h = '<div class="no-print" style="display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--line);padding-top:8px">';
    if (ct.minor) {
      h += ct.guardian_ok
        ? '<span class="pill ok" style="align-self:flex-start">' + esc(t('opsGuardianOk')) + (ct.guardian_at && !isNaN(new Date(String(ct.guardian_at).length === 10 ? ct.guardian_at + 'T12:00:00' : ct.guardian_at)) ? ', ' + esc((function (d) { return isNaN(d) ? '' : d.toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' }); })(new Date(String(ct.guardian_at).length === 10 ? ct.guardian_at + 'T12:00:00' : ct.guardian_at))) : '') + '</span>'
        : '<div class="hint" style="color:var(--badtext);font-weight:700">' + esc(t('opsNeedGuardian')) + '</div>' +
          (iCan('people') ? '<button class="btn outline small" id="opsConsent">' + esc(t('opsConsentBtn')) + '</button>' : '');
    }
    if (ok && iCan('command_center')) {
      h += '<textarea id="opsTxt" maxlength="320" placeholder="' + esc(t('opsTextPh')) + '" style="min-height:56px"></textarea>' +
        '<button class="btn primary small" id="opsSend">' + esc(t('opsTextBtn')) + '</button>';
    }
    return h + '<div class="msg" id="opsMsg" hidden></div></div>';
  }
  async function renderRef(name) {
    $('refBack').href = REF.from || '#day';
    $('refBody').innerHTML = skelCard() + skelCard() + skelCard();
    busy(true);
    var staff = iCan('command_center') || iCan('scheduling') || iCan('people');
    var rr = await Promise.all([
      sb.rpc('ref_card', { p_name: name }),
      sb.rpc('ref_notes', { p_name: name }),
      staff ? sb.rpc('ref_contact', { p_name: name }) : Promise.resolve({ data: null }),
      sb.rpc('evidence_pack', { p_name: name }),
      sb.rpc('badge_wall', { p_name: name })
    ]);
    var card = rr[0], notes = rr[1], ct = rr[2].data, pack = rr[3].data || null, wall = rr[4].data || null;
    // One round trip for everything that needs the person id, not three.
    var prog = null, co90 = null, ceuRows = [];
    try {
      if (card.data && card.data.person_id) {
        var xr = await Promise.all([
          sb.rpc('eval_progress', { p_person: card.data.person_id }),
          sb.rpc('co90_card', { p_person: card.data.person_id }),
          ceuFetch(card.data.person_id)
        ]);
        prog = xr[0].data; co90 = xr[1].data; ceuRows = xr[2];
      }
    } catch (e) {}
    busy(false);
    var c = card.data;
    // Phone and email need Private details; a minor's own never get a button.
    var seePriv = iCan('private');
    var contact = !ct ? '' : '<div class="card" style="gap:6px;border-color:var(--gold)"><b>' + esc(t('contactTitle')) + (ct.minor ? ' <span class="pill">' + esc(t('contactMinor')) + '</span>' : '') + '</b>' +
      (!seePriv ? '<div class="hint">' + esc(t('contactPrivate')) + '</div>' : ct.minor ? '' : ct.phone ? '<div class="actions" style="padding:0"><a class="btn primary" href="sms:' + esc(String(ct.phone).replace(/[^\d+]/g, '')) + '?&body=' + encodeURIComponent(t('smsBody').replace('{venue}', REF.venue || '').replace('{who}', S.me.first_name)) + '">' + esc(t('contactText')) + '</a><a class="btn outline" href="tel:' + esc(String(ct.phone).replace(/[^\d+]/g, '')) + '">' + esc(t('contactCall')) + '</a></div><div class="hint">' + esc(ct.phone) + '</div>' : '<div class="hint">' + esc(t('contactNoPhone')) + '</div>') +
      (seePriv && !ct.minor && ct.email ? '<div class="hint"><a href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + '</a></div>' : '') +
      (seePriv && ct.guardian_email ? '<div class="hint">' + esc(t('contactGuardian')) + ' <a href="mailto:' + esc(ct.guardian_email) + '">' + esc(ct.guardian_email) + '</a></div>' : '') +
      (ct.minor ? '<div class="hint" style="color:var(--badtext);font-weight:700">' + esc(t('contactMinorRule')) + '</div>' : '') + opsTextHtml(ct) + '</div>';
    if (!c) { $('refBody').innerHTML = '<div class="pad" style="padding-top:16px"><div class="disp" style="font-size:40px">' + esc(name) + '</div></div><div class="card"><div class="hint">' + esc(t('refNoRecord')) + '</div></div>'; return; }
    var titles = titlePills(c.titles);
    var stat = function (n, l, cls) { return '<div class="stat' + (cls ? ' ' + cls : '') + '"><b>' + (n == null ? '0' : esc(n)) + '</b><i>' + esc(l) + '</i></div>'; };
    var recordHtml = (function () {
      // The record, two tabs like the national referee profile:
      // Evaluations (scored, formal, with the difficulty counts) and
      // Development history (unscored notes plus the area picture).
      // Long notes clip to four lines; a tap opens them.
      var evs = (pack && pack.evaluations) || [], dc = pack && pack.difficulty_counts;
      var dLab = function (v) { v = String(v || '').toLowerCase(); return v.indexOf('very') === 0 ? t('diffVery') : v === 'difficult' ? t('diffDifficult') : v === 'normal' ? t('diffNormal') : ''; };
      var evalsHtml = !evs.length ? '<div class="card"><div class="hint">' + esc(t('refEvalsNone')) + '</div></div>' :
        '<div class="card" style="gap:8px">' +
        (dc ? '<div class="hint">' + esc(t('packDiffLine')) + ': ' + (dc.normal || 0) + ' ' + esc(t('diffNormal')) + ' · ' + (dc.difficult || 0) + ' ' + esc(t('diffDifficult')) + ' · ' + (dc.very_difficult || 0) + ' ' + esc(t('diffVery')) + '</div>' : '') +
        '<table class="dt" style="width:100%"><thead><tr><th>' + esc(t('thDate')) + '</th><th>' + esc(t('thComp')) + '</th><th>' + esc(t('thPurpose')) + '</th><th>' + esc(t('thDiff')) + '</th><th>' + esc(t('thCoach')) + '</th></tr></thead><tbody>' +
        evs.map(function (x) { return '<tr><td>' + esc(dayShort(x.date)) + '</td><td>' + esc(x.competition || '') + '</td><td>' + esc(x.purpose || '') + '</td><td>' + esc(dLab(x.difficulty)) + '</td><td>' + esc(x.coach || '') + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
      var list = notes.data || [];
      var devPic = (function () {
        var ar = { laws: 0, reading: 0, fitness: 0, presence: 0 }, tot = 0;
        list.forEach(function (n) { if (n.area && ar[n.area] != null) { ar[n.area]++; tot++; } });
        if (!tot) return '';
        var mx = Math.max(ar.laws, ar.reading, ar.fitness, ar.presence);
        var top = ['laws', 'reading', 'fitness', 'presence'].sort(function (a, b) { return ar[b] - ar[a]; })[0];
        var row = function (k) { return '<div class="devbar"><div class="lbl">' + esc(t('areas.' + k)) + '</div><div class="tr"><i style="width:' + (mx ? Math.round(100 * ar[k] / mx) : 0) + '%"></i></div><div class="n">' + ar[k] + '</div></div>'; };
        return '<div class="card" style="gap:8px">' + row('laws') + row('reading') + row('fitness') + row('presence') +
          '<div class="hint">' + esc(t('devTop').replace('{a}', t('areas.' + top)).replace('{n}', tot)) + '</div></div>';
      })();
      var notesHtml = (function () {
        // Every note on the PERSON, every name spelling, newest first (085).
        // Unreleased notes reach reviewers and their own coach with a status pill.
        if (!list.length) return '<div class="card"><div class="hint">' + esc(t('refNoNotes')) + '</div></div>';
        var one = function (n) {
          var st = n.status || 'pending';
          var stLabel = t('status.' + st); if (stLabel === 'status.' + st) stLabel = t('status.pending');
          return '<div class="note"><div class="who">' + esc(n.observer || '') + (n.rater_role ? ', ' + esc(n.rater_role) : '') + ', ' + esc(dayLong(n.date)) + (n.field ? ', ' + esc(n.field) : '') + (n.area ? ', ' + esc(t('areas.' + n.area)) : '') + (n.released === false ? ' <span class="pill">' + esc(stLabel) + '</span>' : '') + '</div><div class="text clip" data-nclip>' + minTag(n.match_minute, n.topic) + esc(n.text || '') + '</div></div>';
        };
        return list.slice(0, 4).map(one).join('') + (list.length > 4 ? fold('refnotes-older', t('olderNotes'), list.length - 4, list.slice(4).map(one).join(''), false) : '');
      })();
      var tab = REF.tab || (evs.length ? 'ev' : 'dv');
      return '<div class="disp h2">' + esc(t('refRecord')) + '</div>' +
        '<div class="chips pad" style="padding-top:4px">' +
        '<button class="chip-btn' + (tab === 'ev' ? ' on' : '') + '" data-reftab="ev">' + esc(t('refTabEvals')) + (evs.length ? ' · ' + evs.length : '') + '</button>' +
        '<button class="chip-btn' + (tab === 'dv' ? ' on' : '') + '" data-reftab="dv">' + esc(t('refTabDev')) + (list.length ? ' · ' + list.length : '') + '</button></div>' +
        '<div' + (tab === 'ev' ? '' : ' hidden') + ' data-refpane="ev">' + evalsHtml + '</div>' +
        '<div' + (tab === 'dv' ? '' : ' hidden') + ' data-refpane="dv">' + devPic + notesHtml + '</div>';
    })();
    $('refBody').innerHTML =
      '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(t('refCardTitle')) + (c.city ? ', ' + esc(c.city) : '') + (c.green_badge ? ', ' + esc(t('greenBadge')) : '') + '</div><div class="disp" style="font-size:40px">' + esc(name) + '</div><div>' + fitBadgeHtml(c.fitness) + (titles || '<span class="hint">' + esc(t('noneYet')) + '</span>') + '</div></div>' +
      medalRack(wall) +
      contact + co90RefHtml(co90, c.person_id) + progressHtml(prog, c.person_id) +
      '<div class="disp h2">' + esc(t('refSeason')) + '</div>' +
      '<div class="stats">' + stat(c.games, t('refGames')) + stat(c.as_center, t('refCenter')) + stat(c.evaluations, t('refEvals')) + '</div>' +
      '<div class="stats">' + stat(c.notes, t('refSeen'), c.notes ? 'green' : 'red') + stat(c.released, t('refReleased')) + stat(c.coaches, t('refCoaches')) + '</div>' +
      recordHtml +
      (function () {
        // Career: every season on record since the history backfill (113),
        // folded to keep the card short on a phone.
        var cs = c.career || [];
        if (cs.length < 2) return '';
        var y0 = cs[cs.length - 1].year;
        return fold('refcareer', t('refCareer'), c.career_games || '',
          '<div class="card" style="gap:6px;margin-top:4px">' +
          '<table class="dt" style="width:100%"><thead><tr><th>' + esc(t('packSeason')) + '</th><th class="n">' + esc(t('wrapGames')) + '</th><th class="n">' + esc(t('refCenter')) + '</th></tr></thead><tbody>' +
          cs.map(function (x) { return '<tr><td>' + esc(String(x.year)) + '</td><td class="n">' + esc(String(x.games)) + '</td><td class="n">' + esc(String(x.as_center)) + '</td></tr>'; }).join('') +
          '</tbody></table>' +
          '<div class="hint">' + esc(t('refCareerLine').replace('{n}', c.career_games).replace('{y}', y0)) + '</div>' +
          '<button class="btn outline" id="refPack" style="width:100%">' + esc(t('packBtn')) + '</button></div>', false);
      })() +
      '<div class="pad hint" style="padding-top:8px">' + (c.first_game ? esc(t('refFirst')) + ' ' + esc(dayLong(c.first_game)) + ', ' : '') + (c.last_game ? esc(t('refLast')) + ' ' + esc(dayLong(c.last_game)) : '') + (c.last_seen ? '. ' + esc(t('refLastSeen')) + ' ' + esc(dayLong(c.last_seen)) : '') + '</div>' +
      fold('refup', t('upTitle'), '',
        (c.next_game ? '<div class="card" style="border-color:var(--gold);gap:4px;margin-top:4px"><b>' + esc(t('refNext')) + '</b><div>' + esc(dayLong(c.next_game)) + ', ' + esc(clock(c.next_kickoff)) + ', ' + esc(c.next_venue || '') + (c.next_field ? ', ' + esc(c.next_field) : '') + '</div><div class="hint">' + esc(t('refNextHint')) + '</div></div>' : '') +
        '<div id="refUpcoming"><div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div></div>', false) +
      (c.person_id ? ceuBlock(ceuRows, REF.ceuAdd) : '');
    if (c.person_id && iCan('private')) { $('refBody').insertAdjacentHTML('beforeend', '<div class="card">' + privHtml('ref') + '</div>'); wirePriv($('refBody'), 'ref', c.person_id); }
    if (c.person_id) wireCeu($('refBody'), c.person_id, REF, function () { renderRef(name); });
    $('refBody').querySelectorAll('[data-reftab]').forEach(function (b) {
      b.onclick = function () {
        REF.tab = b.getAttribute('data-reftab');
        $('refBody').querySelectorAll('[data-reftab]').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('refBody').querySelectorAll('[data-refpane]').forEach(function (p) { p.hidden = p.getAttribute('data-refpane') !== REF.tab; });
      };
    });
    $('refBody').querySelectorAll('[data-nclip]').forEach(function (x) { x.onclick = function () { x.classList.toggle('clip'); }; });
    var osb = $('opsSend'); if (osb) osb.onclick = async function () {
      var ta = $('opsTxt'), v = (ta.value || '').trim();
      if (v.length < 2) { say('opsMsg', t('opsTextEmpty'), 'bad'); return; }
      if (!c.person_id) { say('opsMsg', t('opsTextFail'), 'bad'); return; }
      osb.disabled = true;
      var r = await sb.rpc('ops_text', { p_person: c.person_id, p_body: v });
      osb.disabled = false;
      var d = r.data || {};
      if (r.error || !d.ok) { say('opsMsg', d.err === 'minor' ? t('opsNeedGuardian') : d.err === 'hours' ? t('opsMinorHours') : d.err === 'no_phone' ? t('contactNoPhone') : (r.error && r.error.message) || t('opsTextFail'), 'bad'); return; }
      ta.value = ''; say('opsMsg', t('opsTextSent'), 'ok');
    };
    var ocb = $('opsConsent'); if (ocb) ocb.onclick = async function () {
      var note = window.prompt(t('opsConsentPrompt')); if (note == null) return;
      if (!note.trim() || !c.person_id) return;
      ocb.disabled = true;
      var r = await sb.rpc('ops_consent', { p_person: c.person_id, p_note: note.trim() });
      if (r.error || r.data !== true) { ocb.disabled = false; say('opsMsg', (r.error && r.error.message) || t('opsTextFail'), 'bad'); return; }
      renderRef(name);
    };
    wireSeasonCard(name, c.person_id);
    var pk = $('refPack'); if (pk) pk.onclick = async function () {
      if (pack) { packShow(pack); return; }
      pk.disabled = true; busy(true);
      var pr = await sb.rpc('evidence_pack', { p_name: name });
      busy(false); pk.disabled = false;
      if (pr.error || !pr.data) { pk.textContent = t('packFail'); return; }
      packShow(pr.data);
    };
    Promise.all([upcomingFor(name, 90), loadCoachNames()]).then(function (x) { var list = x[0]; var el = $('refUpcoming'); if (el) el.innerHTML = upcomingHtml(list, name); }).catch(function (e) { var el = $('refUpcoming'); if (el) el.innerHTML = '<div class="msg bad">' + esc(e.message || '') + '</div>'; });
  }
  var REF = { from: '' };

  // ── The evidence pack: one printable page per referee (113) ──────
  // Everything on record, rendered clean and printed from the browser;
  // Save as PDF makes it a file. Section titles carry no names; the
  // names inside are the data itself (who coached, who observed).
  function packShow(d) {
    var old = document.getElementById('packPrint'); if (old) old.remove();
    var div = document.createElement('div'); div.id = 'packPrint';
    var row = function (cells, th) { return '<tr>' + cells.map(function (x, i) { return '<' + (th ? 'th' : 'td') + (i ? ' class="n"' : '') + '>' + x + '</' + (th ? 'th' : 'td') + '>'; }).join('') + '</tr>'; };
    var sec = function (title, body) { return '<h2>' + esc(title) + '</h2>' + (body || '<p class="pnone">' + esc(t('packNone')) + '</p>'); };
    var cs = d.career || [], evs = d.evaluations || [], fits = d.fitness || [], nts = d.notes || [];
    var dc = d.difficulty_counts || null;
    var diffLabel = function (v) { v = String(v || '').toLowerCase(); return v.indexOf('very') === 0 ? t('diffVery') : v === 'difficult' ? t('diffDifficult') : v === 'normal' ? t('diffNormal') : ''; };
    var diffLine = dc && evs.length ? '<p class="pdiff">' + esc(t('packDiffLine')) + ': ' + dc.normal + ' ' + esc(t('diffNormal')) + ' · ' + dc.difficult + ' ' + esc(t('diffDifficult')) + ' · ' + dc.very_difficult + ' ' + esc(t('diffVery')) + '</p>' : '';
    div.innerHTML =
      '<div class="packhead"><div class="porg">' + esc(t('appName')) + '</div><h1>' + esc(t('packTitle')) + '</h1>' +
      '<div class="pwho disp">' + esc(d.name) + '</div>' +
      '<div class="pmeta">' + (d.city ? esc(d.city) + '. ' : '') + (d.titles || []).map(function (x) { return esc(x.label); }).join(', ') + '</div>' +
      '<div class="pgen">' + esc(t('packGenerated')) + ' ' + esc(dayLong(d.generated_on)) + '</div></div>' +
      sec(t('refCareer') + (d.career_games ? ', ' + d.career_games + ' ' + t('wrapGames') : ''),
        cs.length ? '<table>' + row([esc(t('packSeason')), esc(t('wrapGames')), esc(t('refCenter')), esc(t('wrapVenues'))], true) +
          cs.map(function (x) { return row([esc(String(x.year)), esc(String(x.games)), esc(String(x.as_center)), esc(String(x.venues))]); }).join('') + '</table>' : '') +
      sec(t('packEvals') + (evs.length ? ', ' + evs.length : ''),
        evs.length ? diffLine + '<table>' + evs.map(function (x) { return row([esc(dayLong(x.date)), esc(x.competition || ''), esc(x.venue || ''), esc(x.purpose || ''), esc(diffLabel(x.difficulty)), esc(x.coach || '')]); }).join('') + '</table>' : '') +
      sec(t('packFitness'),
        fits.length ? '<table>' + fits.map(function (x) { return row([esc(dayLong(x.date)), esc(x.standard || ''), esc(x.status || '')]); }).join('') + '</table>' : '') +
      sec(t('packNotes') + (nts.length ? ', ' + nts.length : ''),
        nts.length ? nts.map(function (x) { return '<div class="pnote"><div class="pn-who">' + esc(x.observer || '') + (x.role ? ', ' + esc(x.role) : '') + ', ' + esc(dayLong(x.date)) + (parseInt(x.match_minute, 10) > 0 ? ', ' + esc(t('noteMinuteTag').replace('{m}', parseInt(x.match_minute, 10))) : '') + (x.topic ? ', ' + esc(topicName(x.topic)) : '') + '</div><div>' + esc(x.text || '') + '</div></div>'; }).join('') : '');
    document.body.appendChild(div);
    document.body.classList.add('packmode');
    var done = function () { document.body.classList.remove('packmode'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }

  // ── A coach's card: who they are, what they wrote ────────────────
  async function renderCoachCard(name) {
    $('refBack').href = REF.from || '#center';
    $('refBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>';
    busy(true);
    var card = await sb.rpc('ref_card', { p_name: name });
    var notes = await fetchAll(function () { return sb.from('observations').select('id,date,ref_name,public_notes,cleaned_note,final_note,cleanup_status,field,area,reviewed_by' + OBS_MIN).eq('observer', name).order('date', { ascending: false }); });
    var ids = (notes.data || []).map(function (n) { return n.id; }), reads = {};
    for (var i = 0; i < ids.length; i += 200) { var rd = await sb.from('note_reads').select('observation_id').in('observation_id', ids.slice(i, i + 200)); (rd.data || []).forEach(function (r) { reads[String(r.observation_id)] = 1; }); }
    busy(false);
    var c = card.data || {}, list = notes.data || [];
    var released = list.filter(function (n) { return n.cleanup_status === 'approved' || n.cleanup_status === 'edited'; }).length;
    var read = list.filter(function (n) { return reads[String(n.id)]; }).length;
    var refs = {}; list.forEach(function (n) { refs[key(n.ref_name)] = 1; });
    var titles = titlePills(c.titles);
    var stat = function (n, l, cls) { return '<div class="stat' + (cls ? ' ' + cls : '') + '"><b>' + esc(n) + '</b><i>' + esc(l) + '</i></div>'; };
    $('refBody').innerHTML =
      '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(t('coachCardTitle')) + (c.city ? ', ' + esc(c.city) : '') + '</div><div class="disp" style="font-size:40px">' + esc(name) + '</div><div>' + (titles || '') + '</div></div>' +
      '<div class="disp h2">' + esc(t('refSeason')) + '</div>' +
      '<div class="stats">' + stat(list.length, t('coachNotes')) + stat(Object.keys(refs).length, t('coachRefs')) + stat(released, t('coachReleased')) + '</div>' +
      '<div class="pad" style="padding-top:8px"><div class="hint">' + esc(t('coachReadRate')) + ': ' + read + ' / ' + released + '</div><div class="bar"><i style="width:' + (released ? Math.round(100 * read / released) : 0) + '%"></i></div></div>' +
      '<div class="disp h2">' + esc(t('coachNotesTitle')) + '</div>' + (list.length ? list.slice(0, 60).map(function (n) {
        var st = n.cleanup_status || 'pending', ok = st === 'approved' || st === 'edited';
        var label = t('status.' + st); if (label === 'status.' + st) label = t('status.pending'); if (ok && reads[String(n.id)]) label = t('readBy').replace(/ on$| el$/, '');
        return '<div class="card" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div><b>' + refLink(n.ref_name || '') + '</b> <span class="hint">' + esc(dayLong(n.date)) + (n.field ? ', ' + esc(n.field) : '') + (n.area ? ', ' + esc(t('areas.' + n.area)) : '') + '</span></div><span class="pill' + (ok ? ' ok' : '') + '">' + esc(label) + '</span></div>' +
          '<div class="side three"><div class="col"><b>' + esc(t('rawLabel')) + '</b>' + minTag(n.match_minute, n.topic) + esc(n.public_notes || '') + '</div><div class="col"><b>' + esc(t('aiLabel')) + '</b>' + (n.cleaned_note ? esc(n.cleaned_note) : '<span class="hint">' + esc(t('notCleaned')) + '</span>') + '</div><div class="col"><b>' + esc(t('releasedLabel')) + '</b>' + (ok ? minTag(n.match_minute, n.topic) + esc(n.final_note || n.cleaned_note || n.public_notes || '') : '<span class="hint">' + esc(t('notReleased')) + '</span>') + '</div></div></div>';
      }).join('') : '<div class="card"><div class="hint">' + esc(t('noMyNotes')) + '</div></div>');
  }

  // ── Staff roster ─────────────────────────────────────────────────
  var STAFF = { rows: null, filter: '' };
  // ── Not yet registered: the renewal campaign list ─────────────────
  var REG = { rows: null, season: null, filter: 'all', batch: 0, lapsed: false };
  function regSeason() { var d = new Date(); return d.getMonth() >= 8 ? d.getFullYear() + 1 : d.getFullYear(); }
  function regFiltered() {
    var f = REG.filter;
    return (REG.rows || []).filter(function (p) { return f === 'all' || (f === 'first' && p.first_year) || (f === '20_24' && p.age_band === '20_24') || (f === 'u18' && p.age_band === 'u18') || (f === 'upgrade' && p.level !== 'grassroots'); });
  }
  async function renderUnregistered() {
    REG.season = regSeason() - (REG.lapsed ? 1 : 0);
    if (!REG.rows) { busy(true); var r = await sb.rpc('unregistered', { p_season: REG.season }); busy(false); REG.rows = r.data || []; REG.batch = 0; }
    var rows = regFiltered(), emails = rows.map(function (p) { return p.email; }).filter(Boolean), BATCH = 200, nb = Math.max(1, Math.ceil(emails.length / BATCH));
    if (REG.batch >= nb) REG.batch = 0;
    var chip = function (k, label, n) { return '<button class="chip-btn small' + (REG.filter === k ? ' on' : '') + '" data-reg-f="' + k + '">' + esc(label) + ' ' + n + '</button>'; };
    var all = REG.rows, cnt = function (fn) { return all.filter(fn).length; };
    personCardHome().innerHTML = '';
    $('peopleResults').innerHTML = '<div class="pad" style="padding-top:12px"><div class="chips"><button class="chip-btn small' + (!REG.lapsed ? ' on' : '') + '" data-reg-mode="next">' + esc(t('regModeNext').replace('{y}', regSeason())) + '</button><button class="chip-btn small' + (REG.lapsed ? ' on' : '') + '" data-reg-mode="lapsed">' + esc(t('regModeLapsed').replace('{y}', regSeason() - 1)) + '</button></div>' +
      '<div class="disp" style="font-size:30px;margin-top:10px">' + esc((REG.lapsed ? t('regLapsedTitle') : t('regListTitle')).replace('{y}', REG.season)) + '</div><div class="disp" style="font-size:44px;color:var(--badtext)">' + fmtN(all.length) + '</div><div class="hint">' + esc((REG.lapsed ? t('regLapsedLead') : t('regListLead')).replace('{prev}', REG.season - 1).replace('{y}', REG.season)) + '</div>' +
      '<div class="chips" style="margin-top:8px">' + chip('all', t('regAll'), all.length) + chip('first', t('regFirstYear'), cnt(function (p) { return p.first_year; })) + chip('u18', t('regU18'), cnt(function (p) { return p.age_band === 'u18'; })) + chip('20_24', t('reg2024'), cnt(function (p) { return p.age_band === '20_24'; })) + chip('upgrade', t('regUpgrade'), cnt(function (p) { return p.level !== 'grassroots'; })) + '</div></div>' +
      (!canEmail() ? '' : '<div class="card" style="gap:8px"><b>' + esc(t('regEmailTitle').replace('{n}', fmtN(emails.length))) + '</b><div class="hint">' + esc(t('regEmailHint')) + '</div>' +
      '<div class="actions" style="padding:0;flex-wrap:wrap"><button class="btn primary small" id="regCopy">' + esc(nb > 1 ? t('regCopyBatch').replace('{i}', REG.batch + 1).replace('{n}', nb) : t('regCopy')) + '</button>' + (nb > 1 ? '<button class="btn outline small" id="regNext">' + esc(t('regNextBatch')) + '</button>' : '') + '<button class="btn outline small" id="regCsv">' + esc(t('regCsv')) + '</button></div><div class="msg" id="regMsg" hidden></div></div>') +
      (rows.length ? '<div class="list">' + rows.slice(0, 200).map(function (p) { return '<a class="item" href="#" data-person="' + p.id + '"><div><b>' + esc(p.first_name + ' ' + p.last_name) + '</b><br><span class="hint">' + esc([p.city, p.first_year ? t('regFirstYear') : (p.seasons + ' ' + t('regSeasons')), p.level !== 'grassroots' ? t('fitStd.' + p.level) : ''].filter(Boolean).join(', ')) + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>'; }).join('') + (rows.length > 200 ? '<div class="pad hint">' + esc(t('showingFirst').replace('{n}', 200)) + '</div>' : '') + '</div>' : '<div class="card"><div class="hint">' + esc(t('regNobody')) + '</div></div>');
    $('peopleResults').querySelectorAll('[data-reg-mode]').forEach(function (b) { b.onclick = function () { REG.lapsed = b.getAttribute('data-reg-mode') === 'lapsed'; REG.rows = null; REG.batch = 0; renderUnregistered(); }; });
    $('peopleResults').querySelectorAll('[data-reg-f]').forEach(function (b) { b.onclick = function () { REG.filter = b.getAttribute('data-reg-f'); REG.batch = 0; renderUnregistered(); }; });
    if ($('regCopy')) $('regCopy').onclick = async function () { var slice = emails.slice(REG.batch * BATCH, (REG.batch + 1) * BATCH).join(', '); try { await navigator.clipboard.writeText(slice); say('regMsg', t('regCopied').replace('{n}', slice ? slice.split(', ').length : 0), 'good'); } catch (e) { window.prompt(t('regCopyManual'), slice); } };
    var nx = $('regNext'); if (nx) nx.onclick = function () { REG.batch = (REG.batch + 1) % nb; renderUnregistered(); };
    if ($('regCsv')) $('regCsv').onclick = function () {
      var head = ['first_name', 'last_name', 'email', 'phone', 'city', 'age_band', 'first_year', 'seasons', 'level'];
      var csv = head.join(',') + '\n' + rows.map(function (p) { return head.map(function (k) { var v = p[k] == null ? '' : String(p[k]); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = (REG.lapsed ? 'lapsed-' : 'not-registered-') + REG.season + '-' + REG.filter + '.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    };
    $('peopleResults').querySelectorAll('[data-person]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); openPerson(a.getAttribute('data-person')); }; });
  }
  async function renderStaff() {
    if (!STAFF.rows) { busy(true); var r = await sb.rpc('staff_roster'); busy(false); STAFF.rows = r.data || []; }
    var all = {}; STAFF.rows.forEach(function (p) { (p.titles || []).forEach(function (x) { all[x.label] = (all[x.label] || 0) + 1; }); });
    var labels = Object.keys(all).sort(function (a, b) { return all[b] - all[a]; });
    var rows = STAFF.rows.filter(function (p) { return !STAFF.filter || (p.titles || []).some(function (x) { return x.label === STAFF.filter; }); });
    personCardHome().innerHTML = '';
    $('peopleResults').innerHTML = '<div class="pad" style="padding-top:12px"><div class="disp" style="font-size:30px">' + esc(t('staffTitle')) + ' ' + rows.length + '</div><div class="hint">' + esc(t('staffLead')) + '</div><div style="margin-top:10px"><select id="staffSel" style="font:inherit;width:100%;padding:12px;border:2px solid var(--navy);border-radius:8px;background:var(--surface);color:var(--ink)"><option value="">' + esc(t('staffAllTitles')) + ' (' + STAFF.rows.length + ')</option>' + labels.map(function (l) { return '<option value="' + esc(l) + '"' + (STAFF.filter === l ? ' selected' : '') + '>' + esc(l) + ' (' + all[l] + ')</option>'; }).join('') + '</select></div></div>' +
      '<div class="pad">' + rows.map(function (p) {
        return '<div class="rowline" style="align-items:flex-start"><div><a class="refname" href="#" data-open-person="' + p.id + '"><b>' + esc(p.first_name + ' ' + p.last_name) + '</b></a>' + (p.city ? ' <span class="hint">' + esc(p.city) + '</span>' : '') + '<br>' + (p.titles || []).map(function (x) { return '<span class="pill' + (x.source === 'manual' ? ' ok' : '') + '" style="margin:4px 4px 0 0">' + esc(x.label) + '</span>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    var ss = $('staffSel'); if (ss) ss.onchange = function () { STAFF.filter = ss.value; renderStaff(); };
    $('peopleResults').querySelectorAll('[data-open-person]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var id = a.getAttribute('data-open-person'); var p = STAFF.rows.filter(function (x) { return String(x.id) === id; })[0]; if (p) { PP.results = [p]; openPerson(id); } }; });
  }

  // ── Names to link ────────────────────────────────────────────────
  var LINK = { rows: null, pick: null, suggest: [], sort: 'az' };
  // Where a name comes from: the venues of its games, and for feedback the
  // place it was given, the field and who wrote it. Long lists are cut.
  function linkWhere(n) {
    var few = function (v, max) { var a = String(v || '').split(', ').filter(Boolean); return a.slice(0, max).join(', ') + (a.length > max ? ' +' + (a.length - max) : ''); };
    var out = [];
    if (n.venues && (n.games || 0) > 0) out.push(few(n.venues, 3));
    if ((n.notes || 0) > 0 || n.note_by) {
      var place = few(n.note_where || (!(n.games > 0) ? n.venues : ''), 3), fb = [];
      fb.push(place ? t('linkFbAt').replace('{w}', place) : t('linkFbNoPlace'));
      if (n.note_fields) fb.push(t('linkFbField').replace('{f}', few(n.note_fields, 3)));
      if (n.note_by) fb.push(t('linkFbBy').replace('{b}', few(n.note_by, 3)));
      out.push(fb.join(', '));
    }
    return out.join('. ');
  }
  // The last four digits of a US Soccer id, enough to tell two same-name people apart.
  function idTail(u) { var d = String(u || '').replace(/\D/g, ''); return d.length >= 4 ? t('idTail').replace('{n}', d.slice(-4)) : ''; }
  async function renderLinks() {
    if (!LINK.rows) {
      busy(true);
      // The second call (201) says where each name's feedback was given. The
      // list works without it; a database that does not have it yet just
      // leaves the place line as it was.
      var rr = await Promise.all([sb.rpc('unlinked_names'), sb.rpc('unlinked_name_notes')]);
      busy(false);
      var places = {}; ((rr[1] && rr[1].data) || []).forEach(function (p) { places[p.name_key] = p; });
      LINK.rows = ((rr[0] && rr[0].data) || []).map(function (n) { var p = places[n.name_key] || {}; n.note_where = p.note_where || ''; n.note_fields = p.note_fields || ''; n.note_by = p.note_by || ''; return n; });
    }
    personCardHome().innerHTML = '';
    var rows = LINK.rows.slice();
    if (LINK.sort === 'az') rows.sort(function (a, b) { return a.name_key < b.name_key ? -1 : a.name_key > b.name_key ? 1 : 0; });
    else if (LINK.sort === 'place') { var pl = function (n) { return String(n.note_where || n.venues || '\uffff').toLowerCase(); }; rows.sort(function (a, b) { return pl(a) < pl(b) ? -1 : pl(a) > pl(b) ? 1 : (a.name_key < b.name_key ? -1 : 1); }); }
    else if (LINK.sort === 'notes') rows.sort(function (a, b) { return (b.notes || 0) - (a.notes || 0) || (b.games || 0) - (a.games || 0); });
    else rows.sort(function (a, b) { return (b.games || 0) - (a.games || 0); });
    $('peopleResults').innerHTML = '<div class="pad" style="padding-top:12px"><div class="disp" style="font-size:30px">' + esc(t('linkTitle')) + ' ' + LINK.rows.length + '</div><div class="hint">' + esc(t('linkLead')) + '</div>' +
      '<div class="chips" style="margin-top:8px"><button class="chip-btn' + (LINK.sort === 'az' ? ' on' : '') + '" data-linksort="az">' + esc(t('linkSortAZ')) + '</button><button class="chip-btn' + (LINK.sort === 'games' ? ' on' : '') + '" data-linksort="games">' + esc(t('linkSortGames')) + '</button><button class="chip-btn' + (LINK.sort === 'notes' ? ' on' : '') + '" data-linksort="notes">' + esc(t('linkSortNotes')) + '</button><button class="chip-btn' + (LINK.sort === 'place' ? ' on' : '') + '" data-linksort="place">' + esc(t('linkSortPlace')) + '</button></div></div>' +
      (rows.length ? '<div class="pad">' + rows.map(function (n) {
        var open = LINK.pick && LINK.pick.name_key === n.name_key;
        return '<div class="rowline" style="flex-direction:column;align-items:stretch;gap:6px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><a class="refname" href="#" data-link="' + esc(n.name_key) + '"><b>' + esc(n.name) + '</b>' + ((n.notes || 0) > 0 ? ' <span class="pill" style="border:1px solid var(--gold);background:transparent">' + esc(t('linkNotes').replace('{n}', n.notes)) + '</span>' : '') + '</a><span class="hint">' + n.games + ' ' + esc(t('linkGames')) + ', ' + esc(n.last_game ? dayLong(n.last_game) : '') + '</span></div><div class="hint">' + esc(linkWhere(n)) + '</div>' +
          (open ? '<div class="hint" style="font-weight:700">' + esc(t('linkPick')) + '</div><div class="chips">' + (LINK.suggest.length ? LINK.suggest.map(function (p) { return '<button class="chip-btn" data-linkto="' + p.id + '">' + esc(p.first_name + ' ' + p.last_name) + (p.city ? ' <small>' + esc(p.city) + '</small>' : '') + '</button>'; }).join('') : '<span class="hint">' + esc(t('linkNoSuggest')) + '</span>') + '</div><div class="hint">' + esc(t('linkOther')) + '</div><button class="btn outline small" data-dismissname="1" style="margin-top:6px">' + esc(t('linkDismiss')) + '</button><div class="msg" id="linkMsg" hidden></div>' : '') + '</div>';
      }).join('') + '</div>' : '<div class="card"><div class="hint">' + esc(t('linkNone')) + '</div></div>');
    $('peopleResults').querySelectorAll('[data-linksort]').forEach(function (b) { b.onclick = function () { LINK.sort = b.getAttribute('data-linksort'); renderLinks(); }; });
    $('peopleResults').querySelectorAll('[data-link]').forEach(function (a) { a.onclick = async function (e) { e.preventDefault(); var k = a.getAttribute('data-link'); var n = LINK.rows.filter(function (x) { return x.name_key === k; })[0]; LINK.pick = n; busy(true); var s = await sb.rpc('suggest_people', { p_name: n.name }); busy(false); LINK.suggest = s.data || []; renderLinks(); }; });
    $('peopleResults').querySelectorAll('[data-linkto]').forEach(function (b) { b.onclick = function () { linkTo(parseInt(b.getAttribute('data-linkto'), 10), b); }; });
    // An out-of-state crew name is never going to match a Colorado person.
    var dn = $('peopleResults').querySelector('[data-dismissname]');
    if (dn) dn.onclick = async function () {
      if (!LINK.pick) return;
      dn.disabled = true;
      var r = await sb.rpc('dismiss_name', { p_name: LINK.pick.name });
      if (r.error) { var m = $('linkMsg'); if (m) { m.hidden = false; m.className = 'msg bad'; m.textContent = r.error.message; } dn.disabled = false; return; }
      LINK.rows = LINK.rows.filter(function (x) { return x.name_key !== LINK.pick.name_key; });
      LINK.pick = null; LINK.suggest = [];
      renderLinks();
    };
  }
  async function linkTo(personId, b) {
    if (!LINK.pick) return;
    if (b) b.disabled = true;
    var r = await sb.rpc('link_name', { p_name: LINK.pick.name, p_person: personId });
    if (r.error) { var m = $('linkMsg'); if (m) { m.hidden = false; m.className = 'msg bad'; m.textContent = r.error.message; } if (b) b.disabled = false; return; }
    LINK.rows = LINK.rows.filter(function (x) { return x.name_key !== LINK.pick.name_key; });
    LINK.pick = null; LINK.suggest = [];
    renderLinks();
  }

  // ── Game card ────────────────────────────────────────────────────
  // A game on a later day is not in today's list, so it is fetched on its
  // own. This is how a referee opens Saturday's game on Tuesday to ask for
  // an evaluation, and how View as reaches any game on the upcoming list.
  var OTHER = {};
  function renderGame(id) {
    var g = S.games.filter(function (x) { return String(x.game_id) === String(id); })[0] || OTHER[String(id)];
    S.game = g || null;
    if (!g) {
      $('gameBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>';
      busy(true);
      sb.from('games').select('game_id,date,game_num,kickoff,field,age_group,gender,competition,home,away,cr,ar1,ar2,fourth,venue,status,home_club,away_club,score_url').eq('game_id', id).limit(1).then(function (r) {
        busy(false);
        var x = (r.data || [])[0];
        if (!x) { $('gameBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('gameNotFound')) + '</div></div>'; return; }
        OTHER[String(id)] = x; renderGame(id);
      }, function () { busy(false); $('gameBody').innerHTML = '<div class="msg bad">' + esc(t('loadFailed')) + '</div>'; });
      return;
    }
    var inAt = S.checkins[String(g.game_id)], mins = Math.round((new Date(g.kickoff).getTime() - Date.now()) / 60000);
    var ev = eventFor(g), r = rulesFor(g), role = myRole(g);
    if (isHQ(g)) {
      $('gameBody').innerHTML = '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(ev ? ev.name : '') + ', ' + esc(dayLong(g.date)) + '</div><div class="disp" style="font-size:48px">' + esc(t('refereeHQ')) + '</div><div class="lead">' + esc(g.venue || '') + ', ' + esc(clock(g.kickoff)) + '</div></div>' +
        '<div style="margin:14px 20px 0">' + (inAt ? '<div class="btn done"><span class="disp">' + esc(t('checkedIn')) + '</span><small>' + esc(clock(inAt)) + '</small></div>' : '<div class="actions" style="padding:0">' + checkinBtn(g, null) + '</div><div class="msg bad" id="ci-msg-' + esc(g.game_id) + '" hidden></div>') + '</div>' +
        (ev && ev.blurb ? '<div class="card"><div class="sep" style="border:0;padding:0">' + esc(ev.blurb) + '</div></div>' : '') +
        '<div style="margin:14px 20px 0"><a class="btn outline" href="#ops">' + esc(t('opsEntry')) + '</a></div>';
      wireCheckin(g, $('gameBody'));
      return;
    }
    // A coach block is not a match: no teams, no score, role is Referee Coach.
    if (isCoachSlot(g)) {
      $('gameBody').innerHTML = '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(ev ? ev.name : g.competition || '') + ', ' + esc(dayLong(g.date)) + '</div><div class="disp" style="font-size:44px">' + esc(t('coachSlot')) + '</div><div class="lead">' + esc(g.venue || '') + (g.field ? ', ' + esc(fieldShort(g.field)) : '') + ', ' + esc(clock(g.kickoff)) + '</div></div>' +
        '<div style="margin:14px 20px 0">' + (inAt ? '<div class="btn done"><span class="disp">' + esc(t('checkedIn')) + '</span><small>' + esc(clock(inAt)) + '</small></div>' : '<div class="actions" style="padding:0">' + checkinBtn(g, null) + '</div><div class="msg bad" id="ci-msg-' + esc(g.game_id) + '" hidden></div>') + '</div>' +
        '<div style="margin:14px 20px 0"><a class="btn outline" href="#coach" style="width:100%">' + esc(t('coachingEntry')) + '</a></div>';
      wireCheckin(g, $('gameBody'));
      return;
    }
    var crew = ['cr', 'ar1', 'ar2', 'fourth'].filter(function (k) { return g[k]; }).map(function (k) { return esc(g[k]) + ' (' + esc(t('role.' + k)) + ')'; });
    $('gameBody').innerHTML =
      '<div class="pad" style="padding-top:16px"><div class="lead">' + esc(ev ? ev.name : g.competition || '') + (g.game_num ? ', ' + esc(g.game_num) : '') + ', ' + esc(dayLong(g.date)) + '</div>' +
      '<div class="row" style="display:flex;justify-content:space-between;align-items:baseline"><div class="disp" style="font-size:64px;line-height:.95">' + esc(clock(g.kickoff)) + '</div><div class="disp" style="font-size:64px;line-height:.95;color:var(--count)">' + esc(fieldShort(g.field)) + '</div></div>' +
      (mins > 0 ? '<div class="lead">' + esc(t('kicksIn')) + ' ' + (mins < 120 ? mins + ' min' : mins < 48 * 60 ? Math.round(mins / 60) + ' ' + esc(t('hoursWord')) : Math.round(mins / 1440) + ' ' + esc(t('daysWord'))) + '</div>' : '') + '</div>' +
      '<div style="margin:14px 20px 0" id="gameCheckin">' + (inAt ? '<div class="btn done"><span class="disp">' + esc(t('checkedIn')) + '</span><small>' + esc(clock(inAt)) + '. ' + esc(t('checkedInAt')) + '</small></div>' : '<div class="actions" style="padding:0">' + checkinBtn(g, null) + '</div><div class="msg bad" id="ci-msg-' + esc(g.game_id) + '" hidden></div>') + '</div>' +
      '<div class="card">' + ((g.home || g.away) ? '<div class="vsline"><span>' + esc(g.home || '') + '</span><span class="vs">vs</span><span>' + esc(g.away || '') + '</span></div>' : '') +
      '<div>' + esc(g.age_group || '') + (g.gender ? ', ' + esc(g.gender) : '') + (g.competition ? ', ' + esc(g.competition) : '') + '</div>' +
      (crewHtml(g) || '<div class="sep"><span class="hint">' + esc(t('crew')) + ':</span> ' + (crew.length > 1 ? crew.join(', ') : esc(myNameOn(g)) + ', ' + esc(t('role.' + role)) + (role === 'cr' ? '. ' + esc(t('alone')) : '')) + '</div>') +
      (ev && ev.blurb ? '<div class="sep">' + esc(ev.blurb) + '</div>' : '') + '</div>' +
      '<div style="margin:14px 20px 0;display:grid;grid-template-columns:1fr 1fr;gap:10px">' + (r ? '<a class="btn outline" href="' + esc(r) + '">' + esc(t('rules')) + '</a>' : '<div class="hint" style="align-self:center">' + esc(t('rulesNotPosted')) + '</div>') + '<a class="btn outline" href="#map/' + encodeURIComponent(g.venue || '') + '/' + encodeURIComponent(g.field || '') + '">' + esc(t('map')) + '</a></div>' +
      evalRequestHtml(g) +
      '<div class="disp h2">' + esc(t('afterGame')) + '</div>' +
      (g.score_url ? '<a class="rowbtn" href="' + esc(g.score_url) + '" target="_blank" rel="noopener"><span><span class="t">' + esc(t('gsaOpen')) + '</span><br><span class="s">' + esc(t('gsaHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' : '') +
      scoreHtml(g) +
      '<a class="rowbtn" href="incident.html?gameId=' + esc(g.game_id) + '&date=' + esc(g.date) + '&event=' + esc(ev ? ev.id : '') + '&by=' + encodeURIComponent(myNameOn(g)) + '"><span><span class="t">' + esc(t('incident')) + '</span><br><span class="s">' + esc(t('incidentHint')) + '</span></span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' +
      '<div class="hint" style="margin:8px 24px 0">' + esc(t('incidentNote')) + '</div><div id="gameInc"></div>';
    wireCheckin(g, $('gameBody'));
    gameIncLoad(g);
    wireScore(g);
    wireEvalRequest(g);
  }
  // ── Formal evaluation: the referee asks, the SDRD assigns a coach ──
  var ER = { mine: [], purpose: null };
  // One small pill. Tapping it asks what the evaluation is for (the SDRD
  // needs that to pick the coach), and that tap sends the request.
  function evalRequestHtml(g) {
    if (new Date(g.kickoff).getTime() < Date.now()) return '';
    var keys = S.me.nameKeys || [];
    if (!['cr', 'ar1', 'ar2', 'fourth'].some(function (k) { return keys.indexOf(key(g[k])) >= 0; })) return '';
    var req = (ER.mine || []).filter(function (r) { return String(r.game_id) === String(g.game_id); })[0];
    if (req) {
      // Money rides beside the workflow: the fee is stamped on the
      // request by the database, and the red pill with the Pay now
      // button stays through assignment until paid_at lands (Stripe
      // webhook, or an admin marking it settled by hand).
      var owes = req.fee_cents && !req.paid_at && (req.status === 'requested' || req.status === 'assigned');
      var pill = '<span class="pill ok">' + esc(t('evalReqShort')) + ': ' + esc(t('evalPurpose.' + req.purpose)) + ', ' + esc(t('evalStatus.' + req.status)) + '</span>' +
        (owes ? ' <span class="pill" style="border-color:var(--red);color:var(--badtext)">' + esc(t('evalPendingPay')) + '</span>' : '');
      if (!owes) return '<div class="pad" style="padding-top:10px">' + pill + '</div>';
      return '<div class="pad" style="padding-top:10px">' + pill +
        '<button class="btn go small" id="evalPayNow" style="margin-top:10px;width:100%">' + esc(t('evalPayBtn')) + ' · ' + money(req.fee_cents) + '</button>' +
        '<div class="msg" id="evalReqMsg" hidden></div></div>';
    }
    // The chips a referee sees are the requests they can actually make
    // (151): grade and history decide; the rest stays the Director of
    // Referee Development's call. No options yet points at the tracker.
    var gate = ER.gate;
    var opts = ['maintenance', 'upgrade_regional', 'upgrade_national'].filter(function (p) { return !gate || !!gate[p]; });
    if (!opts.length) return '<div class="pad" style="padding-top:10px"><a class="chip-btn small" href="#upgrade" style="display:inline-block;text-decoration:none">' + esc(t('evalReqTrack')) + '</a></div>';
    if (!ER.open) return '<div class="pad" style="padding-top:10px"><button class="chip-btn small" id="evalReqOpen">' + esc(t('evalReqShort')) + '</button></div>';
    return '<div class="pad" style="padding-top:10px"><div class="hint" style="padding-bottom:6px">' + esc(t('evalReqWhy')) + '</div><div class="chips">' + opts.map(function (p) { return '<button class="chip-btn small" data-purpose="' + p + '">' + esc(t('evalPurpose.' + p) + (FEES.eval[evalFeeKey(p)] ? ' · ' + money(FEES.eval[evalFeeKey(p)]) : '')) + '</button>'; }).join('') + '<button class="chip-btn small" id="evalReqCancel">' + esc(t('neverMind')) + '</button></div><div class="msg" id="evalReqMsg" hidden></div></div>';
  }
  function wireEvalRequest(g) {
    var pn = $('evalPayNow'); if (pn) pn.onclick = async function () {
      pn.disabled = true;
      var req = (ER.mine || []).filter(function (r) { return String(r.game_id) === String(g.game_id); })[0];
      if (!req) { pn.disabled = false; return; }
      var paid = await payStart({ kind: 'evaluation', purpose: req.purpose, game_id: g.game_id, ref_name: myNameOn(g), request_id: req.id }, 'evalReqMsg');
      if (!paid) pn.disabled = false;
    };
    var o = $('evalReqOpen'); if (o) o.onclick = function () { ER.open = true; renderGame(g.game_id); };
    var c = $('evalReqCancel'); if (c) c.onclick = function () { ER.open = false; renderGame(g.game_id); };
    $('gameBody').querySelectorAll('[data-purpose]').forEach(function (b) { b.onclick = async function () {
      b.disabled = true; var pp = b.getAttribute('data-purpose'); b.textContent = t('sending');
      // The request goes through FIRST, payment or not. The database
      // stamps the fee on it; the Director can assign a coach while
      // the money is chased, and a completed checkout sets paid_at
      // (the Stripe go-live carries that contract).
      var r = await sb.from('eval_requests').insert({ org_id: S.me.org_id, ref_person_id: S.me.person_id, ref_name: myNameOn(g), purpose: pp, game_id: g.game_id, game_date: g.date, venue: g.venue, status: 'requested' }).select('id').single();
      if (r.error) { b.disabled = false; b.textContent = t('evalPurpose.' + pp); say('evalReqMsg', r.error.message, 'bad'); return; }
      if (FEES.eval[evalFeeKey(pp)]) {
        var paid = await payStart({ kind: 'evaluation', purpose: pp, game_id: g.game_id, ref_name: myNameOn(g), request_id: r.data && r.data.id }, 'evalReqMsg');
        if (paid) return; // redirecting to checkout; the request already exists
        say('evalReqMsg', t('evalReqPendingSent'), 'good');
      }
      ER.open = false; await loadEvalRequests(); renderGame(g.game_id);
    }; });
  }
  async function loadEvalRequests() {
    await loadFees_();
    var r2 = await Promise.all([
      sb.from('eval_requests').select('id,game_id,game_date,venue,purpose,status,coach_person_id,ref_name,ref_person_id,note,created_at,fee_cents,paid_at').order('game_date'),
      sb.rpc('eval_req_gate')
    ]);
    ER.mine = r2[0].data || [];
    // Which requests this referee may make (151). Null (an error, or the
    // function not run yet) falls back to every chip, the old behavior.
    ER.gate = r2[1].error ? null : (r2[1].data || null);
  }

  // ── Notes ────────────────────────────────────────────────────────
  // ── Feedback, from any footer ────────────────────────────────────
  // One sentence from anyone makes the Hub better. Lands in the
  // feedback table (146); the program office reads it on the Board.
  function wireFeedback() {
    document.querySelectorAll('.credit .ver').forEach(function (v) {
      if (v.parentNode.querySelector('[data-fbk]')) return;
      var a = document.createElement('a');
      a.href = '#'; a.setAttribute('data-fbk', '1'); a.textContent = t('fbBtn');
      a.style.marginLeft = '8px';
      a.onclick = function (e) { e.preventDefault(); openFeedback(); };
      v.parentNode.appendChild(a);
    });
  }
  function openFeedback() {
    var old = document.getElementById('fbkCard'); if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'fbkCard';
    d.innerHTML = '<div class="card" style="position:fixed;left:12px;right:12px;bottom:70px;z-index:60;gap:8px;box-shadow:0 12px 40px rgba(0,0,0,.45)"><b>' + esc(t('fbTitle')) + '</b><div class="hint">' + esc(t('fbHint')) + '</div><textarea id="fbkBody" style="min-height:110px"></textarea><div class="actions" style="padding:0"><button class="btn primary small" id="fbkSend">' + esc(t('fbSend')) + '</button><button class="btn outline small" id="fbkCancel">' + esc(t('neverMind')) + '</button></div><div class="msg" id="fbkMsg" hidden></div></div>';
    document.body.appendChild(d);
    var ta = document.getElementById('fbkBody'); ta.focus();
    document.getElementById('fbkCancel').onclick = function () { d.remove(); };
    document.getElementById('fbkSend').onclick = async function () {
      var body = ta.value.trim();
      if (!body) { say('fbkMsg', t('fbEmpty'), 'bad'); return; }
      var b = document.getElementById('fbkSend'); b.disabled = true;
      var r = await sb.from('feedback').insert({ org_id: S.me.org_id, person_id: S.me.person_id, name: S.me.first_name + ' ' + S.me.last_name, screen: (location.hash || '#day').slice(0, 40), version: VERSION, body: body.slice(0, 1000) });
      if (r.error) { b.disabled = false; say('fbkMsg', r.error.message, 'bad'); return; }
      say('fbkMsg', t('fbThanks'), 'good');
      setTimeout(function () { d.remove(); }, 1400);
    };
  }
  // New feedback waiting: the gold strip on Your day.
  function fbPaint() {
    var fs = $('fbStrip'); if (fs) fs.innerHTML = S.unreadN > 0 ? '<a class="card fbnew" href="#notes"><b>' + esc(t('newFeedback').replace('{n}', S.unreadN)) + '</b><span class="hint">' + esc(t('newFeedbackHint')) + '</span></a>' : '';
  }
  function updateNoteBadge() {
    var a = document.querySelector('[data-tab-notes]');
    if (!a) return;
    a.href = notesHref();
    var b = a.querySelector('.tabbadge');
    if (S.unreadN > 0) {
      if (!b) { b = document.createElement('span'); b.className = 'tabbadge'; a.appendChild(b); }
      b.textContent = S.unreadN > 9 ? '9+' : String(S.unreadN);
    } else if (b) { b.remove(); }
  }
  function markRead(notes) {
    var ids = (notes || []).map(function (n) { return n.id; }).filter(Boolean);
    if (!ids.length) return;
    sb.rpc('mark_read', { ids: ids }).then(function () {}, function () {});
  }
  function scoreHtml(g) {
    var sc = (S.scores || {})[String(g.game_id)], started = new Date(g.kickoff).getTime() < Date.now();
    if (sc && sc.home_score != null) {
      return '<div class="card" style="gap:6px;border-color:var(--green)"><div class="hint" style="font-weight:700">' + esc(t('scoreSent')) + '</div><div style="display:flex;justify-content:space-between;align-items:baseline"><div><b>' + esc(g.home || t('home')) + '</b></div><div class="disp" style="font-size:40px">' + esc(sc.home_score) + ' <span style="color:var(--muted)">:</span> ' + esc(sc.away_score) + '</div><div style="text-align:right"><b>' + esc(g.away || t('away')) + '</b></div></div><div class="hint">' + esc(sc.status || '') + (sc.entered_by ? ', ' + esc(sc.entered_by) : '') + '. ' + esc(t('scoreFix')) + '</div><button class="btn outline small" id="scoreEdit">' + esc(t('scoreChange')) + '</button></div>';
    }
    if (!started) return '<div class="card"><div class="hint">' + esc(t('scoreLater')) + '</div></div>';
    return scoreForm(g, null);
  }
  function scoreForm(g, sc) {
    var num = function (id, v) { return '<input id="' + id + '" type="number" inputmode="numeric" min="0" max="99" value="' + (v == null ? '' : esc(v)) + '" style="font:inherit;font-family:var(--disp);font-style:italic;font-weight:800;font-size:40px;width:100%;text-align:center;padding:6px;border:2px solid var(--navy);border-radius:10px;background:var(--surface);color:var(--ink)">'; };
    return '<div class="card" style="gap:10px"><div class="hint" style="font-weight:700">' + esc(t('reportScore')) + '</div>' +
      '<div class="grid2"><div><div class="hint" style="text-align:center">' + esc(g.home || t('home')) + '</div>' + num('scHome', sc && sc.home_score) + '</div><div><div class="hint" style="text-align:center">' + esc(g.away || t('away')) + '</div>' + num('scAway', sc && sc.away_score) + '</div></div>' +
      '<button class="btn primary" id="scoreSend">' + esc(t('scoreSend')) + '</button><div class="hint">' + esc(t('reportScoreHint')) + '</div><div class="msg" id="scMsg" hidden></div></div>';
  }
  function wireScore(g) {
    var ed = $('scoreEdit');
    if (ed) ed.onclick = function () { ed.closest('.card').outerHTML = scoreForm(g, (S.scores || {})[String(g.game_id)]); wireScore(g); };
    var b = $('scoreSend');
    if (!b) return;
    b.onclick = async function () {
      var h = $('scHome').value.trim(), a = $('scAway').value.trim();
      if (h === '' || a === '') { say('scMsg', t('scoreBoth'), 'bad'); return; }
      b.disabled = true; b.textContent = t('sending');
      try {
        var res = await sb.rpc('hub_post_score', { p_game: g.game_id, p_home: Number(h), p_away: Number(a) });
        if (res.error) throw new Error(res.error.message);
        var j = res.data || {};
        if (!j.ok) throw new Error(j.err === 'final' ? t('scoreFinalLocked') : j.err === 'crew_only' ? t('scoreCrewOnly') : t('scoreFailed'));
        S.scores[String(g.game_id)] = { game_id: g.game_id, home_score: Number(h), away_score: Number(a), status: 'Reported', entered_by: myNameOn(g) };
        renderGame(g.game_id);
      } catch (e) { b.disabled = false; b.textContent = t('scoreSend'); say('scMsg', (e.message || t('scoreFailed')), 'bad'); }
    };
  }
  // Each note is a tappable row: who, when, where collapsed; the text
  // opens on tap, so a long history scans without scrolling through
  // every body. Staff also see rows still in the pipeline, with a
  // pill saying so and the raw note as the body meanwhile.
  // ── "New feedback is waiting" on the phone (246, function push-send) ──
  // The public half of the program's push key. The private half lives
  // only in Edge Function Secrets.
  var PUSH_KEY = 'BDAkztN4X54oe3t3yGngfpS1a1F78Lru0nIYK_EMCE17MXrcx7lvzjQhyOS_5E9lfzGDsCpUC-AUOh5rYH6CLY8';
  var PUSH = { state: null, busy: false, msg: '', kind: '' };   // state: on | off | blocked | install | none
  function pushCan() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function pushKeyBytes() { var b = atob((PUSH_KEY + '===').slice(0, PUSH_KEY.length + (4 - PUSH_KEY.length % 4) % 4).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  async function pushState() {
    // An iPhone only offers notifications to a Hub that sits on the Home Screen.
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var standalone = navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (!pushCan()) return ios && !standalone ? 'install' : 'none';
    if (Notification.permission === 'denied') return 'blocked';
    try {
      var reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
      if (!sub || Notification.permission !== 'granted') return 'off';
      // On only if this phone is on file for the person signed in now. A
      // phone handed over from someone else reads as off until they turn it on.
      var mine = await sb.from('push_subscriptions').select('id').eq('endpoint', sub.endpoint).limit(1);
      return !mine.error && (mine.data || []).length ? 'on' : 'off';
    } catch (e) { return 'none'; }
  }
  function pushCardHtml() {
    var st = PUSH.state;
    if (!st || st === 'none' || !S.me || S.me.previewing) return '';
    var btn = function (id, label, primary) { return '<button class="btn ' + (primary ? 'primary' : 'outline') + ' small" type="button" id="' + id + '"' + (PUSH.busy ? ' disabled' : '') + '>' + esc(label) + '</button>'; };
    return '<div class="card" style="gap:8px"><b>' + esc(t(st === 'on' ? 'pushOnTitle' : 'pushTitle')) + '</b>' +
      '<div class="hint">' + esc(t(st === 'on' ? 'pushOnHint' : st === 'blocked' ? 'pushBlocked' : st === 'install' ? 'pushInstall' : 'pushHint')) + '</div>' +
      (st === 'off' ? btn('pushOn', t('pushTurnOn'), true) : st === 'on' ? '<div style="display:flex;gap:8px;flex-wrap:wrap">' + btn('pushTest', t('pushTest'), false) + btn('pushOff', t('pushTurnOff'), false) + '</div>' : '') +
      (PUSH.msg ? '<div class="msg ' + PUSH.kind + '">' + esc(PUSH.msg) + '</div>' : '') + '</div>';
  }
  function pushPaint() {
    var el = $('pushCard'); if (!el) return;
    el.innerHTML = pushCardHtml();
    var say2 = function (k, kind) { PUSH.busy = false; PUSH.msg = k ? t(k) : ''; PUSH.kind = kind || ''; pushPaint(); };
    var start2 = function () { PUSH.busy = true; PUSH.msg = ''; pushPaint(); };
    var on = $('pushOn'), off = $('pushOff'), test = $('pushTest');
    if (on) on.onclick = async function () {
      start2();
      try {
        var perm = await Notification.requestPermission();
        if (perm !== 'granted') { PUSH.state = perm === 'denied' ? 'blocked' : 'off'; return say2(perm === 'denied' ? '' : 'pushNotNow', 'nudge'); }
        var reg = await navigator.serviceWorker.ready;
        var sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pushKeyBytes() });
        var j = sub.toJSON(), keys = j.keys || {};
        var r = await sb.rpc('push_subscribe', { p_endpoint: j.endpoint, p_p256dh: keys.p256dh || '', p_auth: keys.auth || '', p_lang: S.lang });
        if (r.error || r.data !== true) { try { await sub.unsubscribe(); } catch (e2) {} PUSH.state = 'off'; return say2('pushFail', 'bad'); }
        PUSH.state = 'on'; say2('pushDone', 'nudge');
      } catch (e) { PUSH.state = await pushState(); say2('pushFail', 'bad'); }
    };
    if (off) off.onclick = async function () {
      start2();
      try {
        var reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
        if (sub) { var dr = await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint); if (dr.error) { PUSH.state = 'on'; return say2('pushFail', 'bad'); } await sub.unsubscribe(); }
        PUSH.state = 'off'; say2('pushOffDone', 'nudge');
      } catch (e) { PUSH.state = await pushState(); say2('pushFail', 'bad'); }
    };
    if (test) test.onclick = async function () {
      start2();
      var r = null; try { r = await sb.functions.invoke('push-send', { body: { test: true } }); } catch (e) { r = null; }
      var d = r && r.data;
      if (!r || r.error || !d || d.status !== 'ok') return say2('pushTestFail', 'bad');
      say2(d.sent > 0 ? 'pushTestSent' : 'pushTestNone', d.sent > 0 ? 'nudge' : 'bad');
    };
  }
  async function pushCard() {
    if (!$('pushCard')) return;
    if (!S.me || S.me.previewing) { $('pushCard').innerHTML = ''; return; }
    var me = S.me.person_id;
    var st = await pushState();
    if (!S.me || S.me.person_id !== me) return;
    PUSH.state = st; pushPaint();
  }
  // ── Keep my details private (284) ─────────────────────────────────
  // The person's own switch. A database without it shows no card.
  var KP = { on: null, busy: false, bad: false, who: 0 };
  function keepPaint() {
    var el = $('keepCard'); if (!el) return;
    if (KP.on == null || !S.me || S.me.previewing) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="card" style="gap:8px"><b>' + esc(t(KP.on ? 'keepOnTitle' : 'keepTitle')) + '</b><div class="hint">' + esc(t(KP.on ? 'keepOnHint' : 'keepHint')) + '</div>' +
      '<button class="btn ' + (KP.on ? 'outline' : 'primary') + ' small" type="button" id="keepBtn"' + (KP.busy ? ' disabled' : '') + '>' + esc(t(KP.on ? 'keepTurnOff' : 'keepTurnOn')) + '</button>' + (KP.bad ? '<div class="msg bad">' + esc(t('keepFail')) + '</div>' : '') + '</div>';
    $('keepBtn').onclick = async function () {
      if (KP.on && !window.confirm(t('keepOffConfirm'))) return;
      KP.busy = true; KP.bad = false; keepPaint();
      var me = S.me.person_id, r = await sb.rpc('my_privacy_set', { p_on: !KP.on });
      if (!S.me || S.me.person_id !== me) return;
      KP.busy = false; if (r.error || typeof r.data !== 'boolean') KP.bad = true; else KP.on = r.data;
      keepPaint();
    };
  }
  async function keepCard() {
    if (!$('keepCard')) return;
    if (!S.me || S.me.previewing) { KP.on = null; keepPaint(); return; }
    var me = S.me.person_id;
    if (KP.who !== me) { KP = { on: null, busy: false, bad: false, who: me }; keepPaint(); }
    if (KP.on != null) { keepPaint(); return; }
    var r = await sb.rpc('my_privacy');
    if (!S.me || S.me.person_id !== me) return;
    if (!r.error && typeof r.data === 'boolean') KP.on = r.data;
    keepPaint();
  }
  // ── The sides of Notes ───────────────────────────────────────────
  // One person can be a referee, a futsal referee and a coach. ref and fut
  // are what they received; coach is their notebook. A side shows only
  // when there is something for it, and one side alone shows no buttons.
  // Whether a game was futsal is read from the game itself, once.
  var NSIDE = { fut: {}, asked: {}, who: null };
  function sideKey() { return 'hub-notes-side|' + (S.me && S.me.person_id); }
  function sideSaved() { try { return localStorage.getItem(sideKey()) || ''; } catch (e) { return ''; } }
  function sideSave(v) { try { if (!S.me.previewing) localStorage.setItem(sideKey(), v); } catch (e) {} }
  function isFutsal(g) { return /futsal/i.test([g.competition, g.game_type, g.age_group, g.venue, g.field].join(' ')); }
  function futsalNote(n) { return !!NSIDE.fut[String(n.game_id)]; }
  function hasFutsal() { return (S.me.titles || []).some(function (x) { return /futsal/i.test(String((x && x.label) || x || '')); }) || S.notes.some(futsalNote); }
  function noteSides() {
    var out = ['ref']; if (hasFutsal()) out.push('fut'); if (iCan('coaching')) out.push('coach');
    return out;
  }
  // Where the Notes tab goes. New feedback for the referee always wins.
  function notesHref() {
    if (!S.me || !iCan('coaching') || S.unreadN > 0 || (OFF.on && !OFF.err)) return '#notes';
    var sv = sideSaved();
    return sv === 'coach' || (!sv && !S.notes.length) ? '#coach/notes' : '#notes';
  }
  function sidesHtml(on) {
    var list = noteSides(); if (list.length < 2) return '';
    return '<div class="chips noteside" role="group" aria-label="' + esc(t('noteSideLabel')) + '">' + list.map(function (k) {
      var mineK = k === 'coach' ? [] : S.notes.filter(function (x) { return futsalNote(x) === (k === 'fut'); }), n = mineK.length;
      var fresh = k !== on && mineK.some(function (x) { return (S.unreadIds || []).indexOf(x.id) >= 0; });
      return '<button type="button" class="chip-btn' + (k === on ? ' on' : '') + '" data-side="' + k + '" aria-pressed="' + (k === on) + '">' + esc(t('noteSide.' + k)) + (n ? ' (' + n + ')' : '') + (fresh ? ' <span class="pill">' + esc(t('noteSideNew')) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function wireSides(box) {
    if (!box) return;
    box.querySelectorAll('[data-side]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-side'); sideSave(k); NSIDE.tapped = true; setTimeout(function () { NSIDE.tapped = false; }, 20000);
        if (k === 'coach') { if (location.hash === '#coach/notes') return; location.hash = '#coach/notes'; }
        else if (location.hash === '#notes') renderNotes(); else location.hash = '#notes';
      };
    });
  }
  async function futsalLoad() {
    var me = S.me; if (NSIDE.who !== me.person_id) NSIDE = { fut: {}, asked: {}, who: me.person_id };
    var ids = S.notes.map(function (n) { return n.game_id; }).filter(function (id) { return id && !NSIDE.asked[String(id)]; });
    if (!ids.length || NSIDE.fail || NSIDE.busy || (OFF.on && !OFF.err)) return;
    NSIDE.busy = true;
    try {
      var r = await within(sb.from('games').select('game_id,competition,game_type,age_group,venue,field').in('game_id', ids), 12000);
      NSIDE.busy = false;
      if (S.me !== me) return;
      if (r.error) NSIDE.fail = true;
      else {
        ids.forEach(function (id) { NSIDE.asked[String(id)] = 1; });
        (r.data || []).forEach(function (g) { if (isFutsal(g)) NSIDE.fut[String(g.game_id)] = 1; });
      }
      if (location.hash === '#notes') renderNotes();
    } catch (e) {}
  }
  function renderNotes() {
    if (NSIDE.who !== S.me.person_id) NSIDE = { fut: {}, asked: {}, who: S.me.person_id };
    var side = sideSaved() === 'fut' && hasFutsal() ? 'fut' : 'ref';
    // New feedback only on the other side: open that side.
    var newOn = function (k) { return S.notes.some(function (n) { return (S.unreadIds || []).indexOf(n.id) >= 0 && futsalNote(n) === (k === 'fut'); }); };
    if (hasFutsal() && !NSIDE.tapped && !newOn(side) && newOn(side === 'fut' ? 'ref' : 'fut')) side = side === 'fut' ? 'ref' : 'fut';
    $('noteSides').innerHTML = sidesHtml(side); wireSides($('noteSides'));
    var mineN = S.notes.filter(function (n) { return futsalNote(n) === (side === 'fut'); });
    futsalLoad();
    pushCard();
    // Read is what is on this side; new feedback on the other side stays new.
    // Until it is known which games were futsal, nothing is marked.
    var known = NSIDE.fail || !S.notes.some(function (n) { return n.game_id && !NSIDE.asked[String(n.game_id)]; });
    if (known) markRead(mineN);
    if (known) S.unreadIds = (S.unreadIds || []).filter(function (id) { return !mineN.some(function (n) { return n.id === id; }); });
    S.unreadN = S.unreadIds.length; updateNoteBadge();
    var fs0 = $('fbStrip'); if (fs0 && !S.unreadN) fs0.innerHTML = '';
    var cut = shiftDate(todayStr(), -30);
    var noteCard = function (n) {
      var body = n.final_note || n.cleaned_note || n.public_notes || '';
      var released = !n.cleanup_status || ['approved', 'edited'].indexOf(n.cleanup_status) >= 0;
      var aw = n.area ? areaWord(n.area) : '';
      if (aw && aw.indexOf('co90Area.') === 0) aw = n.area;
      var pills = (aw ? '<span class="pill">' + esc(aw) + '</span>' : '') + minTag(n.match_minute, n.topic) +
        (released ? '' : '<span class="pill" style="border:1px solid var(--gold);background:transparent">' + esc(t('noteUnreleased')) + '</span>');
      return '<div class="note notef"><button type="button" class="note-head" data-note-open aria-expanded="false">' +
        '<span class="who">' + esc(n.observer || '') + (n.rater_role ? ', ' + esc(n.rater_role) : '') + (n.date ? ', ' + esc(dayLong(n.date)) : '') + (n.field ? ', ' + esc(n.field) : '') + '</span>' +
        (pills ? '<span class="note-pills">' + pills + '</span>' : '') +
        '<svg class="note-chev" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6 8l4 4 4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>' +
        '<div class="text" hidden>' + esc(body || t('noteNoText')) + momsHtml(n.moments) + '</div></div>';
    };
    var recent = mineN.filter(function (n) { return !n.date || n.date >= cut; }), older = mineN.filter(function (n) { return n.date && n.date < cut; });
    $('notesList').innerHTML = mineN.length ? recent.map(noteCard).join('') + (older.length ? fold('notes-older', t('olderNotes'), older.length, older.map(noteCard).join(''), !recent.length) : '') : '<div class="note"><div class="text hint">' + esc(t(side === 'fut' ? 'noNotesFut' : 'noNotes')) + '</div></div>';
    $('notesList').querySelectorAll('[data-note-open]').forEach(function (b) {
      b.onclick = function () {
        var tx = b.parentElement.querySelector('.text');
        tx.hidden = !tx.hidden;
        b.setAttribute('aria-expanded', tx.hidden ? 'false' : 'true');
        b.parentElement.classList.toggle('open', !tx.hidden);
      };
    });
  }

  // ── A Help call, for the people it goes to (272) ─────────────────
  // On top of whatever screen is open: the text wakes the phone, this says
  // the same inside the Hub and takes the answer. Asked for on every load,
  // on coming back to the Hub, and every 45 seconds for whoever runs a
  // venue or the Command Center, only while the Hub is on screen.
  var HC = { rows: [], off: false, busy: false, seen: {}, msg: '', again: false, watch: false, html: '', at: 0, sure: 0 };
  // Everyone is asked for once per load; the server says who is a coordinator today.
  function hcMine() { return !!S.me && !S.me.previewing && !!S.me.person_id; }
  function hcWatch() { return hcMine() && (HC.watch || HC.rows.length || iCan('command_center') || iCan('scheduling')); }
  async function hcLoad() {
    if (HC.busy) { HC.again = true; return; }
    if (HC.off || document.hidden || !hcMine()) { if (HC.rows.length && !hcMine()) { HC.rows = []; hcPaint(); } return; }
    HC.busy = true;
    var me = S.me.person_id, r = await within(sb.rpc('my_help_calls'), 12000);
    HC.busy = false;
    if (HC.again) { HC.again = false; hcLoad(); return; }
    if (!hcMine() || S.me.person_id !== me) return;
    if (r.error) { if (/PGRST202|42883/.test(String(r.error.code || ''))) HC.off = true; return; }
    HC.watch = !!(r.data && r.data.watch);
    HC.rows = (r.data && Array.isArray(r.data.calls)) ? r.data.calls : [];
    if (HC.msg && !HC.rows.some(function (x) { return x.id === HC.msgId; })) HC.msg = '';
    var fresh = HC.rows.filter(function (x) { return x.status === 'open' && !HC.seen[x.id]; });
    fresh.forEach(function (x) { HC.seen[x.id] = 1; });
    if (fresh.length && navigator.vibrate) { try { navigator.vibrate([300, 150, 300]); } catch (e) {} }
    hcPaint();
  }
  // Handled keeps its own place on the right and takes two taps: the first
  // turns it into "Tap again to close", so a double tap on On my way can
  // never close a call.
  function hcPaint() {
    var el = $('helpCalls'); if (!el) return;
    var html = HC.rows.map(function (x) {
      var where = [x.venue, x.field].filter(Boolean).join(', ');
      return '<div class="hc' + (x.status === 'open' ? '' : ' way') + '"><div><b>' + esc(t('hcTitle').replace('{name}', x.name || '')) + '</b> ' + esc(where) + (where ? '. ' : '') + esc(String(x.reason || '').slice(0, 160)) + '. ' + esc(clock(x.at)) +
        (x.status === 'enroute' ? '<br>' + esc(t('hcWay').replace('{name}', x.by || '')) : '') + '</div><div class="hcb">' +
        (x.status === 'open' ? '<button type="button" class="btn small" data-hc="enroute" data-id="' + esc(x.id) + '">' + esc(t('hcGo')) + '</button>' : '<span></span>') +
        '<button type="button" class="btn small" data-hc="handled" data-id="' + esc(x.id) + '">' + esc(t(HC.sure === x.id ? 'hcSure' : 'hcDone')) + '</button></div></div>';
    }).join('') + (HC.msg ? '<div class="hc"><div>' + esc(HC.msg) + '</div></div>' : '');
    if (html === HC.html && el.hidden === !HC.rows.length) return;
    HC.html = html; HC.at = Date.now();
    el.hidden = !HC.rows.length;
    el.innerHTML = html;
    el.querySelectorAll('[data-hc]').forEach(function (b) {
      b.onclick = async function () {
        var id = parseInt(b.getAttribute('data-id'), 10), st = b.getAttribute('data-hc');
        if (Date.now() - HC.at < 700) return;            // the bar changed under the finger
        if (st === 'handled' && HC.sure !== id) { HC.sure = id; hcPaint(); setTimeout(function () { if (HC.sure === id) { HC.sure = 0; hcPaint(); } }, 6000); return; }
        el.querySelectorAll('button').forEach(function (x) { x.disabled = true; }); b.textContent = t('hcSending');
        var r = await within(sb.rpc('help_answer', { p_id: id, p_status: st }), 12000);
        var ok = !r.error && r.data && (r.data.ok || r.data.err === 'no_row');
        HC.msg = ok ? '' : t('hcFail'); HC.msgId = id; HC.sure = 0; HC.html = '';
        if (ok && st === 'handled') HC.rows = HC.rows.filter(function (x) { return x.id !== id; });
        if (ok && st === 'enroute' && S.me) HC.rows.forEach(function (x) { if (x.id === id) { x.status = 'enroute'; x.by = S.me.first_name + ' ' + S.me.last_name; } });
        hcPaint(); hcLoad();
      };
    });
  }
  setInterval(function () { if (hcWatch()) hcLoad(); }, 45000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) hcLoad(); });

  // ── Help ─────────────────────────────────────────────────────────
  var REASONS = [
    { id: 'roster', urgent: false, backend: 'Roster or game card problem' },
    { id: 'spectator', urgent: true, backend: 'Coach or spectator problem' },
    { id: 'redcard', urgent: false, backend: 'Red card or send-off' },
    { id: 'fight', urgent: true, backend: 'Fight or threat' },
    { id: 'injury', urgent: true, backend: 'Injury, trainer needed' }
  ];
  var IS_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function reasonBtn(r) {
    var sel = S.reason === r.id;
    return '<button class="reason' + (r.urgent ? ' urgent' : '') + (sel ? ' selected' : '') + '" data-reason="' + r.id + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' + esc(t('reasons.' + r.id)) +
      (sel ? '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="currentColor"></circle><path d="M6.5 11.5l3 3 6-6.5" stroke="var(--surface)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>' : '') + '</button>';
  }
  function renderHelp() {
    var body = (S.me ? S.me.first_name + ' ' + S.me.last_name : '') + (S.game ? ', ' + S.game.venue + ' ' + S.game.field : '') + ': ';
    var sms = 'sms:' + C.hotline + '?&body=' + encodeURIComponent(body);
    var urgent = REASONS.filter(function (r) { return r.urgent; }), queue = REASONS.filter(function (r) { return !r.urgent; });
    $('reasons').innerHTML =
      '<div class="grouplbl urgent">' + esc(t('groupUrgent')) + '</div>' + urgent.map(reasonBtn).join('') +
      '<div class="grouplbl">' + esc(t('groupQueue')) + '</div>' + queue.map(reasonBtn).join('') +
      '<div class="grouplbl">' + esc(t('groupHotline')) + '</div>' +
      (IS_PHONE ? '<a class="reason" href="' + sms + '">' + esc(t('hotline')) + ' <small>' + esc(C.hotlineShown) + '</small></a>'
                : '<div class="reason" style="cursor:default">' + esc(t('hotlineDesktop')) + ' <small><b>' + esc(C.hotlineShown) + '</b></small></div>') +
      '<div class="hint" style="color:var(--ink);padding:0 4px">' + esc(t('hotlineNote')) + '</div>';
    $('reasons').querySelectorAll('[data-reason]').forEach(function (b) { b.onclick = function () { S.reason = b.getAttribute('data-reason'); renderHelp(); renderConfirm(); }; });
    if (!S.reason) $('helpConfirm').innerHTML = '';
  }
  function renderConfirm() {
    var r = REASONS.filter(function (x) { return x.id === S.reason; })[0];
    if (!r) return;
    var g = S.game || nextGame();
    var where = g ? (g.venue + ', ' + g.field + (g.game_num ? ', ' + g.game_num : '')) : '';
    $('helpConfirm').innerHTML = '<div class="confirm"><div class="k">' + esc(t('youPicked')) + '</div><div class="v">' + esc(t('reasons.' + r.id)) + '</div>' +
      '<div style="font-size:15px;line-height:1.4">' + esc(S.me.first_name + ' ' + S.me.last_name) + (where ? ', ' + esc(where) : '') + '. ' + esc(t(r.urgent ? 'goesTo' : 'goesToQueue')) + '</div>' +
      '<button class="send" id="sendHelp">' + esc(t('sendIt')) + '</button><button class="cancel" id="cancelHelp">' + esc(t('neverMind')) + '</button><div class="msg" id="helpMsg" hidden></div></div>';
    $('helpConfirm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('cancelHelp').onclick = function () { S.reason = null; renderHelp(); $('helpConfirm').innerHTML = ''; };
    $('sendHelp').onclick = async function () {
      var b = $('sendHelp'); b.disabled = true; b.textContent = t('sendingHelp');
      // A weak signal can hold the send for a long time: the hotline is offered meanwhile.
      setTimeout(function () { var m0 = $('helpMsg'); if (b.isConnected && b.disabled && m0) { m0.hidden = false; m0.className = 'msg'; m0.innerHTML = esc(t('helpSlow')) + ' <a href="sms:' + C.hotline + '">' + esc(C.hotlineShown) + '</a>'; } }, navigator.onLine ? 5000 : 0);
      var ev = g ? eventFor(g) : S.events[0];
      try {
        // Database first (131): the row lands on the board live and the
        // command center is texted urgently. The old Apps Script call is
        // the fallback, so the help path never has one point of failure.
        var sent = false;
        try {
          var er = await sb.rpc('emergency_raise', { p_reason: t('reasons.' + r.id), p_details: '', p_game: g ? g.game_id : null, p_venue: g ? (g.venue || '') : '', p_field: g ? (g.field || '') : '' });
          sent = !er.error && er.data && er.data.ok;
        } catch (e2) { sent = false; }
        if (!sent) {
          var res = await fetch(C.backend, { method: 'POST', body: JSON.stringify({ action: 'emergency', event: ev ? ev.id : '', refName: myNameOn(g || {}), venue: g ? g.venue : '', field: g ? g.field : '', gameId: g ? g.game_id : '', reason: r.backend, details: '' }) });
          var j = await res.json();
          if (!j || j.status !== 'ok') throw new Error(j && j.message || 'error');
        }
        $('helpConfirm').innerHTML = '<div class="confirm" style="border-color:var(--green)"><div class="v">' + esc(t('helpSent')) + '</div><div class="hint" style="color:var(--ink)">' + esc(t('helpSentAt')) + ' ' + esc(clock(new Date().toISOString())) + '.</div></div>';
      } catch (e) {
        b.disabled = false; b.textContent = t('sendIt');
        var m = $('helpMsg'); m.hidden = false; m.className = 'msg bad'; m.innerHTML = esc(t('helpFailed')) + ' <a href="sms:' + C.hotline + '">' + esc(C.hotlineShown) + '</a>';
      }
    };
  }

  // ── Sign in ──────────────────────────────────────────────────────
  var email = '';
  function say(id, text, kind) { var el = $(id); el.hidden = false; el.textContent = text; el.className = 'msg ' + (kind || ''); }
  $('sendBtn').onclick = async function () {
    email = $('email').value.trim().toLowerCase();
    if (!email) return;
    $('sendBtn').disabled = true; say('msgEmail', t('sending'));
    var r = await sb.auth.signInWithOtp({ email: email });
    $('sendBtn').disabled = false;
    if (r.error) {
      var m = r.error.message || '';
      say('msgEmail', /No referee record|Database error/i.test(m) ? t('noRecord') : /rate limit|too many/i.test(m) ? t('tooMany') : t('couldNotSend') + m, 'bad');
      return;
    }
    $('stepEmail').hidden = true; $('stepCode').hidden = false; say('msgCode', t('codeSent'), 'good'); $('code').focus();
  };
  $('haveCode').onclick = function () { email = $('email').value.trim().toLowerCase(); if (!email) { say('msgEmail', t('emailFirst'), 'bad'); return; } $('stepEmail').hidden = true; $('stepCode').hidden = false; say('msgCode', t('codeFromHQ'), 'good'); $('code').focus(); };
  $('verifyBtn').onclick = async function () {
    var code = $('code').value.replace(/\D/g, '');
    if (code.length < 6) { say('msgCode', t('wholeCode'), 'bad'); return; }
    $('verifyBtn').disabled = true;
    var r = await sb.auth.verifyOtp({ email: email, token: code, type: 'email' });
    // A code made for the referee at Referee HQ is the other kind; accept both.
    var firstErr = r.error ? (r.error.message || r.error.code || String(r.error.status || '')) : '';
    if (r.error) { try { r = await sb.auth.verifyOtp({ email: email, token: code, type: 'magiclink' }); } catch (e) {} }
    if (r.error) {
      $('verifyBtn').disabled = false;
      // Say what the server actually said, so a failure names itself
      // instead of hiding behind one generic line. A used or replaced
      // code gets the guidance that would have saved tonight's calls.
      var secondErr = r.error.message || r.error.code || String(r.error.status || '');
      var dead = /expired|invalid/i.test(firstErr + secondErr);
      say('msgCode', t(dead ? 'codeDead' : 'badCode') + ' [' + email + ' / ' + firstErr + ' / ' + secondErr + ']', 'bad');
      return;
    }
    say('msgCode', t('signingIn'), 'good');
    await start();
  };

  // ── Polish ───────────────────────────────────────────────────────
  // Two small movements, both skipped when the phone asks for less motion,
  // and neither able to stop a tap from working (every step is guarded).
  // 1. A button that is working is its own progress bar. No screen has to
  //    ask for it: a .btn that was just pressed and is now disabled is
  //    working, and it stops when it is enabled again or leaves the page.
  // 2. In a row of pills where one is chosen, the highlight
  //    travels from the old choice to the new one.
  var CALM = false; try { CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function polishBusy(b) {
    try {
      if (!b || !b.isConnected || !b.disabled || b.classList.contains('busy')) return;
      b.classList.add('busy');
      var done = function () { try { b.classList.remove('busy'); mo.disconnect(); } catch (e) {} };
      var mo = new MutationObserver(function () { if (!b.disabled) done(); });
      mo.observe(b, { attributes: true, attributeFilter: ['disabled'] });
      setTimeout(done, 45000);
    } catch (e) {}
  }
  function polishGlide(el) {
    try {
      if (CALM || !el.animate) return;
      var row = el.parentNode; if (!row) return;
      var on = Array.prototype.filter.call(row.children, function (c) { return c.classList && c.classList.contains('on'); });
      // One chosen, and not the one pressed: a single choice is moving. Several chosen: tags, leave them be.
      if (on.length !== 1 || on[0] === el) return;
      var from = on[0].getBoundingClientRect(); if (!from.width) return;
      // A screen that redraws itself throws the row away. The new one is found
      // again only when that is certain: by its own id, or as the same-numbered
      // row of its kind under the same parent with the same count of them.
      var anchor = row.id ? null : row.closest('[id]'), cls = row.className, tries = 0, nth = -1, count = 0;
      var same = function () { return Array.prototype.filter.call(anchor.getElementsByClassName(cls.split(' ')[0]), function (r) { return r.className === cls; }); };
      if (anchor && cls) { var before = same(); nth = before.indexOf(row); count = before.length; }
      var find = function () {
        if (row.isConnected) return row;
        if (row.id) return document.getElementById(row.id);
        if (!anchor || !anchor.isConnected || nth < 0) return null;
        var after = same(); return after.length === count ? after[nth] : null;
      };
      var look = function () { try {
        var r = find(), now = r && Array.prototype.filter.call(r.children, function (c) { return c.classList && c.classList.contains('on'); });
        var to = now && now.length === 1 ? now[0].getBoundingClientRect() : null;
        if (!to || !to.width || (Math.abs(to.left - from.left) < 2 && Math.abs(to.top - from.top) < 2)) { if (++tries < 180) requestAnimationFrame(look); return; }
        var cs = getComputedStyle(now[0]), g = document.createElement('div');
        g.className = 'glide-ghost';
        g.style.cssText = 'left:' + from.left + 'px;top:' + from.top + 'px;width:' + from.width + 'px;height:' + from.height + 'px;border-radius:' + cs.borderRadius + ';background:var(--gold);';
        document.body.appendChild(g);
        var a = g.animate([
          { transform: 'translate(0,0) scale(1,1)', opacity: 0.9, offset: 0 },
          { transform: 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + (to.width / from.width) + ',' + (to.height / from.height) + ')', opacity: 0.9, offset: 0.75 },
          { transform: 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + (to.width / from.width) + ',' + (to.height / from.height) + ')', opacity: 0, offset: 1 }
        ], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)' });
        g.style.transformOrigin = '0 0';
        var gone = function () { try { g.remove(); } catch (e) {} };
        a.onfinish = gone; a.oncancel = gone; setTimeout(gone, 800);
      } catch (e) {} };
      requestAnimationFrame(look);
    } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    try {
      var t0 = ev.target && ev.target.closest ? ev.target : null; if (!t0) return;
      var pill = t0.closest('.chip-btn'); if (pill) polishGlide(pill);
      var b = t0.closest('button.btn'); if (!b) return;
      var id = b.id;
      // Redrawn at once under the same id: follow it. Later, only the button that was pressed counts.
      setTimeout(function () { polishBusy(b.isConnected ? b : (id ? document.getElementById(id) : null)); }, 0);
      setTimeout(function () { polishBusy(b); }, 160);
    } catch (e) {}
  }, true);

  // ── Signed out elsewhere ─────────────────────────────────────────
  // Sign out now ends the session on this device only. Before, it ended
  // every session the person had: signing out on a phone left a laptop
  // showing Your day with a dead session, where every search came back
  // empty and nothing said why (found live, 16 Dec).
  // And when a session does end under the Hub (it ran out, or it was
  // ended from somewhere else), the Hub now says so and goes to sign-in.
  var LEAVING = false;
  // The sign-in screen as a newcomer sees it: the email step, no old code, no old messages.
  function signinFresh() {
    try {
      $('stepEmail').hidden = false; $('stepCode').hidden = true; $('code').value = '';
      $('msgCode').hidden = true; $('msgEmail').hidden = true; $('sendBtn').disabled = false; $('verifyBtn').disabled = false;
    } catch (e) {}
  }
  // The person pressed Sign out. Nobody is left on the screen before the
  // sign-in service is asked, so its own "signed out" notice finds no one
  // to tell. With no signal the service cannot be reached and would leave
  // the session on the phone, signing the next person in as this one: the
  // stored session is then removed here.
  async function leave() {
    LEAVING = true;
    try { RUN++; } catch (eR) {}
    try { nbReset(); offOff(); resetPerson(); } catch (eN) {}
    try {
      try { liveStop(); } catch (e0) {}
      S.me = null; S.fam = null;
      var r = null; try { r = await sb.auth.signOut({ scope: 'local' }); } catch (e1) { r = { error: e1 }; }
      if (r && r.error) {
        try { Object.keys(localStorage).forEach(function (k) { if (/^sb-.+-auth-token/.test(k)) localStorage.removeItem(k); }); } catch (e2) {}
      }
      try { localStorage.removeItem('hub-snap'); localStorage.removeItem('hub-snap-coach'); } catch (e3) {}
      location.hash = ''; signinFresh(); show('s-signin');
    } finally { LEAVING = false; }
  }
  function signedOutHere() {
    if (LEAVING || !(S.me || S.fam)) return;
    try { RUN++; } catch (eR) {}
    try { nbReset(); offOff(); resetPerson(); } catch (eN) {}
    try { liveStop(); } catch (e) {}
    try { localStorage.removeItem('hub-snap'); localStorage.removeItem('hub-snap-coach'); } catch (e2) {}
    S.me = null; S.fam = null; location.hash = ''; signinFresh(); show('s-signin');
    say('msgEmail', t('signedOutElse'), 'bad');
  }
  try {
    sb.auth.onAuthStateChange(function (ev) {
      // Never call the sign-in service from inside its own callback: do the work a moment later.
      if (ev === 'SIGNED_OUT') setTimeout(signedOutHere, 0);
    });
  } catch (e) {}

  // ── Passkeys ─────────────────────────────────────────────────────
  // Sign in with the phone's own lock (face, fingerprint or PIN) in
  // place of an emailed code. The emailed code always stays.
  // Nothing here shows until passkeys are switched on in Supabase
  // (Authentication, Passkeys): until then the server refuses the list
  // call and the card and the button both stay hidden.
  // Supabase calls the feature experimental and the pinned client
  // library predates it, so the four calls are made here directly; every
  // failure leaves the person where they were, with the code still open.
  // PK_FOR: 'admin' while it is being tried, 'all' to offer it to everyone.
  var PK_FOR = 'admin';
  var PK = { state: null, list: [], busy: false, msg: '', kind: '', sure: '' };
  function pkCan() { try { return !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create && navigator.credentials.get); } catch (e) { return false; } }
  function pkHere() { try { return localStorage.getItem('hub-pk') === '1'; } catch (e) { return false; } }
  function pkMark(on) { try { if (on) localStorage.setItem('hub-pk', '1'); else localStorage.removeItem('hub-pk'); } catch (e) {} }
  function pkBuf(s) {
    s = String(s || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  function pkStr(buf) {
    var b = new Uint8Array(buf), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  // The server sends the WebAuthn options as JSON; the browser wants bytes.
  function pkOpts(o) {
    var out = {}; Object.keys(o || {}).forEach(function (k) { out[k] = o[k]; });
    out.challenge = pkBuf(o.challenge);
    if (o.user) { out.user = {}; Object.keys(o.user).forEach(function (k) { out.user[k] = o.user[k]; }); out.user.id = pkBuf(o.user.id); }
    ['excludeCredentials', 'allowCredentials'].forEach(function (k) {
      if (Array.isArray(o[k])) out[k] = o[k].map(function (c) { var d = {}; Object.keys(c).forEach(function (kk) { d[kk] = c[kk]; }); d.id = pkBuf(c.id); return d; });
    });
    return out;
  }
  // And back again: what the phone answered, as JSON for the server.
  function pkJson(cred) {
    if (cred && typeof cred.toJSON === 'function') { try { return cred.toJSON(); } catch (e) {} }
    var r = cred.response, resp = { clientDataJSON: pkStr(r.clientDataJSON) };
    if (r.attestationObject) { resp.attestationObject = pkStr(r.attestationObject); if (typeof r.getTransports === 'function') { try { resp.transports = r.getTransports(); } catch (e2) {} } }
    if (r.authenticatorData) resp.authenticatorData = pkStr(r.authenticatorData);
    if (r.signature) resp.signature = pkStr(r.signature);
    if (r.userHandle && r.userHandle.byteLength) resp.userHandle = pkStr(r.userHandle);
    var ext = {}; try { ext = cred.getClientExtensionResults() || {}; } catch (e3) {}
    var out = { id: cred.id, rawId: cred.id, type: 'public-key', response: resp, clientExtensionResults: ext };
    if (cred.authenticatorAttachment) out.authenticatorAttachment = cred.authenticatorAttachment;
    return out;
  }
  async function pkApi(method, path, body, jwt) {
    try {
      var res = await fetch(C.supabaseUrl + '/auth/v1/passkeys' + path, {
        method: method,
        headers: { apikey: C.publishableKey, Authorization: 'Bearer ' + (jwt || C.publishableKey), 'Content-Type': 'application/json', 'X-Supabase-Api-Version': '2024-01-01' },
        body: body ? JSON.stringify(body) : undefined
      });
      var j = null; try { j = await res.json(); } catch (e) {}
      // Only the server's short code or the status number is ever shown, never its sentence.
      var c = j && (typeof j.code === 'string' ? j.code : typeof j.error_code === 'string' ? j.error_code : '');
      return { ok: !!res.ok, data: j, code: res.ok ? '' : String(c && /^[a-z0-9_]{1,60}$/i.test(c) ? c : res.status || '') };
    } catch (e2) { return { ok: false, data: null, code: 'offline' }; }
  }
  function pkScope() { return !!(S.me && !S.me.previewing && pkCan() && (PK_FOR === 'all' || S.me.real_admin)); }
  function pkWhen(iso) { try { return new Date(iso).toLocaleDateString(S.lang === 'es' ? 'es' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } }
  function pkCardHtml() {
    if (!pkScope() || !PK.state || PK.state === 'none') return '';
    var dis = PK.busy ? ' disabled' : '';
    var rows = PK.list.map(function (p) {
      var sure = PK.sure === p.id;
      return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span class="hint" style="color:var(--ink)">' + esc(p.friendly_name || t('pkOne')) + (p.created_at ? ', ' + esc(pkWhen(p.created_at)) : '') + '</span>' +
        '<button class="btn outline small" type="button" data-pkdel="' + esc(p.id) + '"' + dis + '>' + esc(t(sure ? 'pkRemoveSure' : 'pkRemove')) + '</button></div>';
    }).join('');
    return '<div class="card" style="gap:8px"><b>' + esc(t(PK.list.length ? 'pkOnTitle' : 'pkTitle')) + '</b>' +
      '<div class="hint">' + esc(t(PK.list.length ? 'pkOnHint' : 'pkHint')) + '</div>' + rows +
      '<div><button class="btn ' + (PK.list.length ? 'outline' : 'primary') + ' small" type="button" id="pkAdd"' + dis + '>' + esc(t(PK.list.length ? 'pkAddMore' : 'pkAdd')) + '</button></div>' +
      (PK.msg ? '<div class="msg ' + PK.kind + '">' + esc(PK.msg) + '</div>' : '') + '</div>';
  }
  async function pkLoad() {
    var tok = await token(); if (!tok) { PK.state = 'none'; PK.list = []; return false; }
    var r = await pkApi('GET', '', null, tok);
    if (!r.ok || !Array.isArray(r.data)) { PK.state = 'none'; PK.list = []; return false; }
    PK.list = r.data.filter(function (p) { return p && p.id; }); PK.state = 'ok';
    // The sign-in button is offered only on a phone that has used or
    // added a passkey itself; once the person has none left, not at all.
    if (!PK.list.length) pkMark(false);
    return true;
  }
  function pkPaint() {
    var el = $('pkCard'); if (!el) return;
    el.innerHTML = pkCardHtml();
    var done = function (k, kind, extra) { PK.busy = false; PK.sure = ''; PK.msg = k ? t(k) + (extra ? ' [' + extra + ']' : '') : ''; PK.kind = kind || ''; pkPaint(); };
    var add = $('pkAdd');
    if (add) add.onclick = async function () {
      PK.busy = true; PK.msg = ''; PK.sure = ''; pkPaint();
      var tok = await token();
      var o = await pkApi('POST', '/registration/options', {}, tok);
      if (!o.ok || !o.data || !o.data.options || !o.data.challenge_id) return done('pkFail', 'bad', o.code);
      var cred = null;
      try { cred = await navigator.credentials.create({ publicKey: pkOpts(o.data.options) }); }
      catch (e) {
        // InvalidStateError: this phone already holds a passkey for this person.
        if (e && e.name === 'InvalidStateError') { pkMark(true); return done('pkHave', 'nudge'); }
        return done(e && e.name === 'NotAllowedError' ? 'pkNotNow' : 'pkFail', e && e.name === 'NotAllowedError' ? 'nudge' : 'bad', e && e.name !== 'NotAllowedError' ? e.name : '');
      }
      if (!cred) return done('pkNotNow', 'nudge');
      var v = await pkApi('POST', '/registration/verify', { challenge_id: o.data.challenge_id, credential: pkJson(cred) }, tok);
      if (!v.ok) return done('pkFail', 'bad', v.code);
      // Saved. If the list cannot be read back just now, keep the card and say so anyway.
      var had = PK.list.slice();
      if (!(await pkLoad())) { PK.state = 'ok'; PK.list = had.concat([{ id: (v.data && v.data.id) || 'new', created_at: new Date().toISOString() }]); }
      pkMark(true); done('pkDone', 'nudge');
    };
    el.querySelectorAll('[data-pkdel]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-pkdel');
        if (PK.sure !== id) { PK.sure = id; PK.msg = ''; return pkPaint(); }
        PK.busy = true; PK.msg = ''; pkPaint();
        var r = await pkApi('DELETE', '/' + encodeURIComponent(id), null, await token());
        if (!r.ok) return done('pkFail', 'bad', r.code);
        if (!(await pkLoad())) { PK.state = 'ok'; PK.list = PK.list.filter(function (p) { return p.id !== id; }); if (!PK.list.length) pkMark(false); }
        done('pkRemoved', 'nudge');
      };
    });
  }
  async function pkCard() {
    var el = $('pkCard'); if (!el) return;
    if (!pkScope()) { el.innerHTML = ''; return; }
    var me = S.me.person_id;
    await pkLoad();
    if (!S.me || S.me.person_id !== me) return;
    pkPaint();
  }
  // Sign-in screen: the button shows only on a phone that holds a passkey.
  function pkOffer() {
    // Signed out: nothing of the last person's card stays behind.
    PK = { state: null, list: [], busy: false, msg: '', kind: '', sure: '' };
    var c = $('pkCard'); if (c) c.innerHTML = '';
    var b = $('pkSignin'); if (!b) return;
    // .btn sets its own display, so the hidden attribute alone would not hide it.
    var on = pkCan() && pkHere();
    b.hidden = !on; b.style.display = on ? '' : 'none';
  }
  if ($('pkSignin')) $('pkSignin').onclick = async function () {
    var b = $('pkSignin'); b.disabled = true; say('msgEmail', t('pkAsking'));
    var fail = function (k, extra) { b.disabled = false; say('msgEmail', t(k) + (extra ? ' [' + extra + ']' : ''), 'bad'); };
    var o = await pkApi('POST', '/authentication/options', { gotrue_meta_security: {} });
    if (!o.ok || !o.data || !o.data.options || !o.data.challenge_id) return fail('pkSigninFail', o.code);
    var cred = null;
    try { cred = await navigator.credentials.get({ publicKey: pkOpts(o.data.options) }); }
    catch (e) { return fail(e && e.name === 'NotAllowedError' ? 'pkSigninNone' : 'pkSigninFail', e && e.name !== 'NotAllowedError' ? e.name : ''); }
    if (!cred) return fail('pkSigninNone');
    var v = await pkApi('POST', '/authentication/verify', { challenge_id: o.data.challenge_id, credential: pkJson(cred) });
    var s = v.data && (v.data.session || v.data);
    if (!v.ok || !s || !s.access_token || !s.refresh_token) return fail('pkSigninFail', v.code);
    var r = null; try { r = await sb.auth.setSession({ access_token: s.access_token, refresh_token: s.refresh_token }); } catch (e2) { r = { error: e2 }; }
    if (!r || r.error) return fail('pkSigninFail', r && r.error && (r.error.message || r.error.code) || '');
    pkMark(true); b.disabled = false; say('msgEmail', t('pkSignedIn'), 'good');
    await start();
  };

  // ── Live updates ─────────────────────────────────────────────────
  // One subscription while signed in. A change to anything the person can
  // see refreshes the screen they are on, a few hundred milliseconds later
  // so a burst of writes becomes one redraw. The 60-second timer stays as
  // the fallback for a phone that lost its connection.
  var LIVE = { channel: null, games: null, timer: null };
  // Live updates cost battery: a socket held open and a reload on every
  // change. So they run only for people running a venue, only while the
  // Command Center board is on screen, only for today's rows, and never
  // while the phone is in a pocket. A referee's screen is still right: a
  // check-in is their own tap, and anything else refreshes when they come
  // back to the app.
  function liveWanted() {
    return !!(S.me && (iCan('command_center') || iCan('scheduling')) && location.hash === '#ops' && !document.hidden);
  }
  function liveStart() {
    if (LIVE.channel || !sb.channel || !liveWanted()) return;
    try {
      var today = todayStr();
      LIVE.channel = sb.channel('hub-live');
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'checkins', filter: 'date=eq.' + today }, function () { liveBump(); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'staff_messages', filter: 'date=eq.' + today }, function () { liveBump(); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'emergencies' }, function () { liveBump(true); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'late_notices', filter: 'date=eq.' + today }, function () { liveBump(); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'announcements' }, function () { liveBump(); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'alerts' }, function () { liveBump(); });
      LIVE.channel.on('postgres_changes', { event: '*', schema: 'public', table: 'scores' }, function () { liveBump(); });
      LIVE.channel.subscribe();
    } catch (e) { LIVE.channel = null; }
    // Today's games: the database adds one small row only when a game
    // really changed (250). Its own channel, so a database
    // that has not had 250 yet cannot take the listeners above down.
    try {
      LIVE.games = sb.channel('hub-live-games');
      LIVE.games.on('postgres_changes', { event: '*', schema: 'public', table: 'board_pokes', filter: 'date=eq.' + today }, function () { liveBump(); });
      LIVE.games.subscribe();
    } catch (e) { LIVE.games = null; }
  }
  function liveStop() {
    if (!LIVE.channel && !LIVE.games) return;
    if (LIVE.channel) { try { sb.removeChannel(LIVE.channel); } catch (e) {} }
    LIVE.channel = null;
    if (LIVE.games) { try { sb.removeChannel(LIVE.games); } catch (e) {} LIVE.games = null; }
  }
  function liveSync() { if (liveWanted()) liveStart(); else liveStop(); }
  var LOADING = false;
  // Never redraw under someone's fingers: if a box on this screen has focus, wait.
  function typing() { var a = document.activeElement; return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'button'); }
  // Many changes in a burst (a whole crew checking in) become one reload.
  // Debounced 3s; full refetches are floored to one per 15s so a
  // check-in rush does not re-pull the whole day per tap. An
  // emergency event (urgent) skips the floor.
  function liveBump(urgent) {
    if (urgent) LIVE.urgent = true;
    clearTimeout(LIVE.timer);
    var wait = LIVE.urgent ? 1000 : Math.max(3000, (LIVE.lastLoad || 0) + 15000 - Date.now());
    // A steady stream of changes must not put the reload off for ever:
    // never more than 20 seconds after the first one that is waiting.
    if (!LIVE.since) LIVE.since = Date.now();
    wait = Math.max(0, Math.min(wait, LIVE.since + 20000 - Date.now()));
    LIVE.timer = setTimeout(function () {
      if (LOADING || typing()) { LIVE.since = 0; liveBump(); return; }
      LIVE.urgent = false; LIVE.since = 0;
      if (location.hash === '#ops' && !document.hidden) loadOps().then(renderOps);
    }, wait);
  }
  // Coming back to the app after a while: one fresh read of the screen you are on.
  var LAST_ACTIVE = Date.now();
  function refreshIfStale() {
    if (!S.me || LOADING || typing() || document.hidden) return;
    if (OFF.on || Date.now() - LAST_ACTIVE < 5 * 60000) return;
    LAST_ACTIVE = Date.now();
    if (!navigator.onLine) { offOn(); return; }
    var h = location.hash;
    if (h === '#ops') loadOps().then(renderOps);
    else if (h === '#center' || h.indexOf('#center/') === 0) loadCenter().then(function () { return CC.tab === 'evals' ? null : centerTab(); }).then(renderCenter);
    else if (h === '#coach') loadCoach().then(renderCoach);
    else if (h === '' || h === '#day') loadDay().then(renderDay);
  }

  // ── Routing ──────────────────────────────────────────────────────
  // ── The Guardian Hub: a minor's guardian signs in with the email on the
  // minor's record, sees every program text, and holds the texting switch.
  function famLinkCard() {
    return '<a class="item" href="#family"><div><b>' + esc(t('famTitle')) + '</b><br><span class="hint">' + esc(t('famLink')) + '</span></div><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>';
  }
  var FAM_IN = 'font:inherit;width:100%;padding:10px;border:1px solid var(--muted);border-radius:8px;background:var(--surface);color:var(--ink)';
  // The parent's own name and phone (283). A database without it shows no form.
  async function loadFamC() {
    var r = await sb.rpc('family_contacts'); if (r.error || !Array.isArray(r.data)) return;
    S.famC = {}; r.data.forEach(function (x) { S.famC[x.person_id] = x; });
    if ($('famBody') && location.hash === '#family') renderFamily();
  }
  function renderFamily() {
    if (!S.famC && !S.famCAsked) { S.famCAsked = true; loadFamC(); }
    var d = S.fam || { wards: [] };
    // sms timestamps are full timestamptz, which dayLong cannot take.
    var tsDay = function (ts) { return new Date(ts).toLocaleDateString(S.lang === 'es' ? 'es-US' : 'en-US', { month: 'short', day: 'numeric' }); };
    var fb = $('famBack'); if (fb) fb.style.display = S.me ? '' : 'none';
    var so = $('famSignOut'); if (so) so.onclick = async function (e) {
      e.preventDefault(); await leave();
    };
    $('famBody').innerHTML = ((d.wards || []).map(function (w) {
      var ok = w.consent && w.consent.ok;
      var msgs = (w.messages || []).filter(function (m) { return m.status !== 'skipped'; });   // only what really went or is waiting
      var pLabel = function (p) { var k = 'famP.' + p, v = t(k); return v === k ? p : v; };
      return '<div class="card" style="gap:8px">' +
        '<div class="disp" style="font-size:28px">' + esc(w.name) + '</div>' +
        (ok ? '<span class="pill ok" style="align-self:flex-start">' + esc(t('famOk')) + (w.consent.at ? ', ' + esc(tsDay(w.consent.at)) : '') + '</span>'
            : '<span class="pill" style="align-self:flex-start">' + esc(t('famNo')) + '</span>') +
        '<div class="hint">' + esc(t('famWhat')) + '</div>' +
        '<div class="actions no-print" style="padding:0">' + (ok
          ? '<button class="btn outline" data-fam-rev="' + w.person_id + '">' + esc(t('famRevoke')) + '</button>'
          : '<button class="btn primary" data-fam-ok="' + w.person_id + '">' + esc(t('famApprove')) + '</button>') + '</div>' +
        (S.famC ? '<div class="no-print" style="display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--line);padding-top:8px"><b>' + esc(t('famPhone')) + '</b><div class="hint">' + esc(t('famPhoneHint')) + '</div>' +
          '<input id="famN' + w.person_id + '" type="text" autocomplete="name" maxlength="80" aria-label="' + esc(t('famPhoneName')) + '" placeholder="' + esc(t('famPhoneName')) + '" value="' + esc((S.famC[w.person_id] || {}).name || '') + '" style="' + FAM_IN + '">' +
          '<input id="famT' + w.person_id + '" type="tel" autocomplete="tel" maxlength="30" aria-label="' + esc(t('famPhoneNum')) + '" placeholder="' + esc(t('famPhoneNum')) + '" value="' + esc((S.famC[w.person_id] || {}).phone || '') + '" style="' + FAM_IN + '">' +
          '<button class="btn outline" data-fam-ph="' + w.person_id + '">' + esc(t('famPhoneSave')) + '</button></div>' : '') +
        fold('fam-' + w.person_id, t('famMsgs'), msgs.length, msgs.length ? msgs.map(function (m) {
          return '<div class="note"><div class="who">' + esc(tsDay(m.at)) + ', ' + esc(clock(m.at)) + ', ' + esc(pLabel(m.purpose)) + (m.by ? ', ' + esc(m.by) : '') + '</div><div class="text">' + esc(m.body || '') + '</div></div>';
        }).join('') : '<div class="pad hint">' + esc(t('famNone')) + '</div>', false) +
        '<div class="msg" id="famMsg' + w.person_id + '" hidden></div></div>';
    }).join('')) || '<div class="card"><div class="hint">' + esc(t('famEmpty')) + '</div></div>';
    $('famBody').querySelectorAll('[data-fam-ph]').forEach(function (b) {
      b.onclick = async function () {
        var pid = parseInt(b.getAttribute('data-fam-ph'), 10), nm = $('famN' + pid).value.trim(), ph = $('famT' + pid).value.trim();
        if (ph ? nm.length < 2 || ph.replace(/\D/g, '').length < 10 : !(S.famC[pid] || {}).phone) { say('famMsg' + pid, t('famPhoneNeed'), 'bad'); return; }
        b.disabled = true;
        var r = await sb.rpc('family_contact_save', { p_person: pid, p_name: nm, p_phone: ph });
        b.disabled = false;
        if (r.error || r.data !== true) { say('famMsg' + pid, t('famPhoneFail'), 'bad'); return; }
        S.famC[pid] = { person_id: pid, name: nm, phone: ph }; say('famMsg' + pid, t(ph ? 'famPhoneSaved' : 'famPhoneGone'), 'good');
      };
    });
    $('famBody').querySelectorAll('[data-fam-ok],[data-fam-rev]').forEach(function (b) {
      b.onclick = async function () {
        var grant = b.hasAttribute('data-fam-ok');
        var pid = parseInt(b.getAttribute(grant ? 'data-fam-ok' : 'data-fam-rev'), 10);
        if (!grant && !window.confirm(t('famRevokeConfirm'))) return;
        b.disabled = true;
        var r = await sb.rpc('guardian_consent', { p_person: pid, p_grant: grant });
        if (r.error || r.data !== true) { b.disabled = false; say('famMsg' + pid, (r.error && /parent or guardian has to approve/.test(r.error.message || '')) ? t('famShared') : (r.error && r.error.message) || t('opsTextFail'), 'bad'); return; }
        var g = await sb.rpc('guardian_overview');
        if (g.data) S.fam = g.data;
        renderFamily();
      };
    });
  }
  // The visit log (185): the Hub counts its own screen opens and sends
  // them a few at a time. Screen names only, never an id or anything typed.
  var VIS = {}, VIS_T = null;
  function visFlush() {
    var keys = Object.keys(VIS); if (!keys.length || !S.me) return;
    var batch = VIS; VIS = {};
    try { sb.rpc('log_visits', { p: batch }).then(function () {}, function () {}); } catch (e) {}
  }
  function visNote() {
    var sc = (location.hash || '#day').slice(1).split('/')[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'day';
    VIS[sc] = (VIS[sc] || 0) + 1;
    if (!VIS_T) {
      VIS_T = setInterval(visFlush, 60000);
      document.addEventListener('visibilitychange', function () { if (document.hidden) visFlush(); });
    }
  }
  function route() {
    document.body.classList.toggle('fin-only', !!S.me && financeOnly()); document.body.classList.toggle('class-only', !!S.me && classOnly());
    if (S.me) visNote();
    if (!S.me) {
      // A guardian has no referee record: their whole Hub is the family screen.
      if (S.fam && (S.fam.wards || []).length) { show('s-family'); renderFamily(); } else show('s-signin');
      return;
    }
    var h = location.hash.replace(/^#/, '') || 'day';
    if (OFF.on) {
      if (!offCan(h)) { OFF.no = true; offBar(); offTry(); location.hash = '#day'; return; }
      if (h !== 'day') { OFF.no = false; offBar(); }
    }
    if (h.indexOf('coach') === 0 && !iCan('coaching')) { location.hash = '#day'; return; }
    if (h.indexOf('coachcard/') === 0) { if (!iCan('review')) { location.hash = '#day'; return; } show('s-ref'); renderCoachCard(decodeURIComponent(h.slice(10))); return; }
    if (h.indexOf('ref/') === 0) { if (!canSeeRef()) { location.hash = '#day'; return; } show('s-ref'); renderRef(decodeURIComponent(h.slice(4))); return; }
    if (h.indexOf('eval/') === 0) { if (!(iCan('evaluations') || iCan('review'))) { location.hash = '#day'; return; } show('s-eval'); renderEval(parseInt(h.slice(5), 10)); return; }
    if (h === 'upgrade' || h.indexOf('upgrade/') === 0) { show('s-upgrade'); renderUpgrade(h === 'upgrade' ? null : parseInt(h.slice(8), 10)); return; }
    if (h.indexOf('map/') === 0) { var mp = h.slice(4).split('/'); show('s-map'); renderMap(decodeURIComponent(mp[0] || ''), decodeURIComponent(mp[1] || '')); return; }
    if (h === 'family') { if (S.fam && (S.fam.wards || []).length) { show('s-family'); renderFamily(); } else location.hash = '#day'; return; }
    if (h === 'eod') { if (!canEod()) { location.hash = '#day'; return; } $('eodBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-eod'); loadEod().then(renderEod).catch(function (e) { $('eodBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'assign') { if (!iCan('assigning')) { location.hash = '#day'; return; } $('assignBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-assign'); loadAssign().then(renderAssign).catch(function (e) { $('assignBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'setup') { if (!canSetup()) { location.hash = '#day'; return; } $('setupBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-setup'); SU.ev = null; loadSetup().then(renderSetup).catch(function (e) { $('setupBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'sched') { if (!canSched()) { location.hash = '#day'; return; } $('schedBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-sched'); loadSched().then(renderSched).catch(function (e) { $('schedBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'emerg') { if (!canEmerg()) { location.hash = '#day'; return; } show('s-emerg'); renderEmerg(null); setTimeout(function () { $('emergQ').focus(); }, 50); return; }
    if (h === 'people') { if (!iCan('people')) { location.hash = '#day'; return; } show('s-people'); PP.person = null; personCardHome().innerHTML = ''; renderPeople(); setTimeout(function () { $('peopleQ').focus(); }, 50); return; }
    if (h === 'ops') { if (!iCan('command_center')) { location.hash = '#day'; return; } if (OPS.openStaff) { OPS.tab = 'staff'; OPS.openStaff = false; } $('opsBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-ops'); loadOps().then(renderOps).catch(function (e) { $('opsBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'state') { if (!iCan('state_view')) { location.hash = '#day'; return; } $('stateBody').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-state'); loadState().then(function () { return sb.rpc('hub_usage').then(function (r) { ST.usage = r.data || null; }, function () { ST.usage = null; }); }).then(function () { return sb.rpc('visit_report', { p_days: 30 }).then(function (r) { ST.visits = r.data || null; }, function () { ST.visits = null; }); }).then(renderState).catch(function (e) { $('stateBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (/^center\/(evals|schedule|weekend|coverage|coaches|co90|ceu|ai|queue)$/.test(h)) { CC.tab = h.slice(7); if (CC.tab === 'weekend') { CC.tab = 'schedule'; CC.sdate = weekendDays()[0]; CC.pick = null; } h = 'center'; }
    if (h === 'center') { if (!iCan('review')) { location.hash = '#day'; return; } $('centerBody').innerHTML = skelCard() + skelCard(); show('s-center'); loadCenter().then(function () { return CC.tab === 'evals' ? null : centerTab(); }).then(renderCenter).catch(function (e) { $('centerBody').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'review') { if (!iCan('review')) { location.hash = '#day'; return; } $('reviewList').innerHTML = '<div class="card"><div class="hint">' + esc(t('loadingReview')) + '</div></div>'; show('s-review'); loadReview().then(renderReview).catch(function (e) { $('reviewList').innerHTML = '<div class="msg bad">' + esc(t('reviewFailed') + ' ' + (e && e.message || '')) + '</div>'; }); return; }
    if (h === 'coach') { loadCoach().then(function () { renderCoach(); }); show('s-coach'); }
    else if (h.indexOf('coach/game/') === 0) { var cg = h.slice(11).split('/'); (S.coach.games.length ? Promise.resolve() : loadCoach()).then(function () { renderCoachGame(cg[0], cg[1]); }); show('s-coachgame'); }
    else if (h === 'coach/notes' || h.indexOf('coach/notes/') === 0) { loadCoach().then(function () { renderMyNotes(); }); show('s-mynotes'); nbRoute(h); }
    else if (h.indexOf('game/') === 0) { renderGame(h.slice(5)); show('s-game'); }
    else if (h === 'notes') { renderNotes(); show('s-notes'); }
    else if (h === 'year' || h.indexOf('year/') === 0) { show('s-year'); renderYear(h.slice(5)); }
    else if (h === 'program' || h.indexOf('program/') === 0) { if (PROG.ok === false) { location.hash = '#day'; return; } show('s-program'); renderProgram(h.slice(8)); }
    else if (h === 'help') { renderHelp(); show('s-help'); }
    else { renderDay(); show('s-day'); }
  }
  function renderAll() { if (S.me) route(); else if (S.fam && (S.fam.wards || []).length) renderFamily(); }
  window.addEventListener('hashchange', function () { if (location.hash !== '#help') S.reason = null; });
  var LAST_HASH = '';
  window.addEventListener('hashchange', function (e) { var old = (e.oldURL || '').split('#')[1]; if (old != null && old.indexOf('ref/') !== 0 && old.indexOf('coachcard/') !== 0) REF.from = '#' + old; });
  window.addEventListener('hashchange', route);

  // RUN: only the newest start() goes on; signing out stops the one under way.
  var STARTED = false, STARTING = 0, RUN = 0;
  async function start() { STARTING++; try { return await start_(); } finally { STARTING--; } }
  async function start_() {
    var run = ++RUN, was = S.me;
    var painted = snapPaint();
    if (was && !samePerson(was, S.me)) S.coach = { games: [], venue: null, game: null, ref: null, area: null, notes: [] };
    OFF.day = painted;
    // Nothing back after four seconds, or the phone knows it is offline: the saved day comes up now.
    var slow = setTimeout(function () { if (run !== RUN) return; if (offOn() && !painted) { painted = true; offShow(); } }, navigator.onLine ? 4000 : 0);
    // start() runs again when View as begins or ends, and these caches are
    // keyed to a person: without the reset, the season board and the badge
    // counts keep showing whoever loaded first (found live, viewing as a
    // referee showed the admin's season).
    SEAS = { year: null, data: null, tried: false, months: null, mTried: false, wall: null, wTried: false };
    nbReset();
    PILLS = { at: 0, d: {} };
    // The year belongs to whoever is signed in or being viewed as.
    PROG = { ok: null, asked: false, y: {} }; LEAD = { at: 0, who: 0, d: null, busy: false }; classReset();
    PUSH = { state: null, busy: false, msg: '', kind: '' };
    PK = { state: null, list: [], busy: false, msg: '', kind: '', sure: '' };
    YEAR = {}; YEARP = {}; WRAP.me = null; WRAP.board = null; WRAP.year = null; WRAP.kept = {};
    var me = await loadMe();
    if (run !== RUN) { clearTimeout(slow); return; }
    if (!me) clearTimeout(slow);
    if (!me && ME_ERR && !(S.me && S.me.previewing)) {
      S.me = null;
      if (snapOld()) { OFF.day = true; offOn(ME_WHY); if (!painted) offShow(); return; }
    }
    if (!samePerson(S.me, me)) { var had = !!S.me || !me; resetPerson(); if (had) painted = false; }
    S.me = me;
    langSave();
    if (S.me) flushOutbox();
    pkCard();
    if (!S.me) {
      offOff();
      if (!ME_ERR) { try { localStorage.removeItem('hub-snap'); localStorage.removeItem('hub-snap-coach'); } catch (e0) {} }
      // No referee record: a guardian email lands on the family screen.
      var g0 = await sb.rpc('guardian_overview');
      if (run !== RUN) return;
      if (g0.data && (g0.data.wards || []).length) { S.fam = g0.data; show('s-family'); renderFamily(); return; }
      show('s-signin');
      // The silent bounce, no longer silent: a working session with no
      // person behind it says so, instead of showing sign-in again as if
      // nothing happened (the whole Rush East morning, in one message).
      try {
        var ses = await sb.auth.getSession();
        if (run !== RUN) return;
        if (ses.data && ses.data.session) {
          var m0 = $('msgEmail');
          if (m0 && ME_ERR) {
            // Signed in, but the record could not be read: say that, and offer the read again.
            m0.hidden = false; m0.className = 'msg bad';
            m0.innerHTML = esc(t('signedInNoReach').replace('{e}', (ses.data.session.user || {}).email || '')) + ' <span class="hint">(' + esc(ME_ERR.slice(0, 80)) + ')</span><div style="margin-top:10px"><button class="btn outline small" type="button" id="meRetry">' + esc(t('signedInRetry')) + '</button></div>';
            var mr = $('meRetry'); if (mr) mr.onclick = function () { mr.disabled = true; start(); };
          } else
          if (m0) { m0.hidden = false; m0.className = 'msg bad'; m0.textContent = t('signedInNoRecord').replace('{e}', (ses.data.session.user || {}).email || ''); }
        }
      } catch (e1) {}
      return;
    }
    if (S.me.language === 'es' && S.lang !== 'es') { S.lang = 'es'; applyWords(); }
    await loadDay();
    clearTimeout(slow);
    if (run !== RUN) return;
    if (OFF.on) offShow(); else route();
    // A referee or staff member who is also a guardian gets the family card on Your day.
    sb.rpc('guardian_overview').then(function (g) {
      if (g.data && (g.data.wards || []).length) { S.fam = g.data; var el = $('familyLine'); if (el) el.innerHTML = '<div class="list">' + famLinkCard() + '</div>'; }
    });
    liveSync();
    // View as and a return from no signal run start() again: one set of listeners is enough.
    if (STARTED) return;
    STARTED = true;
    var ticks = 0;
    setInterval(function () {
      if (!S.me || document.hidden) return;
      ticks++;
      if (location.hash === '' || location.hash === '#day') tickCountdown();
      // The board without a live socket (a referee-only tester, or the socket dropped) refreshes every two minutes.
      else if (location.hash === '#ops' && OPS.tab === 'board' && !LIVE.channel && ticks % 2 === 0 && !LOADING && !typing()) loadOps().then(renderOps);
    }, 60000);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { liveStop(); return; }
      liveSync(); refreshIfStale();
    });
    window.addEventListener('hashchange', liveSync);
    window.addEventListener('focus', refreshIfStale);
  }
  // A Hub saved to the home screen is never reloaded by the phone: it comes
  // back from memory exactly as it was left, so it kept the old release
  // until someone force-closed it. When the Hub comes back to the front it
  // asks the site which release is current. Away five minutes or more and
  // nothing typed or running: it reloads. Otherwise a line above the tabs
  // offers it.
  var REL = { at: 0, busy: false, next: '', hid: 0 };
  document.addEventListener('visibilitychange', function () { if (document.hidden) REL.hid = Date.now(); else releaseCheck(); });
  window.addEventListener('focus', releaseCheck);
  window.addEventListener('pageshow', releaseCheck);
  function relNewer(a, b) {
    var pa = String(a).split('-'), pb = String(b).split('-');
    if (pa[0] !== pb[0]) return pa[0] > pb[0];
    var sa = pa[1] || '', sb2 = pb[1] || '';
    return sa.length !== sb2.length ? sa.length > sb2.length : sa > sb2;
  }
  // Words typed into any box on screen and not yet saved, or a fitness
  // test being paced: a reload would lose them.
  function relBusy() {
    if (typing() || LOADING || (window.HubClass && HubClass.typed()) || (window.Pacer && Pacer.state && Pacer.state.on)) return true;
    var els = document.querySelectorAll('textarea, input[type="text"], input[type="search"], input[type="number"], input[type="url"], input[type="email"], input[type="tel"], input[type="date"], input[type="time"], input:not([type])');
    for (var i = 0; i < els.length; i++) { var e = els[i]; if (e.offsetParent !== null && e.value !== e.defaultValue) return true; }
    return false;
  }
  function releaseCheck() {
    if (REL.busy || document.hidden || !navigator.onLine) return;
    if (REL.next) { releaseOffer(); return; }
    if (Date.now() - REL.at < 5 * 60000) return;
    REL.busy = true; REL.at = Date.now();
    fetch('index.html?hubrc=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      REL.busy = false;
      var m = /app\.js\?v=(\d{4}\.\d{2}\.\d{2}-[a-z]+)/.exec(h || '');
      if (!m || !relNewer(m[1], VERSION)) return;   // same release, or a copy older than this one
      REL.next = m[1]; releaseOffer();
    }).catch(function () { REL.busy = false; });
  }
  function releaseOffer() {
    var tried = ''; try { tried = sessionStorage.getItem('hub-rel-tried') || ''; } catch (e) {}
    var away = REL.hid && Date.now() - REL.hid >= 5 * 60000;
    if (away && !relBusy() && tried !== REL.next) { try { sessionStorage.setItem('hub-rel-tried', REL.next); } catch (e) {} location.reload(); return; }
    if ($('relBar')) return;
    var bar = document.createElement('div'); bar.id = 'relBar'; bar.className = 'relbar';
    bar.innerHTML = '<span>' + esc(t('relReady')) + '</span><button class="btn primary small" id="relGo">' + esc(t('relUpdate')) + '</button>';
    document.body.appendChild(bar);
    $('relGo').onclick = function () { try { sessionStorage.setItem('hub-rel-tried', REL.next); } catch (e) {} location.reload(); };
  }

  // ── Boot ─────────────────────────────────────────────────────────
  (function boot() {
    try { S.lang = localStorage.getItem('hub-lang') || 'en'; } catch (e) {}
    langForWorker(S.lang);
    try { var th = localStorage.getItem('hub-theme'); if (th) setTheme(th); } catch (e) {}
    // Back from Stripe Checkout: say so once, then clean the address bar.
    try {
      var sp = new URLSearchParams(location.search), pv = sp.get('pay');
      if (pv) {
        history.replaceState(null, '', location.pathname + location.hash);
        var pt = document.createElement('div'); pt.className = 'paytoast'; pt.textContent = t(pv === 'ok' ? 'payOkMsg' : 'payCancelMsg');
        document.body.appendChild(pt); setTimeout(function () { pt.classList.add('gone'); }, 8000);
        // The payment is recorded a moment after Stripe sends the person back:
        // look again twice so the sign-up shows without a refresh (17 Dec d).
        if (pv === 'ok') [5000, 14000].forEach(function (ms) { setTimeout(function () { if (S.me && (!location.hash || location.hash === '#day') && !typing()) loadSessions_().then(function () { renderDay(); }).catch(function () {}); }, ms); });
      }
    } catch (e) {}
    ['themeBtn0', 'themeBtn1', 'themeBtn2'].forEach(function (id) { $(id).onclick = toggleTheme; });
    ['langBtn0', 'langBtn1', 'langBtn2'].forEach(function (id) { $(id).onclick = function () { setLang(S.lang === 'es' ? 'en' : 'es'); }; });
    $('markSignin').src = C.marks.csa; $('markDay').src = C.marks.csa;
    ['markGame', 'markNotes', 'markYear', 'markProgram', 'markHelp', 'markCoach', 'markCoachGame', 'markMyNotes', 'markReview', 'markCenter', 'markOps', 'markPeople', 'markSetup', 'markEod', 'markRef', 'markState', 'markMap', 'markEval', 'markUpgrade', 'markAssign', 'markFamily', 'markEmerg', 'markSched'].forEach(function (id) { $(id).src = C.marks.program; });
    ['ja0', 'ja1', 'ja2', 'ja3', 'ja4', 'ja5', 'ja6', 'ja7', 'ja8', 'ja9', 'ja10', 'ja11', 'ja12', 'ja13', 'ja14', 'ja15', 'ja16', 'ja17', 'ja18', 'ja19', 'ja20', 'ja21', 'ja22', 'ja23', 'ja24'].forEach(function (id) { $(id).src = C.marks.ja; });
    $('peopleQ').oninput = function () { var q = $('peopleQ').value.trim(); clearTimeout(PP.timer); PP.timer = setTimeout(function () { searchPeople(q); }, 300); };
    $('peopleQ').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(PP.timer); searchPeople($('peopleQ').value.trim()); } };
    $('staffBtn').onclick = function () { renderStaff(); };
    $('linkBtn').onclick = function () { LINK.rows = null; LINK.pick = null; renderLinks(); };
    $('regBtn').onclick = function () { REG.rows = null; REG.lapsed = false; renderUnregistered(); };
    // The home badge said 99+ and could not say where. The chip says it:
    // the Names to link count sits on the button itself, fresh each open.
    var lbn = $('linkBtnN');
    if (lbn) {
      lbn.innerHTML = pillBadge('names');
      PILLS.at = 0;
      loadPills().then(function () { if (lbn) lbn.innerHTML = pillBadge('names'); });
    }
    $('emergGo').onclick = searchEmerg;
    $('emergQ').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); searchEmerg(); } };
    $('peopleGo').onclick = function () { clearTimeout(PP.timer); searchPeople($('peopleQ').value.trim()); };
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-tab="staff"]'); if (a && a.getAttribute('href') === '#ops') OPS.openStaff = true; });
    $('signOut').onclick = async function (e) { e.preventDefault(); await leave(); };
    applyWords();
    document.querySelectorAll('.ver').forEach(function (el) { el.textContent = 'v' + VERSION; });
    if (storedToken()) start(); else sb.auth.getSession().then(function (r) { if (r.data && r.data.session) start(); else show('s-signin'); });
  })();
})();

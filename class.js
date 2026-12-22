// class.js · Colorado Referees Hub · the class: Instructor side and teacher view
// v2026.12.22-c · 2026-12-22 · says when to press PASSED in the Learning Center
// (b: first release)
// Drawn on Your day by app.js for the people who run a class. The database
// (275) decides who that is and what they may change; this only draws it.
(function () {
  // Day, lesson in English, lesson in Spanish, who is in the room (L = the Lead Instructor, G = a guest).
  var PLAN = [
    ['Welcome: who are referees?', 'Bienvenida: ¿quiénes son los árbitros?', ''],
    ['Setting up the Learning Center', 'Crear la cuenta del Learning Center', 'L'],
    ['Guest visit 1: meet a working referee', 'Visita 1: conoce a un árbitro en activo', 'LG'],
    ['Introduction to the 17 Laws', 'Introducción a las 17 Reglas', ''],
    ['Independent contractor status and code of conduct', 'Contratista independiente y código de conducta', ''],
    ['Law 1: the field of play', 'Regla 1: el terreno de juego', ''],
    ['Laws 2 and 3: the ball and the players', 'Reglas 2 y 3: el balón y los jugadores', ''],
    ['Break day: peer teaching, Laws 1 to 3', 'Día de pausa: enseñanza entre compañeros, Reglas 1 a 3', ''],
    ['Law 4: the players\' equipment', 'Regla 4: el equipamiento de los jugadores', ''],
    ['Laws 5 and 6: the referee and other match officials', 'Reglas 5 y 6: el árbitro y los otros oficiales', ''],
    ['Laws 7 and 8: duration, start and restart of play', 'Reglas 7 y 8: duración, inicio y reanudación', ''],
    ['Laws 9 and 10: ball in play and the outcome', 'Reglas 9 y 10: balón en juego y resultado', ''],
    ['Break day: Jeopardy, Laws 7 to 10', 'Día de pausa: Jeopardy, Reglas 7 a 10', ''],
    ['Law 11: offside', 'Regla 11: el fuera de juego', ''],
    ['Law 11: assistant referee mechanics and flag technique', 'Regla 11: mecánica del asistente y uso del banderín', ''],
    ['Law 12, part 1: fouls and handball', 'Regla 12, parte 1: faltas y manos', ''],
    ['Law 12, part 2: yellow and red cards', 'Regla 12, parte 2: tarjetas amarillas y rojas', ''],
    ['Break day: What would you do? Law 12 presentations', 'Día de pausa: ¿Qué harías? Presentaciones de la Regla 12', ''],
    ['Laws 13, 14 and 15: free kicks, penalty kicks, throw-ins', 'Reglas 13, 14 y 15: tiros libres, penales, saques de banda', ''],
    ['Laws 16 and 17, and the Learning Center target', 'Reglas 16 y 17, y la meta del Learning Center', 'L'],
    ['Laws 1 to 17 review', 'Repaso de las Reglas 1 a 17', ''],
    ['Pre-game: from parking lot to kickoff', 'Antes del partido: del estacionamiento al saque inicial', ''],
    ['Guest visit 2: game day experience', 'Visita 2: la experiencia del día de partido', 'G'],
    ['Talking to coaches, players and spectators', 'Hablar con entrenadores, jugadores y espectadores', ''],
    ['Referee abuse prevention: Respect The Call', 'Prevención del abuso a árbitros: Respect The Call', ''],
    ['Assistant referee positioning and flag signals', 'Posición del asistente y señales con el banderín', ''],
    ['Field session: assistant referee drills', 'Sesión en el campo: ejercicios de asistente', 'L'],
    ['Break day: game reporting and Assignr', 'Día de pausa: informes de partido y Assignr', ''],
    ['Ethics, leadership and the referee off the field', 'Ética, liderazgo y el árbitro fuera del campo', ''],
    ['Scenario review: Laws, communication, reporting', 'Repaso de situaciones: Reglas, comunicación, informes', ''],
    ['Center referee mechanics and positioning', 'Mecánica y posición del árbitro central', ''],
    ['Field session: center referee positioning', 'Sesión en el campo: posición del árbitro central', 'L'],
    ['Break day: field debrief', 'Día de pausa: análisis de la sesión en el campo', ''],
    ['Restarts: 8 restarts plus advantage', 'Reanudaciones: 8 reanudaciones más la ventaja', ''],
    ['Full game simulation', 'Simulación de un partido completo', ''],
    ['First Game Weekend: what to expect', 'Primer fin de semana de partidos: qué esperar', ''],
    ['Assignr accounts confirmed', 'Confirmar las cuentas de Assignr', 'L'],
    ['Guest visit 3: final questions and pre-game mindset', 'Visita 3: últimas preguntas y mentalidad previa', 'G'],
    ['Full pre-game practice on the field', 'Práctica completa previa al partido en el campo', 'L'],
    ['De-escalation and emergency procedures', 'Calmar conflictos y procedimientos de emergencia', ''],
    ['Final Laws review', 'Repaso final de las Reglas', ''],
    ['Game report review and mock report', 'Repaso del informe de partido e informe de práctica', ''],
    ['Break day: Why I referee presentations', 'Día de pausa: presentaciones Por qué arbitro', ''],
    ['Open lab: finish the Learning Center', 'Laboratorio abierto: terminar el Learning Center', ''],
    ['Badge and certificate day', 'Día de insignias y certificados', 'L']
  ];
  var W = {
    en: {
      day: 'Day {d} of {n}', today: 'Today', next: 'Next class', starts: 'Class starts {d}', noToday: 'No class today', done: 'All the lessons are done.', over: 'The class dates are over. {n} of the 45 lessons did not fit.', spareDay: 'Spare day',
      need: 'You are needed next', needYou: 'You are needed today', guest: 'A guest visits', room: 'Lead Instructor in the room', roomG: 'Guest in the room', roomLG: 'Lead Instructor and a guest in the room',
      should: 'Modules done by the end of today: {m} of {t}', pace: 'On pace', behind: 'Behind', none: 'No report yet', cert: 'Certified', gBehind: 'Needs a nudge', gPace: 'On pace', gCert: 'Certified', of: '{a} of {b}', said: 'reported {d}',
      demo: 'Practice class. These students are made up. They leave when the first real student is added.', empty: 'No students yet.', emptyT: 'No students yet. The Lead Instructor adds the class list.',
      check: 'Friday check', checkHint: 'Open the Learning Center beside this page. Tap any student whose number is wrong and fix it. Then press the button.', pass: 'Modules and field session done? Press PASSED for that student in the Learning Center. The Assignr account follows about 3 days later.', checkBtn: 'Everyone matches the Learning Center', checked: 'Last checked against the Learning Center: {d}', never: 'Not yet checked against the Learning Center.',
      set: 'Modules finished in the Learning Center', certBox: 'Certified: the license shows in the Learning Center', save: 'Save', left: 'Left the class', leftSure: 'Tap again: {n} leaves the class', close: 'Close',
      add: 'Add students', addHint: 'One name on each line, first name then last name. Paste the whole list if you have it.', addBtn: 'Add to the class', added: '{n} added.', had: '{n} already on the list.', bad: 'Needs a first and a last name: {x}',
      plan: 'The 45 days', off: 'No class', offSure: 'Tap again: no class {d}', back: 'Put this day back', offs: 'Days with no class', short: '{n} of the 45 lessons do not fit before {d}. The plan says to skip a break day first.', spare: '{n} spare', planHint: 'Snow day or a day off? Mark it here and the lessons after it move.',
      board: 'Open the students\' page', boardHint: 'The page the students use to report their own number', csv: 'Download the grading list', cols: 'First name,Last name,Modules done,Of,Certified,Last report', yes: 'yes', no: 'no', wait: 'Loading the class...', fail: 'The class could not be loaded.', again: 'Try again', noClass: 'No class is set up for you yet. Referee Operations can add you to it.', saved: 'Saved.', bad2: 'That did not save. Check your signal and try again.', view: 'You are viewing as someone else. Nothing here can be changed.'
    },
    es: {
      day: 'Día {d} de {n}', today: 'Hoy', next: 'Próxima clase', starts: 'La clase comienza el {d}', noToday: 'Hoy no hay clase', done: 'Todas las lecciones están hechas.', over: 'Las fechas de la clase terminaron. {n} de las 45 lecciones no cupieron.', spareDay: 'Día de sobra',
      need: 'Te necesitan el', needYou: 'Te necesitan hoy', guest: 'Viene un invitado', room: 'Instructor principal en el salón', roomG: 'Invitado en el salón', roomLG: 'Instructor principal e invitado en el salón',
      should: 'Módulos terminados al final de hoy: {m} de {t}', pace: 'Al día', behind: 'Atrasados', none: 'Sin reporte', cert: 'Certificados', gBehind: 'Necesitan un empujón', gPace: 'Al día', gCert: 'Certificados', of: '{a} de {b}', said: 'lo reportó el {d}',
      demo: 'Clase de práctica. Estos estudiantes son inventados. Salen cuando se agrega el primer estudiante real.', empty: 'Todavía no hay estudiantes.', emptyT: 'Todavía no hay estudiantes. El instructor principal agrega la lista.',
      check: 'Revisión del viernes', checkHint: 'Abre el Learning Center junto a esta página. Toca a cada estudiante con un número equivocado y corrígelo. Luego presiona el botón.', pass: '¿Terminó los módulos y la sesión en el campo? Presiona PASSED para ese estudiante en el Learning Center. La cuenta de Assignr llega unos 3 días después.', checkBtn: 'Todos coinciden con el Learning Center', checked: 'Última revisión con el Learning Center: {d}', never: 'Todavía no se ha revisado con el Learning Center.',
      set: 'Módulos terminados en el Learning Center', certBox: 'Certificado: la licencia aparece en el Learning Center', save: 'Guardar', left: 'Dejó la clase', leftSure: 'Toca otra vez: {n} deja la clase', close: 'Cerrar',
      add: 'Agregar estudiantes', addHint: 'Un nombre en cada línea, primero el nombre y luego el apellido. Pega la lista completa si la tienes.', addBtn: 'Agregar a la clase', added: '{n} agregados.', had: '{n} ya estaban en la lista.', bad: 'Falta el nombre o el apellido: {x}',
      plan: 'Los 45 días', off: 'No hay clase', offSure: 'Toca otra vez: sin clase el {d}', back: 'Devolver este día', offs: 'Días sin clase', short: '{n} de las 45 lecciones no caben antes del {d}. El plan dice que primero se quita un día de pausa.', spare: '{n} de sobra', planHint: '¿Nieve o día libre? Márcalo aquí y las lecciones siguientes se mueven.',
      board: 'Abrir la página de los estudiantes', boardHint: 'La página donde los estudiantes reportan su propio número', csv: 'Descargar la lista para calificar', cols: 'Nombre,Apellido,Módulos terminados,De,Certificado,Último reporte', yes: 'sí', no: 'no', wait: 'Cargando la clase...', fail: 'No se pudo cargar la clase.', again: 'Intentar de nuevo', noClass: 'Todavía no tienes una clase asignada. Operaciones de Árbitros puede agregarte.', saved: 'Guardado.', bad2: 'No se guardó. Revisa tu señal e intenta de nuevo.', view: 'Estás viendo como otra persona. Aquí no se puede cambiar nada.'
    }
  };
  // The plan's own checkpoints: modules of 12 done by the end of a day.
  var STEPS = [[0, 0], [5, 1], [10, 3], [15, 6], [18, 9], [20, 12]];
  function pace(day, target, certDay) {
    var d = (Number(day) || 0) * 20 / (Number(certDay) || 20), m = 12;
    for (var i = 1; i < STEPS.length; i++) if (d < STEPS[i][0]) { var a = STEPS[i - 1], b = STEPS[i]; m = a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]); break; }
    return Math.floor(m * (Number(target) || 12) / 12 + 1e-9);
  }
  // Which day of the class it is, from the list of class dates.
  function where(c) {
    var days = c.days || [], over = 0, i;
    for (i = 0; i < days.length; i++) if (days[i] < c.today) over++;
    var on = days[over] === c.today;
    return { over: over, on: on, day: on ? over + 1 : over, nextDay: over + 1, nextDate: days[over] || null };
  }
  // Behind is judged on the days that are finished, never on today's work.
  function sort(c) {
    var w = where(c), need = pace(w.over, c.target, c.cert_day), out = { behind: [], pace: [], cert: [], none: 0 };
    (c.students || []).forEach(function (s) {
      if (s.certified) out.cert.push(s);
      else { if (!s.reported_on && !s.done) out.none++; (s.done < need ? out.behind : out.pace).push(s); }
    });
    out.behind.sort(function (a, b) { return a.done - b.done; });
    out.pace.sort(function (a, b) { return b.done - a.done; });
    return out;
  }
  var ST = { open: null, sure: '', note: '', add: false, plan: false, text: '' };
  function render(el, x) {
    var L = x.lang === 'es' ? 'es' : 'en', esc = x.esc;
    var t = function (k, o) { var s = W[L][k] || W.en[k]; Object.keys(o || {}).forEach(function (q) { s = s.split('{' + q + '}').join(o[q]); }); return s; };
    var date = function (iso) { return new Date(iso + 'T12:00:00').toLocaleDateString(L === 'es' ? 'es-US' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
    var again = function () { render(el, x); };
    if (!x.list) {
      el.innerHTML = '<section class="card cls"><p>' + esc(t(x.failed ? 'fail' : 'wait')) + '</p>' + (x.failed ? '<button type="button" class="btn outline" id="clsAgain">' + esc(t('again')) + '</button>' : '') + '</section>';
      if (x.failed) el.querySelector('#clsAgain').onclick = x.reload;
      return;
    }
    if (!x.list.length) { el.innerHTML = '<section class="card cls"><p>' + esc(t('noClass')) + '</p></section>'; return; }
    el.innerHTML = x.list.map(function (c, ci) { return one(c, ci); }).join('');
    function one(c, ci) {
      var w = where(c), g = sort(c), lead = c.role !== 'teacher' && !x.preview, days = c.days || [], n = Math.min(45, days.length);
      var title = function (d) { var p = PLAN[d - 1]; return p ? p[L === 'es' ? 1 : 0] : ''; };
      var room = function (d) { var r = (PLAN[d - 1] || [])[2]; return r === 'LG' ? t('roomLG') : r === 'L' ? t('room') : r === 'G' ? t('roomG') : ''; };
      var h = '<h2 class="cls-name">' + esc(c.name) + '</h2>';
      if (x.preview) h += '<p class="hint cls-pad">' + esc(t('view')) + '</p>';
      if (c.demo) h += '<p class="hint cls-pad">' + esc(t('demo')) + '</p>';
      // Today
      h += '<section class="card cls">';
      if (w.on) h += '<p class="cls-k">' + esc(t('today') + ', ' + t('day', { d: w.day, n: 45 })) + '</p><p class="cls-big">' + esc(title(w.day)) + '</p>' + (room(w.day) ? '<p class="cls-room">' + esc(c.role === 'instructor' && /L/.test(PLAN[w.day - 1][2]) ? t('needYou') : room(w.day)) + '</p>' : '') + (w.day < 21 && pace(w.day, c.target, c.cert_day) ? '<p class="hint">' + esc(t('should', { m: pace(w.day, c.target, c.cert_day), t: c.target })) + '</p>' : '');
      else if (w.nextDate) h += '<p class="cls-k">' + esc(w.over ? t('noToday') + '. ' + t('next') + ': ' + date(w.nextDate) : t('starts', { d: date(w.nextDate) })) + '</p><p class="cls-big">' + esc(t('day', { d: w.nextDay, n: 45 }) + ': ' + title(w.nextDay)) + '</p>' + (room(w.nextDay) ? '<p class="cls-room">' + esc(room(w.nextDay)) + '</p>' : '');
      else h += '<p class="cls-big">' + esc(days.length < 45 ? t('over', { n: 45 - days.length }) : t('done')) + '</p>';
      if (c.role === 'instructor' && w.on && (w.day === 27 || w.day === 32)) h += '<p class="cls-need">' + esc(t('pass')) + '</p>';   // the two field sessions
      if (c.role === 'instructor') { for (var d = w.on ? w.day + 1 : w.nextDay; d <= n; d++) if (/L/.test(PLAN[d - 1][2])) { h += '<p class="cls-need"><b>' + esc(t('need') + (L === 'es' ? ' ' : ': ') + date(days[d - 1])) + '</b><br>' + esc(title(d)) + '</p>'; break; } }
      h += '</section>';
      // The students
      var all = c.students || [];
      if (all.length) h += '<div class="cls-stats">' + [['behind', g.behind.length], ['pace', g.pace.length], ['cert', g.cert.length], ['none', g.none]].map(function (k) { return '<div class="' + (k[0] === 'behind' && k[1] ? 'warn' : '') + '"><b>' + k[1] + '</b>' + esc(t(k[0])) + '</div>'; }).join('') + '</div>';
      var row = function (s, bad) {
        var key = ci + ':' + s.id, open = ST.open === key && lead, meta = !s.reported_on && !s.done && !s.certified ? t('none') : s.reported_on ? t('said', { d: date(s.reported_on) }) : '';
        var inner = '<span class="n">' + esc(s.first + ' ' + s.last) + (meta ? '<small>' + esc(meta) + '</small>' : '') + '</span><b class="' + (s.certified ? 'ok' : bad ? 'bad' : '') + '">' + esc(s.certified ? t('gCert') : t('of', { a: s.done, b: c.target })) + '</b>';
        if (L === 'es' && s.certified) inner = inner.replace(esc(t('gCert')), 'Certificado');
        var out = lead ? '<button type="button" class="cls-row" data-st="' + key + '" aria-expanded="' + open + '">' + inner + '</button>' : '<div class="cls-row">' + inner + '</div>';
        if (open) {
          out += '<div class="cls-edit" data-ed="' + s.id + '" data-was="' + s.done + '" data-first="' + esc(s.first) + '"><p class="hint">' + esc(t('set')) + '</p><div class="cls-nums">';
          for (var i = 0; i <= c.target; i++) out += '<button type="button" data-num="' + i + '" aria-pressed="' + (i === s.done) + '">' + i + '</button>';
          out += '</div><label class="cls-cert"><input type="checkbox" data-cert' + (s.certified ? ' checked' : '') + '> <span>' + esc(t('certBox')) + '</span></label><div class="cls-btns"><button type="button" class="btn primary" data-save>' + esc(t('save')) + '</button><button type="button" class="btn outline" data-left>' + esc(t('left')) + '</button></div></div>';
        }
        return out;
      };
      h += '<section class="card cls">' + (ST.note ? '<p class="cls-note" role="status">' + esc(ST.note) + '</p>' : '');
      if (!all.length) h += '<p>' + esc(t(lead ? 'empty' : 'emptyT')) + '</p>';
      if (g.behind.length) h += '<h3>' + esc(t('gBehind')) + '</h3>' + g.behind.map(function (s) { return row(s, true); }).join('');
      if (g.pace.length) h += '<h3>' + esc(t('gPace')) + '</h3>' + g.pace.map(function (s) { return row(s); }).join('');
      if (g.cert.length) h += '<h3>' + esc(t('gCert')) + '</h3>' + g.cert.map(function (s) { return row(s); }).join('');
      if (!lead) h += '<p class="hint" style="margin-top:12px">' + esc(c.checked_on ? t('checked', { d: date(c.checked_on) }) : t('never')) + '</p>';
      if (all.length) h += '<button type="button" class="btn outline cls-wide" data-csv="' + ci + '">' + esc(t('csv')) + '</button>';
      h += '</section>';
      if (lead) {
        if (all.length) h += '<section class="card cls"><h3>' + esc(t('check')) + '</h3><p class="hint">' + esc(t('checkHint')) + '</p><p class="hint"><b>' + esc(t('pass')) + '</b></p><button type="button" class="btn primary cls-wide" data-check="' + ci + '">' + esc(t('checkBtn')) + '</button><p class="hint">' + esc(c.checked_on ? t('checked', { d: date(c.checked_on) }) : t('never')) + '</p></section>';
        h += '<details class="card cls" data-addbox="' + ci + '"' + (ST.add || !all.length ? ' open' : '') + '><summary>' + esc(t('add')) + '</summary><label class="hint" for="clsNames' + ci + '">' + esc(t('addHint')) + '</label><textarea id="clsNames' + ci + '" rows="6" autocomplete="off" spellcheck="false">' + esc(ST.text) + '</textarea><button type="button" class="btn primary cls-wide" data-add="' + ci + '">' + esc(t('addBtn')) + '</button></details>';
      }
      // The plan
      var weekdays = 0; for (var q = new Date(c.starts_on + 'T12:00:00'), z = new Date(c.ends_on + 'T12:00:00'); q <= z; q.setDate(q.getDate() + 1)) if (q.getDay() % 6) weekdays++;
      var inside = (c.off || []).filter(function (o) { return o >= c.starts_on && o <= c.ends_on; }).length, extra = weekdays - inside - 45;
      h += '<details class="card cls" data-planbox="' + ci + '"' + (ST.plan ? ' open' : '') + '><summary>' + esc(t('plan')) + (extra > 0 ? ' <small>' + esc(t('spare', { n: extra })) + '</small>' : '') + '</summary>';
      if (extra < 0) h += '<p class="cls-short">' + esc(t('short', { n: -extra, d: date(c.ends_on) })) + '</p>';
      if (lead) h += '<p class="hint">' + esc(t('planHint')) + '</p>';
      h += '<ol class="cls-plan">' + days.map(function (iso, i) {
        var past = iso < c.today;
        return '<li class="' + (past ? 'past' : iso === c.today ? 'now' : '') + '"><span class="d">' + (i + 1) + '</span><span class="w"><small>' + esc(date(iso)) + '</small>' + esc(title(i + 1)) + (room(i + 1) ? '<em>' + esc(room(i + 1)) + '</em>' : '') + '</span>' + (lead ? '<button type="button" class="linkbtn" data-off="' + ci + '|' + iso + '" aria-label="' + esc(t('off') + ' ' + date(iso)) + '">' + esc(ST.sure === 'off' + iso ? t('offSure', { d: date(iso) }) : t('off')) + '</button>' : '') + '</li>';
      }).join('');
      // The weekdays left over after Day 45 can turn into a day off too.
      for (var y = new Date((days[days.length - 1] || c.ends_on) + 'T12:00:00'); extra > 0; ) {
        y.setDate(y.getDate() + 1); if (y > z) break;
        var yi = y.getFullYear() + '-' + ('0' + (y.getMonth() + 1)).slice(-2) + '-' + ('0' + y.getDate()).slice(-2);
        if (!(y.getDay() % 6) || (c.off || []).indexOf(yi) >= 0) continue;
        h += '<li><span class="d"></span><span class="w"><small>' + esc(date(yi)) + '</small>' + esc(t('spareDay')) + '</span>' + (lead ? '<button type="button" class="linkbtn" data-off="' + ci + '|' + yi + '" aria-label="' + esc(t('off') + ' ' + date(yi)) + '">' + esc(ST.sure === 'off' + yi ? t('offSure', { d: date(yi) }) : t('off')) + '</button>' : '') + '</li>';
      }
      h += '</ol>';
      if ((c.off || []).length) h += '<h3>' + esc(t('offs')) + '</h3>' + c.off.map(function (o) { return '<div class="cls-row"><span class="n">' + esc(date(o)) + '</span>' + (lead ? '<button type="button" class="linkbtn" data-back="' + ci + '|' + o + '" aria-label="' + esc(t('back') + ' ' + date(o)) + '">' + esc(t('back')) + '</button>' : '') + '</div>'; }).join('');
      h += '</details>';
      if (c.role !== 'teacher') h += '<a class="rowbtn cls-link" href="classroom.html?c=' + encodeURIComponent(c.slug) + '"><span><span class="t">' + esc(t('board')) + '</span><br><span class="s">' + esc(t('boardHint')) + '</span></span></a>';
      return h;
    }
    var at = function (v) { return x.list[Number(String(v).split('|')[0])]; }, each = function (sel, fn) { el.querySelectorAll(sel).forEach(fn); };
    // One save at a time. Every button rests until the answer is in.
    var save = async function (name, args, after) {
      each('button', function (b) { b.disabled = true; });
      var r; try { r = await x.within(x.sb.rpc(name, args), 15000); } catch (e) { r = { error: e }; }
      if (!r || r.error) { ST.note = t('bad2'); ST.sure = ''; again(); return; }
      ST.sure = ''; ST.note = after ? after(r.data) : t('saved');
      await x.reload();
    };
    each('[data-st]', function (b) { b.onclick = function () { var k = b.getAttribute('data-st'); ST.open = ST.open === k ? null : k; ST.sure = ''; ST.note = ''; again(); var f = el.querySelector('[data-st="' + k + '"]'); if (f) f.focus(); }; });
    each('[data-ed]', function (box) {
      var id = Number(box.getAttribute('data-ed'));
      box.querySelectorAll('[data-num]').forEach(function (b) { b.onclick = function () { box.querySelectorAll('[data-num]').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); }); }; });
      box.querySelector('[data-save]').onclick = function () {
        // Only what was changed is sent, so a report the student makes meanwhile stands.
        var on = Number(box.querySelector('[data-num][aria-pressed="true"]').getAttribute('data-num')), ce = box.querySelector('[data-cert]');
        var v = { p_student: id, p_done: on === Number(box.getAttribute('data-was')) ? null : on, p_certified: ce.checked === ce.defaultChecked ? null : ce.checked };
        ST.open = null; ST.sure = ''; if (v.p_done === null && v.p_certified === null) { again(); return; } save('classroom_set', v);
      };
      box.querySelector('[data-left]').onclick = function () { if (ST.sure !== 'left' + id) { ST.sure = 'left' + id; this.textContent = t('leftSure', { n: box.getAttribute('data-first') }); return; } ST.open = null; save('class_leave', { p_student: id }); };
    });
    each('[data-check]', function (b) { b.onclick = function () { save('class_checked', { p_class: at(b.getAttribute('data-check')).slug }); }; });
    each('[data-addbox]', function (b) { b.ontoggle = function () { ST.add = b.open; }; });
    each('[data-planbox]', function (b) { b.ontoggle = function () { ST.plan = b.open; }; });
    each('[data-add]', function (b) {
      var ci = b.getAttribute('data-add'), ta = el.querySelector('#clsNames' + ci);
      ta.oninput = function () { ST.text = ta.value; };
      b.onclick = function () {
        var names = ta.value.split(/\r?\n/).map(function (s) { return s.replace(/\t/g, ' ').trim(); }).filter(Boolean);
        if (!names.length) { ta.focus(); return; }
        save('class_add', { p_class: at(ci).slug, p_names: names }, function (d) {
          ST.text = (d.bad || []).join('\n'); ST.add = !!ST.text;
          return t('added', { n: d.added }) + (d.had ? ' ' + t('had', { n: d.had }) : '') + (ST.text ? ' ' + t('bad', { x: d.bad.join(', ') }) : '');
        });
      };
    });
    each('[data-off]', function (b) { b.onclick = function () { var v = b.getAttribute('data-off'), iso = v.split('|')[1]; if (ST.sure !== 'off' + iso) { ST.sure = 'off' + iso; again(); var f = el.querySelector('[data-off="' + v + '"]'); if (f) f.focus(); return; } save('class_day', { p_class: at(v).slug, p_date: iso, p_off: true }); }; });
    each('[data-back]', function (b) { b.onclick = function () { var v = b.getAttribute('data-back'); save('class_day', { p_class: at(v).slug, p_date: v.split('|')[1], p_off: false }); }; });
    each('[data-csv]', function (b) {
      b.onclick = function () {
        var c = at(b.getAttribute('data-csv')), q = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
        var lines = [t('cols')].concat((c.students || []).map(function (s) { return [s.first, s.last, s.done, c.target, t(s.certified ? 'yes' : 'no'), s.reported_on].map(q).join(','); }));
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv' })); a.download = c.slug + '-grading.csv'; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      };
    });
  }
  window.HubClass = { render: render, pace: pace, sort: sort, where: where, plan: PLAN, reset: function () { ST = { open: null, sure: '', note: '', add: false, plan: false, text: '' }; }, 
    // Something typed or changed and not saved yet: the page must not reload over it.
    typed: function () {
      var h = document.getElementById('classHome'), e = h && h.querySelector('[data-ed]'); if (!h) return false;
      if (ST.text) return true; if (!e) return false;
      var c = e.querySelector('[data-cert]');
      return e.querySelector('[aria-pressed="true"]').getAttribute('data-num') !== e.getAttribute('data-was') || c.checked !== c.defaultChecked;
    },
    busy: function () { return !!(ST.open || ST.sure || ST.text); } };
})();

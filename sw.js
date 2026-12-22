// sw.js · Colorado Referees Hub service worker · 2026-12-21
// (21 Dec: keeps every file the Hub needs from the very first visit; a
// page that does not answer in four seconds comes from the kept copy; the
// kept front page is always the newest one; old releases are dropped first.)
// (18 Dec: the release check, index.html?hubrc=, is left to the network.)
// (16 Dec: shows the "new feedback is waiting" notification and opens the
// Hub on Notes when it is tapped. The push carries no content: the words
// are here and say nothing about the note. English, unless the person
// set the Hub to Spanish on this phone.)
// Strategy, built around the Hub's existing ?v= cache busters:
//   - navigations: network first, cached shell as the offline fallback
//   - same-origin GET with ?v=: cache first (a new release is a new URL)
//   - other same-origin GET (fonts, images, json): stale while revalidate
//   - everything else (Supabase, Apps Script, cross-origin): untouched
// The cache name is strategy-versioned, not release-versioned; releases
// roll through the ?v= keys. activate cleans retired cache names and a
// size trim keeps old ?v= entries from piling up.

var CACHE = 'hub-static-v1';
var TRIM_AT = 140;

// The files the front page asks for, read from the page itself so the list
// is never out of step: scripts, styles, icons, the marks in config.js and
// the fonts in fonts.css.
// strict: a file that cannot be had is an error, and the caller must not
// put the page in place.
function pick(s, re) { var out = [], m; while ((m = re.exec(s))) out.push(m[1]); return out; }
function pageFiles(h) {
  return pick(h, /<(?:script|link|img)[^>]+(?:src|href)="([^"]+)"/g).filter(function (u, i, list) {
    return !/^(https?:|\/\/|data:|#|mailto:|sms:|tel:)/.test(u) && !/\.html/.test(u) && list.indexOf(u) === i;
  });
}
function have(c, list, strict) {
  return Promise.all(list.map(function (u) {
    return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(function (e) { if (strict) throw e; });
  }));
}
function firstFiles(c, h, strict) {
  var text = function (u) { return c.match(u).then(function (r) { return r ? r.text() : ''; }); };
  return have(c, pageFiles(h), strict).then(function () { return Promise.all([text('config.js'), text('fonts/fonts.css')]); }).then(function (x) {
    return have(c, pick(x[0], /['"](assets\/[^'"]+)['"]/g).concat(pick(x[1], /url\(['"]?([^'")]+)['"]?\)/g).map(function (u) { return 'fonts/' + u; })), false);
  });
}
// A new front page takes the kept one's place only once every file it asks
// for is here too. Until then the old page and its own files stay, so a
// phone that loses its signal in between still opens.
function adopt(res) {
  return res.text().then(function (h) {
    if (!/app\.js\?v=/.test(h)) return;
    return caches.open(CACHE).then(function (c) {
      return firstFiles(c, h, true).then(function () { return c.put('./index.html', new Response(h, { headers: { 'content-type': 'text/html; charset=utf-8' } })); });
    });
  }).catch(function () {});
}
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.match('./index.html').then(function (kept) {
        // A page is kept already: the new one replaces it only when it is whole.
        if (kept) return fetch('./index.html', { cache: 'no-store' }).then(function (r) { return r.ok ? adopt(r) : null; });
        return c.add('./index.html').then(function () { return c.match('./index.html'); }).then(function (r) { return r.text(); })
          .then(function (h) { return firstFiles(c, h, false); });
      }).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return caches.open(CACHE); }).then(function (c) {
      // Until 21 Dec every address of the front page was kept on its own
      // ("?pay=ok" and the like), each with the release of its day.
      var root = new URL('./', self.registration.scope).pathname;
      return c.keys().then(function (ks) {
        return Promise.all(ks.filter(function (k) { var u = new URL(k.url); return u.pathname === root || (u.pathname === root + 'index.html' && u.search); }).map(function (k) { return c.delete(k); }));
      });
    }).catch(function () {}).then(function () { return self.clients.claim(); })
  );
});

// The kept front page and the files it asks for are never dropped.
function trim(c) {
  Promise.all([c.keys(), c.match('./index.html').then(function (r) { return r ? r.text() : ''; })]).then(function (x) {
    var keys = x[0], over = keys.length - TRIM_AT;
    if (over <= 0) return;
    var base = self.registration.scope, core = {};
    ['index.html'].concat(pageFiles(x[1])).forEach(function (u) { core[new URL(u, base).href] = 1; });
    var free = keys.filter(function (k) { return !core[k.url] && !/\/(fonts|assets)\//.test(k.url); });
    // An older release of a file that is also here in a newer one goes first.
    var seen = {}, old = [], rest = [];
    for (var i = free.length - 1; i >= 0; i--) { var u = new URL(free[i].url); (seen[u.pathname] ? old : rest).unshift(free[i]); seen[u.pathname] = 1; }
    return Promise.all(old.concat(rest).slice(0, over).map(function (k) { return c.delete(k); }));
  }).catch(function () {});
}

function put(req, res) {
  if (!res || !res.ok || res.status !== 200) { return res; }
  var copy = res.clone();
  caches.open(CACHE).then(function (c) { c.put(req, copy); trim(c); });
  return res;
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') { return; }
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; }
  // The Hub asking which release is current: always the network, never kept.
  if (url.searchParams.has('hubrc')) { return; }

  if (req.mode === 'navigate') {
    var root = new URL('./', self.location.href).pathname, home = url.pathname === root || url.pathname === root + 'index.html';
    var kept = function () {
      return (home ? caches.match('./index.html') : caches.match(req, { ignoreSearch: true })).then(function (hit) { return hit || caches.match('./index.html'); });
    };
    var page = null, net = fetch(req).then(function (res) {
      if (home) { if (res && res.ok) page = res.clone(); return res; }
      return put(req, res);
    });
    // Three seconds later: by then the page's own downloads are here and are not asked for twice.
    e.waitUntil(net.then(function () { return page && new Promise(function (ok) { setTimeout(ok, 3000); }).then(function () { return adopt(page); }); }).catch(function () {}));
    e.respondWith(new Promise(function (done, fail) {
      var over = false, end = function (r) { if (!over) { over = true; done(r); } };
      net.then(end, function (err) { kept().then(function (hit) { if (hit) end(hit); else if (!over) { over = true; fail(err); } }); });
      // Bars but nothing moving: do not leave the person on a white page.
      setTimeout(function () { if (!over) kept().then(function (hit) { if (hit) end(hit); }); }, 4000);
    }));
    return;
  }

  if (url.searchParams.has('v')) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { return put(req, res); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) { return put(req, res); })
        .catch(function () { return hit; });
      return hit || net;
    })
  );
});

// ── New feedback is waiting ─────────────────────────────────────────
// The server sends an empty push. Nothing about the note, the coach or
// the game is in it or shown here.
// English unless the person set the Hub to Spanish on this phone. The
// Hub leaves that choice in a small store this worker can read.
function chosenLang() {
  return new Promise(function (done) {
    var settled = false, finish = function (l, db) { if (db) { try { db.close(); } catch (e) {} } if (!settled) { settled = true; done(l); } };
    // A store that never answers must not keep the notification from showing.
    setTimeout(function () { finish('en'); }, 1500);
    try {
      var rq = indexedDB.open('hub-prefs', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); };
      rq.onerror = function () { finish('en'); };
      rq.onblocked = function () { finish('en'); };
      rq.onsuccess = function () {
        var db = rq.result;
        try {
          var g = db.transaction('kv', 'readonly').objectStore('kv').get('lang');
          g.onsuccess = function () { finish(g.result === 'es' ? 'es' : 'en', db); };
          g.onerror = function () { finish('en', db); };
        } catch (e) { finish('en', db); }
      };
    } catch (e) { finish('en'); }
  });
}
self.addEventListener('push', function (e) {
  e.waitUntil(chosenLang().then(function (l) {
    return self.registration.showNotification('Colorado Referees Hub', {
      body: l === 'es' ? 'Tienes comentarios nuevos esperándote.' : 'New feedback is waiting for you.',
      icon: './icons/icon-192.png', tag: 'hub-feedback', renotify: false
    });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var target = new URL('./#notes', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      // Only the Hub's main page is taken to Notes; an open Evaluator or
      // fitness page is left alone, with whatever is unsaved on it.
      var path = new URL(c.url).pathname, home = new URL(self.registration.scope).pathname;
      if ((path === home || path === home + 'index.html') && 'focus' in c) {
        return c.focus().then(function (w) { return w && 'navigate' in w ? w.navigate(target) : null; }).catch(function () { return null; });
      }
    }
    return self.clients.openWindow(target);
  }));
});

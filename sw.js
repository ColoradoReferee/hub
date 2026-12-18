// sw.js · Colorado Referees Hub service worker · 2026-12-18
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

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(['./', './index.html']).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function trim(c) {
  c.keys().then(function (keys) {
    if (keys.length > TRIM_AT) {
      c.delete(keys[0]).then(function () { trim(c); });
    }
  });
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
    e.respondWith(
      fetch(req).then(function (res) { return put(req, res); })
        .catch(function () {
          return caches.match(req).then(function (hit) {
            return hit || caches.match('./index.html');
          });
        })
    );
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

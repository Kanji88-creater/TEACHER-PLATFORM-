/* Service worker: lets the app open offline once loaded. It never stores API answers (private data). Change CACHE to force an update. */
const CACHE = 'teacher-platform-v6';
const FILES = ["./", "account.html", "apple-touch-icon.png", "assessment-new.html", "assessments.html", "assignments.html", "assistant.html", "attendance.html", "auth.js", "billing.html", "curriculum.html", "curriculum.js", "dashboard.html", "data.js", "documents.html", "exercises.html", "extra.js", "favicon.png", "files.js", "guide.html", "icon-192.png", "icon-512.png", "index.html", "learner.html", "learners.html", "lesson-plan-new.html", "logo.svg", "manifest.webmanifest", "marks.html", "materials.html", "more.html", "net.js", "notices.html", "office.js", "pages.js", "paper.html", "plan-view.html", "plans.html", "privacy.html", "profile.js", "records.html", "register.html", "reminders.html", "reports.html", "requests.html", "reset.html", "reset.js", "review.html", "roles.js", "scan.html", "schemes.html", "school.html", "script.js", "settings.html", "staff.html", "styles.css", "tools.js", "verify.html", "verify.js", "workplan.html", "zambia.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.startsWith('/api/') || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('dashboard.html'))));
});

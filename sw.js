// ponytail: exists only so Android Chrome can show bike-health alerts
// (it refuses `new Notification()` from a page). No caching, no fetch handler.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(`${self.registration.scope}bike-health`));
});

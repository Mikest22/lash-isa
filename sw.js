self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : { title: 'LASH Isa', body: 'Nueva cita 🎀' };
  self.registration.showNotification(d.title, { body: d.body, icon: 'https://cdn-icons-png.flaticon.com/512/1940/1940953.png' });
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('/')); });

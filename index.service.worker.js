// Service worker de limpeza. Versões antigas da página web registravam um service worker (PWA)
// que servia o jogo do cache e escondia atualizações. Este substitui o antigo no mesmo endereço:
// apaga os caches, se remove e recarrega as abas abertas com a versão atual do servidor.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		for (const k of await caches.keys()) await caches.delete(k);
		await self.registration.unregister();
		for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
	})());
});

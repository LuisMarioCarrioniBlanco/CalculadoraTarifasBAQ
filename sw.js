const CACHE_NAME = 'tarifas-baq-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

// Evento de instalación: Abre la caché y almacena los archivos estáticos
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// Evento de intercepción: Sirve los archivos desde la caché si existen
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // Retorna la versión en caché o hace la petición a la red si no existe
            return response || fetch(event.request);
        })
    );
});
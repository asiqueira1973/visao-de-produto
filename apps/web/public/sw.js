/**
 * Service worker do aplicativo instalado.
 *
 * O que faz: quando uma navegação falha por falta de rede, mostra a página
 *            `/offline.html` no lugar do erro do navegador.
 * Recebe:    os pedidos de navegação do próprio site.
 * Devolve:   a resposta da rede ou, sem rede, a página de aviso.
 * Implementa: divergência 29.
 *
 * NÃO guarda tela, resposta de API nem dado nenhum, e isso é decisão: as telas
 * trazem `distinct_id`, que costuma ser e-mail (seção 17.2). Uma cópia no
 * aparelho sobreviveria ao "Sair" e mostraria número velho como se fosse atual.
 *
 * Ao mudar `offline.html`, suba a versão abaixo: é ela que renova a cópia.
 */

const CACHE = "visao-offline-v1";
const PAGINA_OFFLINE = "/offline.html";

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(new Request(PAGINA_OFFLINE, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (evento) => {
  // Só navegação por GET. Todo o resto segue direto para a rede, sem passar aqui.
  if (evento.request.mode !== "navigate" || evento.request.method !== "GET") return;
  evento.respondWith(
    fetch(evento.request).catch(async () => (await caches.match(PAGINA_OFFLINE)) ?? Response.error()),
  );
});

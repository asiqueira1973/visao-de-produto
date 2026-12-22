"use client";

/**
 * Registro do service worker.
 *
 * O que faz: liga o `/sw.js`, que mostra a página de aviso quando não há rede.
 * Recebe:    nada.
 * Devolve:   nada visível.
 * Implementa: divergência 29.
 *
 * Só em produção: em desenvolvimento ele ficaria preso ao `localhost` e
 * atrapalharia qualquer outro projeto aberto na mesma porta.
 */

import { useEffect } from "react";

export function RegistroDoServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Sem service worker o site funciona igual; só não há aviso offline.
    });
  }, []);

  return null;
}

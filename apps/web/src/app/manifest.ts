/**
 * Manifesto do aplicativo instalável (PWA).
 *
 * O que faz: diz ao celular que o site pode ser instalado na tela de início,
 *            com que nome, ícone e cor, e que ele abre sem a barra do navegador.
 * Recebe:    nada.
 * Devolve:   o conteúdo de `/manifest.webmanifest`.
 * Implementa: divergência 29 — o spec não prevê versão instalável.
 *
 * O navegador busca este arquivo SEM cookie de sessão. Por isso ele fica fora do
 * `matcher` do proxy: se caísse no redirecionamento para o login, a instalação
 * deixaria de ser oferecida, e nenhum erro explicaria por quê.
 */

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Visão de Produto",
    short_name: "Visão",
    description: "Painel de uso dos aplicativos.",
    lang: "pt-BR",
    start_url: "/projetos",
    scope: "/",
    display: "standalone",
    // Tokens `--bg` do modo escuro, que é o padrão do produto (seção 13.2).
    background_color: "#0b0c0e",
    theme_color: "#0b0c0e",
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png" },
      // O Android recorta o ícone na forma que quiser: este tem o fundo até a
      // borda e o desenho dentro da área segura.
      { src: "/icones/icone-recortavel-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

/**
 * Layout raiz do site.
 *
 * O que faz: carrega as duas fontes da seção 13 — Inter para a interface e
 *            JetBrains Mono para nome de evento, chave e JSON — e os tokens de
 *            cor da seção 13.2.
 * Implementa: seções 13 e 14 (interface em português do Brasil).
 */

import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { RegistroDoServiceWorker } from "@/features/pwa/RegistroDoServiceWorker";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fonte-interface",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fonte-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Visão de Produto",
  description: "Painel de uso dos aplicativos.",
  // O iPhone não lê o nome curto do manifesto em toda versão; estas linhas são o
  // que ele usa ao adicionar à tela de início (divergência 29).
  appleWebApp: { capable: true, title: "Visão", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Ocupa a tela até as bordas; quem respeita o recorte é o CSS da casca.
  viewportFit: "cover",
  // Token `--panel` de cada modo: a barra de status emenda na barra do topo.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#101115" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${jetbrains.variable}`}
        style={{ fontFamily: "var(--fonte-interface), system-ui, sans-serif", margin: 0 }}
      >
        {children}
        <RegistroDoServiceWorker />
      </body>
    </html>
  );
}

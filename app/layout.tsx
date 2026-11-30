import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Hanken_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";
import { BackendStatus } from "./backend-status";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Mecenas — você encomenda, o artista recebe",
  description: "Encomendas de ilustração que valorizam quem cria. Demo do Hack Brasil 2026.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" className={`${display.variable} ${text.variable} ${mono.variable}`}><body>{children}<footer><span>Mecenas · Hack Brasil 2026</span><BackendStatus /></footer></body></html>;
}

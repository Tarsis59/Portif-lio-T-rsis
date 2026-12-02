import { ClientWrapper } from "@/components/layout/ClientWrapper";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import localFont from "next/font/local";
import React from "react";
import { Toaster } from "sonner";
import "./globals.css";

const fontInter = localFont({
  src: [
    {
      path: "../fonts/inter-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/inter-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const fontOutfit = localFont({
  src: [
    {
      path: "../fonts/outfit-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/outfit-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/outfit-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/outfit-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/outfit-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portif-lio-t-rsis.vercel.app"),
  title: "Társis Barreto · Full-Stack & AI Engineer",
  description:
    "Engenheiro de software full stack e de IA: CRMs, agentes de WhatsApp, automações com n8n e sistemas em produção com testes, Row Level Security e CI/CD.",
  openGraph: {
    title: "Társis Barreto · Full-Stack & AI Engineer",
    description: "Do banco de dados ao agente de IA: sistemas que rodam em produção.",
    url: "https://portif-lio-t-rsis.vercel.app",
    siteName: "Társis Barreto",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const classes = cn(
    "min-h-screen font-sans antialiased bg-background text-foreground",
    fontInter.variable,
    fontOutfit.variable
  );

  return (
    <html lang="pt-BR" className="dark">
      <body className={classes}>
        {}
        <ClientWrapper>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </ClientWrapper>

        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}

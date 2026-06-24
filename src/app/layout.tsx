import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio Digital — Criação de Sites & Landing Pages de Alta Conversão",
  description:
    "Transformamos marcas em experiências digitais de alta performance. Design premium, animações cinematográficas e arquitetura moderna para sites que convertem.",
  keywords: [
    "criação de sites",
    "landing page",
    "design UX/UI",
    "desenvolvimento web",
    "sites de alta conversão",
    "web design premium",
    "frontend developer",
  ],
  openGraph: {
    title: "Studio Digital — Criação de Sites & Landing Pages",
    description:
      "Design premium e engenharia de performance para marcas que querem dominar o digital.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Grain texture overlay */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

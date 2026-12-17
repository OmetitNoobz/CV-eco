import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV — Kilyan Dubois",
  description:
    "CV écoconçu de Kilyan Dubois — Recherche de stage en développement à partir du 15 mars 2027.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

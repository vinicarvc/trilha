import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trilha",
  description: "Controle de candidaturas a vagas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="antialiased">
      <body>{children}</body>
    </html>
  );
}

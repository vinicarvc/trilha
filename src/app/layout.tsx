import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--fonte" });

export const metadata: Metadata = {
  title: "Trilha",
  description: "Controle de candidaturas a vagas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

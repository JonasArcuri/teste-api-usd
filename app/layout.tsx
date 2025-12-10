import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CODNODO - Conversor USDT → BRL",
  description: "Conversor USDT para BRL com spread configurável",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}


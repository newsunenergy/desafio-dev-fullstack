import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NewSun Energy - Simulação de Compensação Energética",
  description: "Sistema de simulação para planos de compensação energética",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        <Toaster 
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#0a1929",
              border: "1px solid #e5e7eb",
            },
            success: {
              style: {
                borderLeft: "4px solid #10b981",
              },
            },
            error: {
              style: {
                borderLeft: "4px solid #ef4444",
              },
            },
          }}
        />
      </body>
    </html>
  );
}

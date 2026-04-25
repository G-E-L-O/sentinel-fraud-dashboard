import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import { FraudProvider } from "@/context/FraudContext";
import SentinelLayout from "../components/SentinelLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sentinel | Fraud Detection",
  description: "Production-grade internal banking tool",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#f9fafb] text-slate-900`}>
        <LanguageProvider>
          <FraudProvider>
            <SentinelLayout>
              {children}
            </SentinelLayout>
          </FraudProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

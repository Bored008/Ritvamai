import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THQ.Digital — Enterprise AI Infrastructure",
  description:
    "Governance, enterprise context, and sovereign inference. One auditable control plane for regulated enterprises.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f7f7f7] font-sans text-[#080808] flex flex-col">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { APP } from "@/config/app";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: APP.name,
  description:
    "AI Assurance Platform by the Cybersecurity & AI Governance Initiative.",
  applicationName: APP.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
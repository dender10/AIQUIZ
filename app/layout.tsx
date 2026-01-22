import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ethos Token Scanner",
  description: "Scan Ethereum tokens for Ethos-verified wallets",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white">{children}</body>
    </html>
  );
}

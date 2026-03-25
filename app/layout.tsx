import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRADER OS - Human Intelligence Operating System",
  description: "Human Intelligence Operating System for Traders",
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}


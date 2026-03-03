import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serandale",
  description: "Fast blockchain. AI-based security.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
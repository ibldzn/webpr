import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Bank DP Taspen",
  description: "Platform corporate website dan CMS Bank DP Taspen.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

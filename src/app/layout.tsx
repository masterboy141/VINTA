import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VINTA — College, without the noise",
  description: "A private, pseudonymous space for your college community.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "T P Katruwar Ginning & Pressing Factory",
  description: "Modern corporate industrial website for Cotton Ginning & Pressing in Manwath, Maharashtra, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

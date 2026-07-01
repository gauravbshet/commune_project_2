import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COMMUNE 18 — A Quiet Place You Can Rely On",
  description:
    "Secluded cottages in nature, where everything is under control — even during blackouts. A luxury retreat 30 km from Kyiv.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[var(--cream)] text-[var(--ink)] antialiased">
        {children}
      </body>
    </html>
  );
}

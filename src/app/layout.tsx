import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PLACERA — Complete Placement Roadmap Platform",
  description: "Learn. Practice. Prepare. Get Placed. Structured, role-specific roadmaps for placement prep.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}

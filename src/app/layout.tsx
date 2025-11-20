import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARGHYA - Premium Gifts & Corporate Solutions",
  description: "Discover premium gifts, corporate solutions, and personalized gifting from ARGHYA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-white text-accent-900">
        {children}
      </body>
    </html>
  );
}

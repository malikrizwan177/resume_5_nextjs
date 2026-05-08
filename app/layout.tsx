import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rizwan Malik | Portfolio",
  description:
    "Full-stack portfolio for Rizwan Malik, React and Next.js developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

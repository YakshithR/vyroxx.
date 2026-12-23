
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYROXX — Creative Growth Company",
  description:
    "VYROXX combines creativity, strategy and technology to help businesses grow.",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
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

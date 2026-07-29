import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bershka Kiosk",
  description:
    "A portfolio comparison prototype for a Bershka self-checkout kiosk journey.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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

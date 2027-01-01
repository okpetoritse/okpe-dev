import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://okpe.dev"),
  title: {
    default: "Okpe.dev — Modern Websites & Digital Experiences",
    template: "%s | Okpe.dev",
  },
  description:
    "Okpe.dev helps businesses, founders and independent professionals build modern, responsive websites and thoughtful digital experiences.",
  openGraph: {
    title: "Okpe.dev — Modern Websites & Digital Experiences",
    description:
      "Modern websites. Thoughtful digital experiences. Independent digital services and products.",
    type: "website",
    siteName: "Okpe.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Merriweather, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ekco Tax Service | San Francisco, CA Accounting Firm",
  description:
    "Trusted tax preparation, bookkeeping, payroll, and IRS representation for individuals and small businesses in San Francisco, CA.",
  metadataBase: new URL("https://www.ekcotax.com"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "AccounTax Service | San Francisco, CA Accounting Firm",
    description:
      "Trusted tax preparation, bookkeeping, payroll, and IRS representation for individuals and small businesses in San Francisco, CA.",
    url: "/",
    siteName: "AccounTax Service",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AccounTax Service",
    description:
      "Trusted tax preparation, bookkeeping, payroll, and IRS representation for individuals and small businesses in San Francisco, CA.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b5bd3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${merriweather.variable} ${geistMono.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

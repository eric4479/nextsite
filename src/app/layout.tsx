import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { organizationJsonLd } from "@/lib/structuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mission Metal Buildings | Premium Metal Buildings in Florida",
    template: "%s | Mission Metal Buildings",
  },
  description: "Premium, code-compliant metal buildings throughout Florida: commercial, garages, barns, carports. Free quotes & 3D designer.",
  metadataBase: new URL("https://missionmb.com"),
  alternates: { canonical: '/' },
  openGraph: {
    title: "Mission Metal Buildings",
    description: "Premium, code-compliant metal buildings throughout Florida.",
    url: "https://missionmb.com",
    siteName: "Mission Metal Buildings",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mission Metal Buildings",
    description: "Premium, code-compliant metal buildings throughout Florida.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-background text-foreground`}>        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

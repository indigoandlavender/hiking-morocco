import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hikingmorocco.com"),
  title: {
    default: "Hiking Morocco | Trails & Trekking Adventures",
    template: "%s | Hiking Morocco",
  },
  description:
    "Discover Morocco's most breathtaking hiking and trekking routes. From the snow-capped Atlas Mountains to the golden Sahara dunes, explore ancient trails and hidden valleys.",
  keywords: [
    "Morocco hiking",
    "Atlas Mountains trekking",
    "Toubkal summit",
    "Sahara Desert treks",
    "Morocco trails",
    "Rif Mountains hiking",
    "Berber villages",
    "Morocco adventure",
    "trekking Morocco",
    "High Atlas",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hikingmorocco.com",
    siteName: "Hiking Morocco",
    title: "Hiking Morocco | Trails & Trekking Adventures",
    description:
      "Discover Morocco's most breathtaking hiking and trekking routes through the Atlas Mountains, Sahara Desert, and ancient valleys.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hiking Morocco - Atlas Mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiking Morocco | Trails & Trekking Adventures",
    description:
      "Discover Morocco's most breathtaking hiking and trekking routes.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

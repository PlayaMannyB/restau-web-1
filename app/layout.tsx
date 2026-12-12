/**
 * Root Layout – Wraps every page with fonts, metadata, and global styles.
 */
import type { Metadata } from "next";
import { Lora, Poppins } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Lasa Kitchen — Contemporary Filipino & Wood-Fired Dining",
    template: "%s | Lasa Kitchen",
  },
  description:
    "Contemporary Filipino harvests, heritage sourdough baking, and wood-fired coastal dining across three Metro Manila kitchens. Browse our menu and reserve a table online.",
  keywords: [
    "Lasa Kitchen",
    "Filipino restaurant",
    "Metro Manila dining",
    "Makati restaurant",
    "BGC dining",
    "Tomas Morato",
    "table reservation",
  ],
  other: {
    "application-name": "Lasa Kitchen",
    "apple-mobile-web-app-title": "Lasa Kitchen",
    "theme-color": "#0C111A",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "Lasa Kitchen",
    title: "Lasa Kitchen — Contemporary Filipino & Wood-Fired Dining",
    description:
      "Contemporary Filipino harvests, artisanal pastries, and coastal dining in Metro Manila. Explore our menu and reserve a table online.",
    images: [
      {
        url: "/assets/aistudio/Gourmet_Tasting_Ring_on_Dark_Ceramic_e02d37c4.png",
        width: 1281,
        height: 1228,
        alt: "Lasa Kitchen Signature Dish",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lasa Kitchen — Contemporary Filipino & Wood-Fired Dining",
    description:
      "Contemporary Filipino harvests, artisanal pastries, and coastal dining in Metro Manila.",
    images: ["/assets/aistudio/Gourmet_Tasting_Ring_on_Dark_Ceramic_e02d37c4.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  category: "restaurant",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ backgroundColor: "#F4F6F9" }}>
      <body
        className={`${lora.variable} ${poppins.variable}`}
        style={{ backgroundColor: "#F4F6F9" }}
      >
        {children}
      </body>
    </html>
  );
}

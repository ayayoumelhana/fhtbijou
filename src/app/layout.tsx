import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Inter, Pinyon_Script } from "next/font/google";
import { ShopProvider } from "@/context/ShopContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FHT & BIJOU | Bijoux d'Élégance & Accessoires Raffinés au Maroc",
  description: "Boutique de bijoux et d'accessoires de mariage raffinés au Maroc. Découvrez nos bagues, colliers et bracelets élégants livrés partout au Maroc et exposés dans notre boutique au Maarif, Casablanca.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${plusJakarta.variable} ${inter.variable} ${pinyonScript.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5] selection:text-[#222222]">
        <ShopProvider>
          {children}
          <WhatsAppButton />
        </ShopProvider>
      </body>
    </html>
  );
}

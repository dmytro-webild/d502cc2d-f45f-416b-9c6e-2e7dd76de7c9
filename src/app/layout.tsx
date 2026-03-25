import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Essence Aura - Luxury Trending Perfumes Online',
  description: 'Discover exquisite, trending luxury perfumes at Essence Aura. Find your signature scent from our premium collection, crafted for elegance and allure.',
  keywords: ["luxury perfume, trending scents, online fragrance, premium aroma, designer cologne, elegant perfumes, buy perfume, signature scent"],
  openGraph: {
    "title": "Essence Aura - Luxury Trending Perfumes Online",
    "description": "Discover exquisite, trending luxury perfumes at Essence Aura. Find your signature scent from our premium collection, crafted for elegance and allure.",
    "url": "https://www.essenceaura.com",
    "siteName": "Essence Aura",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-vector/perfume-bottle-olive-green-silk-fabric-folded_107791-468.jpg",
        "alt": "Luxurious perfume bottle"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Essence Aura - Luxury Trending Perfumes Online",
    "description": "Discover exquisite, trending luxury perfumes at Essence Aura. Find your signature scent from our premium collection, crafted for elegance and allure.",
    "images": [
      "http://img.b2bpic.net/free-vector/perfume-bottle-olive-green-silk-fabric-folded_107791-468.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

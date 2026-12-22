import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Narrow, Oswald } from "next/font/google";
import { ArtificialIan } from "@/components/artificial-ian/ArtificialIan";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: "700",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://itwilson.com"),
  title: "Ian Wilson, from full stack to full process",
  description:
    "Ian Wilson designs experiences and services, shapes products and builds them, from the first question to a measured launch.",
  // Titles and descriptions for link previews come from each page. The image is
  // app/opengraph-image.jpg.
  openGraph: { siteName: "Ian Wilson", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Keep the unfinished site out of search results. Remove at launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${archivo.variable} ${archivoNarrow.variable}`}
    >
      <body className="flex flex-col">
        <Nav />
        {children}
        <Footer />
        <ArtificialIan />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

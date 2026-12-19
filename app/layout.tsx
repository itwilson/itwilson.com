import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Narrow, Oswald } from "next/font/google";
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
      <body>{children}</body>
    </html>
  );
}

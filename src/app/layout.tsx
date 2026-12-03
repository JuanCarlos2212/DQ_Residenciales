import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "400 800",
  variable: "--font-montserrat",
  display: "swap",
});

const title = "Don Quisho Residencial | Habitaciones y departamentos en Huancayo";
const description =
  "Conoce las habitaciones amobladas con baño propio y los departamentos de Don Quisho Residencial en Huancayo.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Don Quisho Residencial",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={`${montserrat.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

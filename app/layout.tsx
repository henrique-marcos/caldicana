import type { Metadata, Viewport } from "next";
import { I18nProvider } from "@/lib/i18n/context";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://caldicana.vercel.app"),
  title: {
    default: "Caldicana — Pastéis & Caldo de Cana",
    template: "%s — Caldicana",
  },
  description:
    "Pastéis fritos na hora, mini salgados e caldo de cana. Brasil em Águeda e Aveiro.",
  keywords: [
    "caldicana",
    "pastéis",
    "caldo de cana",
    "sumo de cana",
    "pastéis artesanais",
    "águeda",
    "aveiro",
    "portugal",
  ],
  authors: [{ name: "Caldicana" }],
  creator: "Caldicana",
  icons: {
    icon: "/assets/icon.png"
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://caldicana.vercel.app",
    title: "Caldicana — Pastéis & Caldo de Cana",
    description:
      "Pastéis fritos na hora, mini salgados e caldo de cana. Brasil em Águeda e Aveiro.",
    siteName: "Caldicana",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Caldicana — pastel de carne seca e caldo de cana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caldicana — Pastéis & Caldo de Cana",
    description:
      "Pastéis fritos na hora, mini salgados e caldo de cana. Brasil em Águeda e Aveiro.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#04271b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="antialiased font-sans">
        <a href="#main" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-full bg-mel px-5 py-3 text-sm font-bold text-seiva transition-transform focus:translate-y-0">Saltar para o conteúdo</a>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}

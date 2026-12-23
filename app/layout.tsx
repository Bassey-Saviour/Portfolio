import type { Metadata, Viewport } from "next";
import { Archivo, Roboto_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const archivoBody = Archivo({
  variable: "--font-body",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Saviour Bassey — Systems & Product",
  description:
    "First-Class CS graduate with real infrastructure experience and a track record of shaping technical work — from network operations to product interfaces — into something usable.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Saviour Bassey",
    "Systems Engineer",
    "Product Designer",
    "Infrastructure",
    "BayesVest",
    "TotalEnergies",
    "Lagos",
    "Nigeria",
  ],
  authors: [{ name: "Saviour Bassey" }],
  openGraph: {
    title: "Saviour Bassey — Systems & Product",
    description:
      "I build systems, then make them make sense. First-Class CS graduate with real infrastructure experience and a track record of shaping technical work into usable products.",
    url: SITE_URL,
    siteName: "Saviour Bassey",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saviour Bassey — Systems & Product",
    description:
      "I build systems, then make them make sense. First-Class CS graduate with infrastructure and product design experience.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F1EFE8",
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
      lang="en"
      className={`${archivo.variable} ${archivoBody.variable} ${robotoMono.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (sessionStorage.getItem('portfolio_intro_seen')) {
                    document.documentElement.classList.add('intro-done');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-[#F1EFE8] text-[#171717] font-body min-h-screen antialiased selection:bg-[#D92D27] selection:text-[#F1EFE8]">
        {children}
      </body>
    </html>
  );
}

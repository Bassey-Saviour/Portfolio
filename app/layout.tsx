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
    "First-Class CS graduate with hands-on infrastructure experience, turning complex network operations and product ideas into interfaces people can actually use.",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1EFE8" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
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
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('color-scheme');
                  if (stored === 'light' || stored === 'dark' || stored === 'light dark') {
                    var meta = document.querySelector('meta[name="color-scheme"]');
                    if (meta) meta.setAttribute('content', stored);
                    document.documentElement.setAttribute('data-color-scheme', stored === 'light dark' ? 'system' : stored);
                  } else {
                    document.documentElement.setAttribute('data-color-scheme', 'light');
                  }
                  if (sessionStorage.getItem('portfolio_intro_seen')) {
                    document.documentElement.classList.add('intro-done');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-paper text-ink font-body min-h-screen antialiased selection:bg-signal selection:text-paper">
        {children}
      </body>
    </html>
  );
}

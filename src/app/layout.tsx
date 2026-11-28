import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { meta } from "@/content/home";
// CSS de los momentos del kit antes que globals.css: así las reglas de marca de globals ganan
import "../../public/assets/moments/pinned-chapters/moment.css";
import "../../public/assets/moments/word-highlight/moment.css";
import "./globals.css";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Display editorial: Archivo variable con eje de ancho (62–125) para titulares condensados a caja
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const { title, description } = meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.webwizards.click"),
  title,
  description,
  verification: {
    google: "AOXb81IO-5pSXAdAXw9wdQvvahH6U979XwAgEho5LsM",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Web Wizards",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
};

// Se ejecuta antes de pintar: activa el estado inicial de las animaciones.
// Si algo falla, a los 5 s se quita la clase y el contenido siempre queda visible.
// También marca .mo-js para los momentos del kit (y .mo-safe a los 2.5 s como respaldo).
const animBootstrap = `(function(){try{var d=document.documentElement;d.classList.add("mo-js");setTimeout(function(){d.classList.add("mo-safe")},2500);if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("anim");setTimeout(function(){d.classList.remove("anim")},5000)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${archivoBlack.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: animBootstrap }} />
        {/* Momentos del kit: su CSS desde el primer pintado y sus módulos precargados,
            para que la sección no se pinte sin estilo ni salte al montarse (el CSS va importado arriba) */}
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body suppressHydrationWarning>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {children}
        {/* Momentos del kit (word-highlight, pinned-chapters): se montan sobre [data-moment] */}
        <Script type="module" src="/assets/moments/moments.js" strategy="afterInteractive" />
        <Analytics />
      </body>
    </html>
  );
}
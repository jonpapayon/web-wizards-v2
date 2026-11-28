# Web Wizards

Sitio de [webwizards.click](https://www.webwizards.click): secretaria virtual en WhatsApp para consultorios, spas y clínicas.

Next.js (App Router) + React + TypeScript + Tailwind v4 + Anime.js. Desplegado en Vercel.

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Dónde está cada cosa

- `src/content/home.ts`: todo el copy del home, metadatos y mensaje de WhatsApp.
- `src/lib/contact.ts`: número de WhatsApp.
- `src/app/globals.css`: tokens de diseño (paleta, escala tipográfica `type-*`, retícula).
- `src/components/ui/`: componentes base (`LogoMark`, `Wordmark`, `Rule`, `Label`, `SectionNumber`, `YellowBlock`, `Button`).
- `src/components/Reveal.tsx`: animación (reglas, entradas, contadores); respeta `prefers-reduced-motion`.
- `assets/fonts/`: TTF (OFL) que usa la imagen Open Graph.

## Reglas de la paleta

- Solo 5 tintas: `signal-yellow`, `carbon-black`, `signal-orange`, `warm-paper`, `industrial-grey`.
- `industrial-grey` como texto solo sobre `carbon-black` (sobre papel no pasa AA).
- `signal-orange` solo como acento no textual, uno por vista.

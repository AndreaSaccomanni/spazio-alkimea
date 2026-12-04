# DESIGN — Spazio Alkimea

## Brand guideline

Il sito applica la **Brand Guideline Spazio Alkimea del 29/08/2025**. L'identità è costruita su tre colori, due famiglie tipografiche e il logo ufficiale: nero pieno, Giallo Ambra, Bianco Perla; Source Serif 4 per la voce editoriale, Poppins per interfaccia e payoff; marchio a spirale con wordmark custom. Le fotografie sono trattate in bianco e nero, l'ambra resta il solo accento di colore.

## Palette

| Token | Valore | Uso |
|---|---|---|
| `--ink` / Nero | `#000000` | fondo principale, testo su ambra |
| `--gold` / Giallo Ambra | `#FDC55B` | marchio, bottoni, link, focus, CTA |
| `--bone` / Bianco Perla | `#F9F9F9` | testo su nero, banda manifesto, card contatti |
| `--muted` | `#BDBDBD` | testo secondario su nero |
| `--muted-dark` | `#555555` | testo secondario su perla |
| `--ink-3` | `#231F20` | nero del wordmark |

Niente gradienti, niente glass decorativo. Il blur è usato solo per l'header quando scorre contenuto sotto. L'ambra non è mai testo piccolo su perla: su perla si usa nero o grigio, l'ambra resta linea, segno o bottone.

## Tipografia

- **Source Serif 4** (variable, optical sizing): titoli, corpo, citazioni, blockquote. Pesi 300 e 600; niente corsivo come voce di default.
- **Poppins**: navigazione, bottoni, metadati, label, payoff. Pesi 300 e 600; il logotipo usa Poppins ExtraLight nel payoff.
- Display: `clamp(2.9rem, 7.4vw, 5.8rem)`, line-height `.95`, tracking `-.03em`.
- Corpo: 16–19 px, line-height 1.65, misura massima 68ch.
- Label: 11–12 px, uppercase, tracking `.12–.14em`.

## Logo

- **Orizzontale** (`logo-light`, `logo-dark`): header e usi orizzontali.
- **Impilato** (`logo-stacked-light`, `logo-stacked-dark`, `logo-stacked-amber`): footer e composizioni verticali.
- **Marchio** (`mark-amber`, `mark-pearl`, `mark-black`): hero, sezioni quiete, filigrana CTA.
- Versioni colore: wordmark nero/perla, marchio ambra; su ambra wordmark nero e marchio perla.
- I file hanno spazio di rispetto trasparente; non allungare, non ruotare, non cambiare colore fuori dalle varianti.

## Spazio

- Contenuto max 1240 px, gutter `clamp(20px, 5vw, 72px)`.
- Sezioni `clamp(72px, 10vw, 136px)`.
- Griglie editoriali asimmetriche; niente griglie di card icona+titolo+testo.
- Immagini 4:5, radius 10–14 px; fotografie in scala di grigi.
- Bordi 1 px perla su nero, neri su perla.
- La home alterna nero → perla (manifesto) → nero → ambra (CTA). Le pagine interne restano nere, con card perla nei contatti e CTA ambra.

## Movimento

- Un solo momento autoriale: ingresso dell'hero (linee che salgono, immagine che si assesta), 0.78–1.1 s, `cubic-bezier(.23,1,.32,1)`.
- Hover solo su pointer fine: scale immagini 1.025–1.035, frecce +3 px, sottolineature.
- Pressione bottoni: `scale(.98)` in 120 ms.
- Menu mobile: 220 ms, opacity + translateY(-8px), stagger 34 ms sui link.
- Nessun reveal globale, nessun parallax, nessuno scroll-jacking.
- Reduced motion: solo fade, nessun transform; gradienti di movimento rimossi.

## Accessibilità

- Contrasto corpo ≥ 4.5:1; focus ring ambra su nero, nero su perla.
- Skip link, `aria-current`, `aria-expanded`, `inert` sul menu chiuso, focus trap, Esc.
- Immagini con alt descrittivo; decorazioni `aria-hidden`.
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`.
- Touch target ≥ 44 px; nessun overflow orizzontale a 320 px.

## Superfici browser

Selezione ambra su nero, caret ambra, scrollbar sottile, focus visibile, `text-underline-offset` coerente. Anche ciò che non è disegnato appartiene al sistema.

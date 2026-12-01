# DESIGN — Spazio Alkimea

## Mondo

Una bottega del movimento, non una palestra commerciale. Materiali onesti (OSB, gomma, ghisa, luce naturale), editoria lenta, un segno alchemico in ottone. Il sito deve sembrare lo studio: calmo, privato, curato.

## Palette

| Token | Valore | Uso |
|---|---|---|
| `--bone` | `#f4eee4` | superficie principale |
| `--bone-2` | `#ebe2d4` | superfici seconde, card contatti |
| `--ink` | `#1b1713` | testo, superfici scure |
| `--ink-2` | `#29231c` | hover dei bottoni |
| `--muted` | `#5d5348` | testo secondario su osso |
| `--gold` | `#c98f2b` | segno, dettagli, focus |
| `--gold-bright` | `#e8b04b` | accenti su fondo scuro |
| `--gold-ink` | `#7a4f12` | link/testo oro leggibile su osso |

Niente gradienti, niente glass decorativo. Il blur è usato solo per l'header quando scorre contenuto sotto.

## Tipografia

- **Fraunces** (variable, 300–700, optical sizing): display, titoli, citazioni, wordmark. Italic per le seconde voci.
- **Archivo** (variable, 300–700): corpo, navigazione, bottoni, metadati.
- Display: `clamp(2.9rem, 7.4vw, 5.8rem)`, line-height `.94`, tracking `-.025em`.
- Corpo: 16–18 px, line-height 1.65, misura massima 68ch.
- Label: 11–12 px, uppercase, tracking `.12–.14em`.

## Spazio

- Contenuto max 1240 px, gutter `clamp(20px, 5vw, 72px)`.
- Sezioni `clamp(72px, 10vw, 136px)`.
- Griglie editoriali asimmetriche; niente griglie di card icona+titolo+testo.
- Immagini 4:5, radius 14 px; nessuna maschera geometrica.
- Bordi 1 px, ombra morbida solo sull'immagine hero.

## Movimento

- Un solo momento autoriale: ingresso dell'hero (linee che salgono, immagine che si assesta, segno che si disegna), 0.78–1.1 s, `cubic-bezier(.23,1,.32,1)`.
- Hover solo su pointer fine: scale immagini 1.025–1.035, frecce +3 px, sottolineature.
- Pressione bottoni: `scale(.98)` in 120 ms.
- Menu mobile: 220 ms, opacity + translateY(-8px), stagger 34 ms sui link.
- Nessun reveal globale, nessun parallax, nessuno scroll-jacking.
- Reduced motion: solo fade, nessun transform; gradienti di movimento rimossi.

## Accessibilità

- Contrasto corpo ≥ 4.5:1; focus ring oro scuro su osso, oro chiaro su scuro.
- Skip link, `aria-current`, `aria-expanded`, `inert` sul menu chiuso, focus trap, Esc.
- Immagini con alt descrittivo; decorazioni `aria-hidden`.
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`.
- Touch target ≥ 44 px; nessun overflow orizzontale a 320 px.

## Superfici browser

Selezione oro su inchiostro, caret oro, scrollbar sottile, focus visibile, `text-underline-offset` coerente. Anche ciò che non è disegnato appartiene al sistema.

# Spazio Alkimea — sito statico

Sito multi-pagina per **Spazio Alkimea**, lo studio privato di movimento e allenamento di **Giacomo Spaccini** a Orvieto. Nessun database, autenticazione, form o cookie di profilazione: solo HTML, CSS, JavaScript e immagini, pronti per GitHub Pages e per un dominio personalizzato.

## La direzione

Il sito riprende il profilo Instagram [@spazio_alkimea](https://www.instagram.com/spazio_alkimea/): il pay-off **“Educati al benessere”**, l'idea di *educere* come “tirare fuori”, il movimento come esperienza e crescita, lo studio privato su appuntamento. La grafica usa osso, carbone e ottone, con Fraunces per la voce editoriale e Archivo per il testo.

## Pagine

| File | Contenuto |
|---|---|
| `index.html` | Home: hero, manifesto, percorsi, spazio, metodo, tre note dal diario, collaborazioni, CTA |
| `metodo.html` | Anamnesi, PNF, tecnica, percorso in quattro passaggi |
| `servizi.html` | Panoramica dei tre percorsi e FAQ |
| `personal-training.html` | Allenamento in studio, 1 ora, da solo o in coppia |
| `coaching-online.html` | Percorso a distanza |
| `meditazione.html` | Pratica guidata di respirazione e consapevolezza |
| `lo-spazio.html` | Galleria, attrezzi, indirizzo e accesso su appuntamento |
| `chi-sono.html` | Giacomo Spaccini, filosofia e rete di professionisti |
| `diario.html` | Sei post dal profilo Instagram |
| `contatti.html` | Telefono, WhatsApp, indirizzo, come funziona il primo colloquio |
| `404.html` | Pagina di errore autonoma per GitHub Pages |

Asset: `assets/css/site.css`, `assets/js/site.js`, `assets/fonts/` (Fraunces e Archivo, SIL OFL), `assets/img/` (foto derivate dal profilo Instagram e grafica del brand).

## Anteprima locale

```bash
python -m http.server 8101
```

Apri <http://127.0.0.1:8101/>. Non serve installare nulla.

## Deploy su GitHub Pages

Il workflow `.github/workflows/pages.yml` pubblica il sito a ogni push su `main`. In **Settings → Pages** imposta **Source: GitHub Actions**. URL previsto:

<https://andreasaccomanni.github.io/spazio-alkimea/>

Se il nome del repository o l'account cambiano, aggiorna gli URL assoluti in:

- `og:image` e JSON-LD di `index.html`;
- `robots.txt` e `sitemap.xml`;
- link di ritorno in `404.html`.

Tutti i link interni e gli asset sono relativi, quindi il sito funziona sia nella sottocartella GitHub Pages sia su un dominio dedicato.

## Dominio personalizzato

1. Aggiungi un file `CNAME` nella radice con il dominio (es. `spazioalkimea.it`).
2. Configura i record DNS indicati da GitHub Pages.
3. In **Settings → Pages → Custom domain** inserisci lo stesso dominio e attiva HTTPS.
4. Aggiorna gli URL assoluti elencati sopra con il nuovo dominio.

## Contenuti e immagini

- Testi e citazioni sono adattati dal profilo Instagram pubblico `@spazio_alkimea` e dalle informazioni del cliente (telefono, indirizzo, servizi, collaborazioni).
- Fotografie: frame o immagini tratte dai post del profilo, usate per il sito ufficiale del cliente. Credito nel footer.
- Prima della pubblicazione definitiva, il cliente deve confermare testi, disponibilità, collaborazioni e diritti sulle immagini.
- I sei post del diario sono datati e linkano ai post originali. Per aggiornare il diario si modificano direttamente le voci in `diario.html` (e le tre anteprime in `index.html`).

## Scelte tecniche

- Nessuna build, nessuna dipendenza runtime, nessuna richiesta a servizi terzi.
- Font self-hosted in WOFF2, preload dei tre pesi usati above the fold.
- Immagini WebP con `width`/`height`, `loading="lazy"` sotto la piega e `fetchpriority="high"` sull'hero.
- Animazione d'ingresso dell'hero in CSS; menu mobile e header in JavaScript vanilla; solo `transform`/`opacity`.
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more` gestiti.
- Menu mobile con `inert`, focus trap, chiusura con Esc e ritorno del focus.
- Nessun `overflow-x` a 320, 390, 768 e 1440 px.

## Licenza

Codice del sito: uso del cliente. Font Fraunces e Archivo: SIL Open Font License. Fotografie: © Spazio Alkimea / Giacomo Spaccini.

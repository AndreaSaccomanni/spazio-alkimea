# Spazio Alkimea — sito statico

Sito multi-pagina per **Spazio Alkimea**, lo studio privato di movimento e allenamento di **Giacomo Spaccini** a Orvieto. Nessun database, autenticazione, form o cookie di profilazione: solo HTML, CSS, JavaScript e immagini, pronti per GitHub Pages e per un dominio personalizzato. Il banner cookie salva la sola preferenza in `sessionStorage` e l'informativa è in `privacy.html`.

## La direzione

Il sito riprende il profilo Instagram [@spazio_alkimea](https://www.instagram.com/spazio_alkimea/): il pay-off **“Educati al benessere”**, l'idea di *educere* come “tirare fuori”, il movimento come esperienza e crescita, lo studio privato su appuntamento. La grafica applica la **Brand Guideline Spazio Alkimea del 29/08/2025**: Nero `#000000`, Giallo Ambra `#FDC55B`, Bianco Perla `#F9F9F9`; Source Serif 4 per la voce editoriale e Poppins per interfaccia e payoff. Logo e marchio sono i file ufficiali derivati dal PDF, con varianti per nero, perla e ambra; le fotografie sono in bianco e nero, l'ambra è l'unico accento di colore.

## Pagine

| File | Contenuto |
|---|---|
| `index.html` | Home: hero, manifesto, percorsi, spazio, metodo, recensioni, collaborazioni, CTA |
| `manifesto.html` | Il manifesto: educere, sport come strumento educativo, rete e progetti futuri |
| `genesi.html` | Nome, simbolo, tipografia, palette e applicazioni del marchio |
| `metodo.html` | Ascolto, valutazione, tecnica, verifica e autonomia |
| `servizi.html` | Panoramica dei cinque percorsi e FAQ |
| `personal-training.html` | Allenamento in studio, 1 ora, da solo o in coppia |
| `kids-teens.html` | Calisthenics per bambini e ragazzi fino ai 18 anni |
| `coaching-online.html` | Percorso a distanza, quattro livelli di affiancamento |
| `meditazione.html` | MeditAction: movimento, respiro e presenza |
| `ingresso.html` | Ingresso singolo nello studio, in autonomia |
| `workshop.html` | MeditAction, calisthenics, team building e speech |
| `collaborazioni.html` | La rete di professionisti intorno alla persona |
| `lo-spazio.html` | Galleria, attrezzi, indirizzo e accesso su appuntamento |
| `chi-sono.html` | Giacomo Spaccini: biografia, formazione e visione |
| `contatti.html` | Telefono, WhatsApp, indirizzo, come funziona il primo colloquio |
| `privacy.html` | Informativa privacy e cookie, dati, hosting, diritti e preferenze |
| `404.html` | Pagina di errore autonoma per GitHub Pages |

Asset: `assets/css/site.css`, `assets/css/consent.css`, `assets/js/site.js`, `assets/js/consent.js`, `assets/fonts/` (Source Serif 4 e Poppins, SIL OFL), `assets/img/` (logo ufficiale, foto derivate dal profilo Instagram e grafica del brand).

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

## Identità visiva

- Brand guideline: `29/08/2025`, con palette, tipografia, logo, marchio e mood.
- Logo: `assets/img/logo-dark.png`, `logo-light.png`, `logo-amber.png`; versioni impilate `logo-stacked-*.png`; marchio `mark-*.png`.
- Font self-hosted: Source Serif 4 (`.woff2`) e Poppins 200/300/400/600 (`.woff2`), licenze OFL in `assets/fonts/`.
- Le fotografie sono trattate in scala di grigi via CSS; l'ambra resta riservata a marchio, bottoni, link e CTA.

## Contenuti e immagini

- Testi e citazioni sono adattati dal profilo Instagram pubblico `@spazio_alkimea` e dalle informazioni del cliente (telefono, indirizzo, servizi, collaborazioni).
- Fotografie: frame o immagini tratte dai post del profilo, usate per il sito ufficiale del cliente. Credito nel footer.
- Prima della pubblicazione definitiva, il cliente deve confermare testi, disponibilità, collaborazioni e diritti sulle immagini.

## Scelte tecniche

- Nessuna build, nessuna dipendenza runtime, nessuna richiesta a servizi terzi.
- Banner cookie su ogni pagina con X, Solo necessari, Accetta tutti e Preferenze cookie nel footer. La scelta è salvata in `sessionStorage` (`spazio_alkimea_cookie_consent`, versione 1) e vale per la scheda; eventuali iframe o script esterni vanno marcati con `data-consent-embed` / `iframe[data-consent-src]` / `script[type="text/plain"][data-consent-src]` e partono solo dopo il consenso. Oggi non ci sono contenuti esterni automatici.
- P.IVA 04167731209 nel footer di ogni pagina, in `404.html` e nell'informativa privacy. Indirizzo completo della sede ed email privacy sono ancora segnaposto in `privacy.html`.
- Font self-hosted in WOFF2, preload dei tre pesi usati above the fold.
- Immagini WebP con `width`/`height`, `loading="lazy"` sotto la piega e `fetchpriority="high"` sull'hero.
- Animazione d'ingresso dell'hero in CSS; menu mobile e header in JavaScript vanilla; solo `transform`/`opacity`.
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more` gestiti.
- Menu mobile con `inert`, focus trap, chiusura con Esc e ritorno del focus.
- Nessun `overflow-x` a 320, 390, 768 e 1440 px.

## Licenza

Codice del sito: uso del cliente. Font Source Serif 4 e Poppins: SIL Open Font License. Logo e marchio: Brand Guideline Spazio Alkimea 29/08/2025. Fotografie: © Spazio Alkimea / Giacomo Spaccini.

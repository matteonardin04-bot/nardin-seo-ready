import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, '../dist');
const indexPath = resolve(distDir, 'index.html');
const sitemapPath = resolve(distDir, 'sitemap.xml');

const SITE_URL = 'https://nardinautotrasporti.it';

// Single source of truth for every route on the site.
// Add a new page? Add one line here and the sitemap regenerates automatically
// on the next `npm run build` — no need to hand-edit sitemap.xml ever again.
const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/noleggio-autogru-trento', priority: '0.9', changefreq: 'monthly' },
  { path: '/trasporti-eccezionali-trentino', priority: '0.9', changefreq: 'monthly' },
  { path: '/trasporto-gru-edili', priority: '0.9', changefreq: 'monthly' },
  { path: '/logistica-industriale', priority: '0.9', changefreq: 'monthly' },
  { path: '/de', priority: '0.9', changefreq: 'monthly' },
  { path: '/de/autokranvermietung-trient', priority: '0.8', changefreq: 'monthly' },
  { path: '/de/schwertransporte-trentino', priority: '0.8', changefreq: 'monthly' },
  { path: '/de/baukran-transport-montage', priority: '0.8', changefreq: 'monthly' },
  { path: '/de/industrielogistik', priority: '0.8', changefreq: 'monthly' },
];

const staticContent = `
  <noscript>
    <div style="font-family:Arial,sans-serif;max-width:900px;margin:0 auto;padding:20px">
      <header>
        <h1>Nardin Autotrasporti | Sollevamenti Industriali e Trasporti Speciali Trento</h1>
        <p><strong>Dal 1980</strong> — Via Aeroporto 31, 38121 Trento | Tel: <a href="tel:+390461990268">+39 0461 990268</a> | WhatsApp: <a href="https://wa.me/393484420285">+39 348 4420285</a></p>
      </header>

      <section id="come-lavoriamo">
        <h2>Come Lavoriamo</h2>
        <ol>
          <li><strong>Ci Contatti</strong> — Telefonata, WhatsApp o form online. Risposta entro 2 ore in orario lavorativo.</li>
          <li><strong>Sopralluogo Gratuito</strong> — Valutiamo il cantiere e le condizioni operative per garantire la soluzione più sicura.</li>
          <li><strong>Preventivo in 24 ore</strong> — Ricevi un preventivo dettagliato entro 24 ore. Permessi e scorta tecnica già inclusi.</li>
          <li><strong>Intervento in Sicurezza</strong> — I nostri operatori esperti eseguono il lavoro rispettando tutti gli standard di sicurezza.</li>
        </ol>
      </section>

      <section id="chi-siamo">
        <h2>Chi Siamo — Eccellenza Trentina dal 1980</h2>
        <p>Tutto ha inizio nel <strong>1980</strong>, quando Nardin Mario fonda l'azienda. Oggi con <strong>Walter e Ivana Nardin</strong> siamo il punto di riferimento a Trento per <strong>noleggio autogrù</strong> e <strong>sollevamenti industriali in Trentino</strong> con autogrù Effer e Hiab fino a 95 t/m. Oltre 40 anni di esperienza, operativi in tutto il Nord Italia.</p>
        <ul>
          <li>Assicurazione Vettoriale All-Risks</li>
          <li>H24 Emergency — Pronto Intervento Gru</li>
          <li>Scorta Tecnica e Permessi Speciali Inclusi</li>
          <li>Albo Autotrasportatori TN/2053832Z</li>
          <li>P.IVA 01762870226</li>
        </ul>
      </section>

      <section id="servizi">
        <h2>Servizi — Noleggio Autogrù e Trasporti Speciali Trento</h2>
        <h3>Noleggio Autogrù Trento</h3>
        <p>Autogrù Effer e Hiab fino a 95 t/m con operatore. Per montaggi industriali, carpenterie metalliche e movimentazioni in spazi angusti nel Trentino e Nord Italia.</p>
        <h3>Trasporti Eccezionali Trentino</h3>
        <p>Gestione completa per carichi fuori sagoma, permessi speciali e scorte tecniche in tutto il Nord Italia.</p>
        <h3>Trasporto Gru Edili</h3>
        <p>Smontaggio, trasporto e rimontaggio di gru a torre Potain e similari. Pianificazione logistica completa per cantieri di ogni dimensione.</p>
        <h3>Logistica Industriale</h3>
        <p>Movimentazione macchinari pesanti, macchine utensili, prefabbricati e carpenteria metallica. Soluzioni su misura.</p>
      </section>

      <section id="casi-studio">
        <h2>Casi Studio — Lavori Recenti</h2>
        <article>
          <h3>Montaggio Gru Edile Terex FC6.24H — Centro storico</h3>
          <p>Montaggio di gru a torre Terex FC6.24 a rotazione in alto per cantiere in centro storico. Altezza di lavoro 18 m, braccio da 24 m, in spazi urbani ristretti.</p>
        </article>
        <article>
          <h3>Montaggio Impianto Lavorazione Legname — Doppia gru in combinata</h3>
          <p>Installazione di un impianto da 8 tonnellate con due autogrù in combinata, per gestire dimensioni e altezza dell'impianto in sicurezza.</p>
        </article>
        <article>
          <h3>Trasporto Eccezionale — Paratoie La Spezia</h3>
          <p>Trasporto di paratoie metalliche da 20 metri per un bacino di contenimento a La Spezia, con permessi eccezionali, scorta tecnica e logistica su percorso nazionale.</p>
        </article>
      </section>

      <section id="flotta">
        <h2>Parco Mezzi — Flotta Proprietaria</h2>
        <h3>Autogrù</h3>
        <ul>
          <li>Effer 955 6S + Jib 6S — fino a 95 t/m, 734 kNm, portata 24 t, sbraccio oltre 30 m</li>
          <li>Effer 685 — portata max 16 t, sbraccio 30 m</li>
          <li>Hiab iQ 708 — classe 60 t/m, portata 20 t, 7 sfili</li>
          <li>Effer 525 6S + Jib 6S — portata 14,5 t, jib fino a 29 m, 446 kNm</li>
          <li>Effer 375 — circa 10,5 t, sbraccio 16,8 m, 6 sfili</li>
        </ul>
        <h3>Camion</h3>
        <ul>
          <li>Scania R770 4 assi — 770 CV V8</li>
          <li>Scania R730 4 assi — 730 CV V8</li>
          <li>Scania R660 4 assi — 660 CV</li>
          <li>Volvo FH650 3 assi — 650 CV</li>
          <li>Mercedes 2 assi</li>
          <li>Scania S520 2 assi — 520 CV V8</li>
          <li>Scania R560 2 assi — 560 CV V8</li>
        </ul>
        <h3>Rimorchi</h3>
        <ul>
          <li>Pianale collo d'oca 3 e 4 assi con rampe idrauliche</li>
          <li>Pianale con sponde 3 assi</li>
          <li>Culla ribassata 3 assi</li>
          <li>Pianale corto con sponde 2 assi</li>
          <li>Rimorchio con sponde 3 assi</li>
          <li>Rimorchio pianale con rampe 3 assi</li>
          <li>Pianale allungabile con sponde 3 assi</li>
        </ul>
      </section>

      <section id="faq">
        <h2>Domande Frequenti</h2>
        <dl>
          <dt>In quali zone operate?</dt>
          <dd>Operiamo in tutto il Trentino-Alto Adige, Veneto e Lombardia. Per lavori urgenti siamo disponibili in tutta l'Italia del Nord.</dd>
          <dt>Gestite i permessi per i trasporti eccezionali?</dt>
          <dd>Sì, gestiamo internamente tutte le autorizzazioni necessarie, incluse scorta tecnica e permessi speciali.</dd>
          <dt>Avete copertura assicurativa?</dt>
          <dd>Sì, operiamo con assicurazione vettoriale All-Risks su tutti i lavori.</dd>
          <dt>Quanto tempo ci vuole per un preventivo?</dt>
          <dd>Rispondiamo entro 24 ore in orario lavorativo. Per urgenze siamo raggiungibili H24 al +39 348 4420285.</dd>
          <dt>Operate anche nel weekend o per emergenze?</dt>
          <dd>Sì, per interventi urgenti siamo disponibili H24 tramite WhatsApp al +39 348 4420285.</dd>
        </dl>
      </section>

      <section id="testimonianze">
        <h2>Recensioni Clienti</h2>
        <blockquote>"Collaboriamo con Nardin per i sollevamenti più delicati. Ineguagliabili." — <strong>Andrea M., Mak Costruzioni</strong></blockquote>
        <blockquote>"Esperti assoluti nel trasporto di gru a torre. Logistica impeccabile." — <strong>Giuseppe B., E-Mac (GB Manci)</strong></blockquote>
        <blockquote>"Professionalità e mezzi sempre al top. Un riferimento a Trento." — <strong>Luca T., Tecnoedil</strong></blockquote>
        <blockquote>"Unica scelta possibile per contesti alpini difficili." — <strong>Hans G., Geobau</strong></blockquote>
      </section>

      <section id="contatti">
        <h2>Contatti — Preventivo Gratuito Trasporti Speciali Trento</h2>
        <address>
          Nardin Autotrasporti s.n.c. di Nardin Walter e Ivana<br>
          Via Aeroporto, 31 — 38121 Trento (TN)<br>
          P.IVA 01762870226 | Albo Autotrasportatori TN/2053832Z<br>
          Tel: <a href="tel:+390461990268">+39 0461 990268</a> |
          WhatsApp: <a href="https://wa.me/393484420285">+39 348 4420285</a> |
          Email: <a href="mailto:info@nardinautotrasporti.it">info@nardinautotrasporti.it</a>
        </address>
      </section>
    </div>
  </noscript>
`;

// --- 1. Inject the noscript SEO fallback into the SPA shell ---
let html = readFileSync(indexPath, 'utf-8');

// I font (Bebas Neue, Inter) sono serviti da /fonts e precaricati direttamente in index.html.
html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${staticContent}`);
writeFileSync(indexPath, html);
console.log('SEO static snapshot injected into dist/index.html');

// --- 1b. Per-page HTML shells ---
// The site is a single-page app, so before this step every URL was served the
// homepage's <title>, description and canonical until JavaScript ran. Here we
// write dist/<page>.html for each service page with its own head tags
// (Netlify serves an existing file before applying the SPA /* redirect), and
// preload that page's lazy-loaded code chunk so it downloads in parallel.
const PAGES = {
  '/noleggio-autogru-trento': {
    src: 'src/pages/NoleggioAutogru.tsx',
    image: '/images/gru-525.webp',
    title: "Noleggio Autogrù con Operatore a Trento | Effer e Hiab fino a 95 t/m — Nardin",
    description: "Noleggio autogrù con operatore a Trento e in tutto il Trentino. Effer e Hiab fino a 95 t/m per montaggi industriali, carpenteria metallica e spazi stretti. Preventivo gratuito in 24 ore.",
  },
  '/trasporti-eccezionali-trentino': {
    src: 'src/pages/TrasportiEccezionali.tsx',
    image: '/images/camion-4.webp',
    title: "Trasporti Eccezionali Trentino e Nord Italia | Permessi e Scorta Inclusi — Nardin",
    description: "Trasporti eccezionali in Trentino e Nord Italia: carichi fino a 30 m di lunghezza e 30 t. Permessi e scorta tecnica gestiti da noi, preventivo gratuito in 24 ore.",
  },
  '/trasporto-gru-edili': {
    src: 'src/pages/TrasportoGruEdili.tsx',
    image: '/images/camion-6.webp',
    title: "Trasporto Gru Edili Trento | Smontaggio e Montaggio Gru a Torre — Nardin",
    description: "Smontaggio, trasporto e rimontaggio di gru a torre di ogni marca a Trento e in Nord Italia, anche in centro storico. Servizio completo, preventivo gratuito in 24 ore.",
  },
  '/logistica-industriale': {
    src: 'src/pages/LogisticaIndustriale.tsx',
    image: '/images/camion-5.webp',
    title: "Logistica Industriale Trento | Trasporto e Posizionamento Macchinari — Nardin",
    description: "Logistica industriale a Trento e in Nord Italia: trasporto e posizionamento di macchinari, impianti, prefabbricati e carpenteria metallica. Preventivo gratuito in 24 ore.",
  },
};

// Versioni tedesche
Object.assign(PAGES, {
  '/de': {
    src: 'src/pages/de/HomeDe.tsx',
    image: null, // le immagini in cima sono gia precaricate in index.html (telefono/computer)
    title: 'Nardin Autotrasporti | Autokranvermietung und Schwertransporte Trient',
    description: 'Autokranvermietung, Schwertransporte und Industriehübe in Trient und Norditalien seit 1980. Effer-Autokrane bis 95 mt, eigene Flotte, Genehmigungen inklusive, 24/7-Notdienst.',
  },
  '/de/autokranvermietung-trient': {
    src: 'src/pages/de/AutokranvermietungDe.tsx',
    image: '/images/gru-525.webp',
    title: "Autokranvermietung mit Kranführer in Trient | Effer und Hiab bis 95 mt — Nardin",
    description: "Autokranvermietung mit Kranführer in Trient und im ganzen Trentino. Effer und Hiab bis 95 mt für Industriemontagen, Stahlbau und enge Platzverhältnisse. Kostenloses Angebot in 24 Std.",
  },
  '/de/schwertransporte-trentino': {
    src: 'src/pages/de/SchwertransporteDe.tsx',
    image: '/images/camion-4.webp',
    title: "Schwertransporte Trentino und Norditalien | Genehmigungen und Begleitung inklusive — Nardin",
    description: "Schwertransporte im Trentino und in Norditalien: Ladungen bis 30 m Länge und 30 t. Genehmigungen und Begleitfahrzeuge übernehmen wir, kostenloses Angebot in 24 Std.",
  },
  '/de/baukran-transport-montage': {
    src: 'src/pages/de/BaukranDe.tsx',
    image: '/images/camion-6.webp',
    title: "Baukran-Transport Trient | Demontage und Montage von Turmdrehkranen — Nardin",
    description: "Demontage, Transport und Wiedermontage von Turmdrehkranen aller Marken in Trient und Norditalien, auch in der Altstadt. Komplettservice, kostenloses Angebot in 24 Std.",
  },
  '/de/industrielogistik': {
    src: 'src/pages/de/IndustrielogistikDe.tsx',
    image: '/images/camion-5.webp',
    title: "Industrielogistik Trient | Maschinentransport und Positionierung — Nardin",
    description: "Industrielogistik in Trient und Norditalien: Transport und Positionierung von Maschinen, Anlagen, Fertigteilen und Stahlbau. Kostenloses Angebot in 24 Std.",
  },
});

// Coppie IT <-> DE per hreflang (stesse di src/LangSwitch.tsx)
const LANG_PAIRS = [
  ['/', '/de'],
  ['/noleggio-autogru-trento', '/de/autokranvermietung-trient'],
  ['/trasporti-eccezionali-trentino', '/de/schwertransporte-trentino'],
  ['/trasporto-gru-edili', '/de/baukran-transport-montage'],
  ['/logistica-industriale', '/de/industrielogistik'],
];
function withLang(out, path) {
  const pair = LANG_PAIRS.find(([it, de]) => it === path || de === path);
  if (!pair) return out;
  const isDe = path === pair[1];
  return out
    .replace(/<html lang="[^"]*"/, `<html lang="${isDe ? 'de' : 'it'}"`)
    .replace(/(<link rel="alternate" hreflang="it" href=")[^"]*(")/, `$1${SITE_URL}${pair[0]}$2`)
    .replace(/(<link rel="alternate" hreflang="de" href=")[^"]*(")/, `$1${SITE_URL}${pair[1]}$2`)
    .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, `$1${SITE_URL}${pair[0]}$2`);
}

const manifestPath = resolve(distDir, '.vite/manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf-8')) : {};

// All JS files a manifest entry needs (itself + its static imports), as /assets/... URLs.
// CSS legato a un chunk (e ai suoi import), come /assets/... URL.
function chunkCss(key, seen = new Set()) {
  const entry = manifest[key];
  if (!entry || seen.has(key)) return [];
  seen.add(key);
  return [...(entry.css || []).map(f => `/${f}`), ...(entry.imports || []).flatMap(k => chunkCss(k, seen))];
}

function chunkFiles(key, seen = new Set()) {
  const entry = manifest[key];
  if (!entry || seen.has(key)) return [];
  seen.add(key);
  return [`/${entry.file}`, ...(entry.imports || []).flatMap(k => chunkFiles(k, seen))];
}
const mainFiles = new Set(chunkFiles('index.html'));
const mainCss = new Set(chunkCss('index.html'));
const escapeAttr = v => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function withHead(baseHtml, { title, description, url, preload, image, css = [] }) {
  let out = baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  const links = [
    ...css.map(f => `    <link rel="stylesheet" crossorigin href="${f}">`),
    ...(image ? [`    <link rel="preload" as="image" href="${image}" fetchpriority="high">`] : []),
    ...preload.map(f => `    <link rel="modulepreload" crossorigin href="${f}">`),
  ].join('\n');
  if (links) out = out.replace('</head>', `${links}\n  </head>`);
  return out;
}

// Shell before any page-specific preload is added (used as base for service pages).
const shellHtml = html;

// Homepage: preload its own chunk too.
const homePreload = chunkFiles('src/pages/Home.tsx').filter(f => !mainFiles.has(f));
html = withHead(html, {
  title: html.match(/<title>([^<]*)<\/title>/)[1],
  description: html.match(/<meta name="description" content="([^"]*)"/)[1],
  url: `${SITE_URL}/`,
  preload: homePreload,
});
writeFileSync(indexPath, html);

for (const [path, page] of Object.entries(PAGES)) {
  // Written as <page>.html (not <page>/index.html): Netlify serves it at /<page>
  // directly, whereas a folder would trigger a 301 redirect to /<page>/.
  const preload = chunkFiles(page.src).filter(f => !mainFiles.has(f));
  const outFile = resolve(distDir, `${path.slice(1)}.html`);
  mkdirSync(dirname(outFile), { recursive: true });
  let pageHtml = withLang(withHead(shellHtml, {
    title: page.title,
    description: page.description,
    url: `${SITE_URL}${path}`,
    preload,
    image: page.image,
    // Il CSS delle pagine servizio parte subito con l'HTML: niente pagina senza stile in attesa del JavaScript.
    css: chunkCss(page.src).filter(f => !mainCss.has(f)),
  }), path);
  // Le foto della prima schermata della home non servono alle pagine servizio: toglierle
  // evita che rubino banda all'immagine principale della pagina.
  if (page.image) pageHtml = pageHtml.replace(/\s*<link rel="preload" as="image" href="\/images\/hero(?:-m)?\.webp"[^>]*>/g, '');
  // Il testo di riserva nel <noscript> è quello della homepage: resta solo sulla homepage,
  // altrimenti ogni pagina servizio avrebbe anche l'H1 e i contenuti della home.
  pageHtml = pageHtml.replace(/<noscript>[\s\S]*?<\/noscript>/, '');
  writeFileSync(outFile, pageHtml);
}
console.log(`Per-page HTML written for ${Object.keys(PAGES).length} pages (IT + DE)`);

// --- 2. Generate sitemap.xml dynamically from ROUTES, every build ---
const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(r => `<url>
<loc>${SITE_URL}${r.path}</loc>
<lastmod>${today}</lastmod>
<changefreq>${r.changefreq}</changefreq>
<priority>${r.priority}</priority>
</url>`).join('\n')}
</urlset>
`;
writeFileSync(sitemapPath, sitemapXml);
console.log(`Sitemap generated with ${ROUTES.length} URLs at dist/sitemap.xml`);

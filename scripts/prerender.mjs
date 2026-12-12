// Pre-rendering: scrive l'HTML già pronto di ogni pagina dentro i file in dist/,
// in versione telefono e computer per la home; una sola versione per le pagine servizio.
// Il browser mostra subito la pagina; poi React la riprende.
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { pathToFileURL } from 'url';

const dist = resolve('dist');
const { render, routes } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const css = '<style id="pre-css">.pre-d{display:none}@media (min-width:900px){.pre-m{display:none}.pre-d{display:block}}</style>';
// Sceglie subito la versione giusta (telefono/computer) prima che la pagina venga disegnata.
const pick = '<script>(function(){var r=document.getElementById("root"),m=innerWidth<900,x=r.querySelector(m?".pre-d":".pre-m");if(x)x.remove();var w=r.querySelector(m?".pre-m":".pre-d");if(w){w.querySelectorAll("img[data-psrc]").forEach(function(i){i.setAttribute("src",i.getAttribute("data-psrc"));i.removeAttribute("data-psrc")});while(w.firstChild)r.insertBefore(w.firstChild,w);w.remove()}})()</script>';
// Le immagini partono solo per la versione scelta (niente doppio download telefono+computer).
const defer = (h) => h.replace(/<link rel="preload" as="image"[^>]*>/g, '').replace(/<img([^>]*?) src="/g, '<img$1 data-psrc="');
// Pagine servizio con layout responsive in CSS: basta una sola versione.
const SINGLE = new Set(['/noleggio-autogru-trento', '/trasporti-eccezionali-trentino', '/trasporto-gru-edili', '/logistica-industriale', '/de/autokranvermietung-trient', '/de/schwertransporte-trentino', '/de/baukran-transport-montage', '/de/industrielogistik']);
let n = 0;
for (const url of Object.keys(routes)) {
  const file = url === '/' ? resolve(dist, 'index.html') : resolve(dist, url.slice(1) + '.html');
  if (!existsSync(file)) { console.warn('manca', file); continue; }
  let html = readFileSync(file, 'utf8');
  if (!html.includes('<div id="root"></div>')) { console.warn('root non vuoto', file); continue; }
  if (SINGLE.has(url)) {
    // Pagine servizio: layout solo in CSS, quindi una sola copia (un solo H1 per Google).
    html = html.replace('<div id="root"></div>', `<div id="root" data-pre>${render(url, false)}</div>`);
  } else {
    const m = defer(render(url, true));
    const d = defer(render(url, false));
    html = html.replace('<div id="root"></div>', `<div id="root" data-pre><div class="pre-m">${m}</div><div class="pre-d">${d}</div></div>${pick}`);
    html = html.replace('</head>', css + '</head>');
  }
  writeFileSync(file, html);
  n++;
}
console.log(`Pre-rendering completato per ${n} pagine`);

// Pre-rendering: scrive l'HTML già pronto di ogni pagina dentro i file in dist/,
// in versione telefono e computer per la home; una sola versione per le pagine servizio.
// Il browser mostra subito la pagina; poi React la riprende.
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { pathToFileURL } from 'url';

const dist = resolve('dist');
const { render, routes, LANDING_PAGES } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const css = '<style id="pre-css">.pre-d{display:none}@media (min-width:900px){.pre-m{display:none}.pre-d{display:block}}</style>';
// Sceglie subito la versione giusta (telefono/computer) prima che la pagina venga disegnata.
const pick = '<script>(function(){var r=document.getElementById("root"),m=innerWidth<900,x=r.querySelector(m?".pre-d":".pre-m");if(x)x.remove();var w=r.querySelector(m?".pre-m":".pre-d");if(w){w.querySelectorAll("img[data-psrc]").forEach(function(i){i.setAttribute("src",i.getAttribute("data-psrc"));i.removeAttribute("data-psrc")});while(w.firstChild)r.insertBefore(w.firstChild,w);w.remove()}})()</script>';
// Le immagini partono solo per la versione scelta (niente doppio download telefono+computer).
const defer = (h) => h.replace(/<link rel="preload" as="image"[^>]*>/g, '').replace(/<img([^>]*?) src="/g, '<img$1 data-psrc="');
// Pagine servizio con layout responsive in CSS: basta una sola versione.
const SINGLE = new Set(['/noleggio-autogru-trento', '/trasporti-eccezionali-trentino', '/trasporto-gru-edili', '/logistica-industriale', '/de/autokranvermietung-trient', '/de/schwertransporte-trentino', '/de/baukran-transport-montage', '/de/industrielogistik']);
// Comportamenti delle pagine servizio senza React: menu mobile, tracciamento chiamate/WhatsApp
// (stessi eventi di src/tracking.ts) e invio del modulo allo stesso Formspree.
const LANDING_JS = "(function(){var r=document.querySelector('.np');if(!r)return;var F='https://formspree.io/f/xnjowlpd';function m(){return r.querySelector('.mmenu')}r.addEventListener('click',function(e){var t=e.target;if(t.closest('.burger')){m().hidden=false;return}if(t.closest('.mclose')){m().hidden=true;return}var a=t.closest('a');if(!a)return;if(a.closest('.mmenu'))m().hidden=true;var k=a.getAttribute('data-track');if(k&&typeof window.gtag==='function')window.gtag('event',k)});r.addEventListener('submit',function(e){var f=e.target;if(!f.classList||!f.classList.contains('form'))return;e.preventDefault();if(!f.reportValidity())return;var b=f.querySelector('button[type=submit]'),er=f.querySelector('.form-err');if(b)b.disabled=true;if(er)er.hidden=true;fetch(F,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(x){if(!x.ok)throw new Error(x.status);f.classList.add('sent')}).catch(function(){if(er)er.hidden=false}).then(function(){if(b)b.disabled=false})})})();";
let n = 0;
for (const url of Object.keys(routes)) {
  const file = url === '/' ? resolve(dist, 'index.html') : resolve(dist, url.slice(1) + '.html');
  if (!existsSync(file)) { console.warn('manca', file); continue; }
  let html = readFileSync(file, 'utf8');
  if (!html.includes('<div id="root"></div>')) { console.warn('root non vuoto', file); continue; }
  if (SINGLE.has(url)) {
    // Pagine servizio: HTML statico, una sola copia (un solo H1 per Google) e niente app React:
    // menu, modulo e tracciamento li gestisce un piccolo script qui sotto. Pagina molto più leggera.
    const p = LANDING_PAGES[url];
    const ld = { '@context': 'https://schema.org', '@type': 'Service', serviceType: p.serviceName, description: p.serviceDescription,
      provider: { '@type': 'LocalBusiness', name: 'Nardin Autotrasporti s.n.c.', telephone: '+390461990268',
        address: { '@type': 'PostalAddress', streetAddress: 'Via Aeroporto, 31', addressLocality: 'Trento', postalCode: '38121', addressRegion: 'TN', addressCountry: 'IT' } },
      areaServed: ['Trentino-Alto Adige', 'Veneto', 'Lombardia'] };
    html = html
      .replace(/\s*<script type="module"[^>]*src="\/assets\/[^"]*"[^>]*><\/script>/g, '')
      .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
      .replace('<div id="root"></div>', `<div id="root">${render(url, false)}</div><script>${LANDING_JS}</script>`)
      .replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`);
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

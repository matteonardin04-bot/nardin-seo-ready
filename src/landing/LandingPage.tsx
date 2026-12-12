// Pagine servizio (IT + DE) ottimizzate per Google Ads.
// L'HTML di ogni pagina sta in src/landing/html/ ed è generato da un unico modello,
// così le 8 pagine restano coerenti. Qui si aggiungono solo meta tag, tracciamento,
// menu mobile e invio del modulo a Formspree (lo stesso modulo usato dal resto del sito).
import { useEffect, useRef } from 'react';
import { Head } from '../shared';
import { trackPhoneClick, trackWhatsAppClick } from '../tracking';
import './landing.css';
import aut from './html/aut.html?raw';
import te from './html/te.html?raw';
import gru from './html/gru.html?raw';
import log from './html/log.html?raw';
import daut from './html/daut.html?raw';
import dte from './html/dte.html?raw';
import dgru from './html/dgru.html?raw';
import dlog from './html/dlog.html?raw';

const FORMSPREE = 'https://formspree.io/f/xnjowlpd';

type Page = { html: string; title: string; description: string; serviceName: string; serviceDescription: string };

export const LANDING_PAGES: Record<string, Page> = {
  '/noleggio-autogru-trento': {
    html: aut,
    title: 'Noleggio Autogrù con Operatore a Trento | Effer e Hiab fino a 95 t/m — Nardin',
    description: 'Noleggio autogrù con operatore a Trento e in tutto il Trentino. Effer e Hiab fino a 95 t/m per montaggi industriali, carpenteria metallica e spazi stretti. Preventivo gratuito in 24 ore.',
    serviceName: 'Noleggio autogrù con operatore',
    serviceDescription: 'Noleggio di autogrù Effer e Hiab fino a 95 t/m con operatore a Trento e in Trentino.',
  },
  '/trasporti-eccezionali-trentino': {
    html: te,
    title: 'Trasporti Eccezionali Trentino e Nord Italia | Permessi e Scorta Inclusi — Nardin',
    description: 'Trasporti eccezionali in Trentino e Nord Italia: carichi fino a 30 m di lunghezza e 30 t. Permessi e scorta tecnica gestiti da noi, preventivo gratuito in 24 ore.',
    serviceName: 'Trasporti eccezionali',
    serviceDescription: 'Trasporti eccezionali di carichi fuori sagoma con permessi e scorta tecnica inclusi.',
  },
  '/trasporto-gru-edili': {
    html: gru,
    title: 'Trasporto Gru Edili Trento | Smontaggio e Montaggio Gru a Torre — Nardin',
    description: 'Smontaggio, trasporto e rimontaggio di gru a torre di ogni marca a Trento e in Nord Italia, anche in centro storico. Servizio completo, preventivo gratuito in 24 ore.',
    serviceName: 'Trasporto e montaggio gru edili',
    serviceDescription: 'Smontaggio, trasporto e rimontaggio di gru a torre di ogni marca.',
  },
  '/logistica-industriale': {
    html: log,
    title: 'Logistica Industriale Trento | Trasporto e Posizionamento Macchinari — Nardin',
    description: 'Logistica industriale a Trento e in Nord Italia: trasporto e posizionamento di macchinari, impianti, prefabbricati e carpenteria metallica. Preventivo gratuito in 24 ore.',
    serviceName: 'Logistica industriale',
    serviceDescription: 'Trasporto e posizionamento di macchinari pesanti, impianti, prefabbricati e carpenteria metallica.',
  },
  '/de/autokranvermietung-trient': {
    html: daut,
    title: 'Autokranvermietung mit Kranführer in Trient | Effer und Hiab bis 95 mt — Nardin',
    description: 'Autokranvermietung mit Kranführer in Trient und im ganzen Trentino. Effer und Hiab bis 95 mt für Industriemontagen, Stahlbau und enge Platzverhältnisse. Kostenloses Angebot in 24 Std.',
    serviceName: 'Autokranvermietung mit Kranführer',
    serviceDescription: 'Vermietung von Effer- und Hiab-Autokranen bis 95 mt mit Kranführer in Trient und im Trentino.',
  },
  '/de/schwertransporte-trentino': {
    html: dte,
    title: 'Schwertransporte Trentino und Norditalien | Genehmigungen und Begleitung inklusive — Nardin',
    description: 'Schwertransporte im Trentino und in Norditalien: Ladungen bis 30 m Länge und 30 t. Genehmigungen und Begleitfahrzeuge übernehmen wir, kostenloses Angebot in 24 Std.',
    serviceName: 'Schwertransporte',
    serviceDescription: 'Schwertransporte übergroßer Ladungen mit Genehmigungen und Begleitfahrzeugen inklusive.',
  },
  '/de/baukran-transport-montage': {
    html: dgru,
    title: 'Baukran-Transport Trient | Demontage und Montage von Turmdrehkranen — Nardin',
    description: 'Demontage, Transport und Wiedermontage von Turmdrehkranen aller Marken in Trient und Norditalien, auch in der Altstadt. Komplettservice, kostenloses Angebot in 24 Std.',
    serviceName: 'Baukran-Transport und Montage',
    serviceDescription: 'Demontage, Transport und Wiedermontage von Turmdrehkranen aller Marken.',
  },
  '/de/industrielogistik': {
    html: dlog,
    title: 'Industrielogistik Trient | Maschinentransport und Positionierung — Nardin',
    description: 'Industrielogistik in Trient und Norditalien: Transport und Positionierung von Maschinen, Anlagen, Fertigteilen und Stahlbau. Kostenloses Angebot in 24 Std.',
    serviceName: 'Industrielogistik',
    serviceDescription: 'Transport und Positionierung von Schwermaschinen, Anlagen, Fertigteilen und Stahlbau.',
  },
};

export default function LandingPage({ path }: { path: string }) {
  const page = LANDING_PAGES[path];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const menu = () => el.querySelector<HTMLElement>('.mmenu');

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('.burger')) { const m = menu(); if (m) m.hidden = false; return; }
      if (t.closest('.mclose')) { const m = menu(); if (m) m.hidden = true; return; }
      const a = t.closest('a');
      if (!a) return;
      if (a.closest('.mmenu')) { const m = menu(); if (m) m.hidden = true; }
      const track = a.getAttribute('data-track');
      if (track === 'phone_click') trackPhoneClick();
      else if (track === 'whatsapp_click') trackWhatsAppClick();
    };

    const onSubmit = async (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!form.classList.contains('form')) return;
      e.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const error = form.querySelector<HTMLElement>('.form-err');
      if (button) button.disabled = true;
      if (error) error.hidden = true;
      try {
        const res = await fetch(FORMSPREE, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.classList.add('sent');
      } catch {
        if (error) error.hidden = false;
      } finally {
        if (button) button.disabled = false;
      }
    };

    el.addEventListener('click', onClick);
    el.addEventListener('submit', onSubmit);
    return () => {
      el.removeEventListener('click', onClick);
      el.removeEventListener('submit', onSubmit);
    };
  }, [path]);

  return (
    <>
      <Head title={page.title} description={page.description} path={path} serviceName={page.serviceName} serviceDescription={page.serviceDescription} />
      <div className="np" ref={ref} dangerouslySetInnerHTML={{ __html: page.html }} />
    </>
  );
}

import { isMobileNow } from '../isMobileNow';
import React, { useState, useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Link } from 'react-router-dom';
import CarouselDots from '../CarouselDots';
import LazyImg from '../LazyImg';
import LangSwitch from '../LangSwitch';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function trackPhoneClick() {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'phone_click');
  }
}

function trackWhatsAppClick() {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click');
  }
}

const fleetData = [
  // GRU
  { id: 'g1', name: 'EFFER 955 6S + JIB 6S', cat: 'Gru', cap: 'Fino a 95 t/m — Sbraccio oltre 30 m', img: '/images/gru-1.webp', desc: 'La nostra gru di punta: fino a 95 t/m, momento di sollevamento 734 kNm. Portata massima 24 t, sbraccio idraulico 16 m che con il Jib 6S supera i 30 m. Sistema PROGRESS 2.0. Per sollevamenti industriali pesanti dove altri mezzi non arrivano.' },
  { id: 'g2', name: 'EFFER 685', cat: 'Gru', cap: 'Portata max 16 t — Sbraccio 30 m', img: '/images/gru-2.webp', desc: 'Portata massima 16 t, sbraccio fino a 30 m con Jib, controllo PROGRESS. Riferimento per cantieri edili complessi e montaggi di carpenteria metallica.' },
  { id: 'g3', name: 'HIAB IQ 708', cat: 'Gru', cap: 'Classe 60 t/m — Portata 20 t', img: '/images/gru-3.webp', desc: 'Gru di nuova generazione in classe 60 t/m, con portata massima 20 t e 7 sfili. Ideale per montaggi industriali complessi e movimenti di precisione.' },
  { id: 'g4', name: 'EFFER 525 6S + JIB 6S', cat: 'Gru', cap: 'Portata 14,5 t — Jib fino a 29 m', img: '/images/gru-4.webp', desc: 'Portata massima 14,5 t, momento 446 kNm, sbraccio fino a 29 m con il Jib 6S mantenendo agilità di manovra. La scelta per cantieri in spazi angusti e zone alpine difficili.' },
  { id: 'g5', name: 'EFFER 375', cat: 'Gru', cap: 'Circa 10,5 t — Sbraccio 16,8 m', img: '/images/gru-5.webp', desc: 'La più agile della flotta: portata circa 10,5 t, sbraccio idraulico 16,8 m, 6 sfili. Compatta e veloce da posizionare, ideale per interventi rapidi in centri urbani e cantieri con accesso limitato.' },
  // CAMION
  { id: 'c1', name: 'SCANIA R770 4 ASSI', cat: 'Camion', cap: '770 CV — V8', img: '/images/camion-1.webp', desc: 'Motrice di punta della flotta. 770 CV V8, 4 assi per i carichi più impegnativi. Abbinata alla gru Effer 955 per i sollevamenti più pesanti.' },
  { id: 'c2', name: 'SCANIA R730 4 ASSI', cat: 'Camion', cap: '730 CV — V8', img: '/images/camion-2.webp', desc: 'Potenza V8 da 730 CV su 4 assi. Abbinata alla gru Effer 685 per cantieri edili complessi e montaggi di carpenteria metallica.' },
  { id: 'c3', name: 'SCANIA R660 4 ASSI', cat: 'Camion', cap: '660 CV — 4 Assi', img: '/images/camion-3.webp', desc: 'Motrice robusta a 4 assi abbinata alla Hiab IQ 708. Potenza e stabilità per i lavori più impegnativi in tutto il Nord Italia.' },
  { id: 'c4', name: 'VOLVO FH650 3 ASSI', cat: 'Camion', cap: '650 CV — 3 Assi', img: '/images/camion-4.webp', desc: 'Trattore Volvo FH650 3 assi abbinato alla gru Effer 525. Equilibrio perfetto tra potenza, capacità di carico e agilità di manovra.' },
  { id: 'c5', name: 'MERCEDES 2 ASSI', cat: 'Camion', cap: 'Agile — Centri urbani', img: '/images/camion-5.webp', desc: 'Motrice compatta a 2 assi abbinata alla Effer 375. Veloce da posizionare, ideale per interventi in centri urbani e cantieri con accesso limitato.' },
  { id: 'c6', name: 'SCANIA S520 2 ASSI', cat: 'Camion', cap: '520 CV V8 — Trattore stradale', img: '/images/camion-6.webp', desc: 'Trattore stradale V8 da 520 CV dedicato al traino di semirimorchi ribassati per trasporti eccezionali su tutto il territorio nazionale.' },
  { id: 'c7', name: 'SCANIA R560 2 ASSI', cat: 'Camion', cap: '560 CV V8 — Trattore stradale', img: '/images/camion-7.webp', desc: 'Trattore stradale V8 da 560 CV per trasporti a lungo raggio e logistica pesante. Potenza e affidabilità per ogni missione.' },
  // RIMORCHI
  { id: 'r1', name: "PIANALE COLLO D'OCA 3 ASSI", cat: 'Rimorchi', cap: '3 Assi — Rampe idrauliche', img: '/images/rimorchio-1.webp', desc: "Pianale ribassato a 3 assi con rampe idrauliche per il carico di mezzi d'opera e macchinari industriali. Ideale per escavatori, pale e attrezzature da cantiere." },
  { id: 'r2', name: "PIANALE COLLO D'OCA 4 ASSI", cat: 'Rimorchi', cap: '4 Assi — Carichi pesanti', img: '', desc: 'Pianale ribassato a 4 assi con rampe idrauliche per carichi pesanti e fuori norma. Massima capacità di carico per macchinari industriali di grandi dimensioni.' },
  { id: 'r3', name: 'PIANALE CON SPONDE 3 ASSI', cat: 'Rimorchi', cap: '3 Assi — Sponde ribaltabili', img: '/images/rimorchio-3.webp', desc: 'Pianale a 3 assi con sponde ribaltabili. Versatile per il trasporto di materiali sfusi, prefabbricati e carichi che richiedono contenimento laterale.' },
  { id: 'r4', name: 'CULLA RIBASSATA 3 ASSI', cat: 'Rimorchi', cap: 'Piano ultra-ribassato', img: '/images/rimorchio-4.webp', desc: 'Semirimorchio a culla ribassata su 3 assi per carichi con altezza elevata. La soluzione ideale per macchine agricole, operatrici e macchinari fuori sagoma in altezza.' },
  { id: 'r8', name: 'RIMORCHIO CON SPONDE 3 ASSI', cat: 'Rimorchi', cap: '3 Assi — Sponde in alluminio', img: '/images/rimorchio-8.webp', desc: 'Rimorchio a timone Schwarzmüller a 3 assi con sponde ribaltabili in alluminio. Ideale per materiali da cantiere, prefabbricati e carichi da contenere lateralmente: agganciato alla motrice aumenta la capacità di carico di ogni viaggio.' },
  { id: 'r9', name: 'RIMORCHIO PIANALE CON RAMPE 3 ASSI', cat: 'Rimorchi', cap: '3 Assi — Rampe di carico', img: '/images/rimorchio-9.webp', desc: 'Rimorchio a timone FGM a 3 assi con pianale e rampe di carico. Per mini-escavatori, piattaforme aeree e macchine da cantiere che salgono a bordo in autonomia, senza bisogno della gru.' },
  { id: 'r6', name: 'PIANALE CORTO CON SPONDE 2 ASSI', cat: 'Rimorchi', cap: '2 Assi — Compatto e agile', img: '/images/rimorchio-6.webp', desc: 'Pianale corto a 2 assi con sponde ribaltabili. Compatto e manovrabile, ideale per trasporti in centri urbani e cantieri con accesso limitato.' },
  { id: 'r7', name: 'PIANALE ALLUNGABILE CON SPONDE 3 ASSI', cat: 'Rimorchi', cap: '3 Assi — Lunghezza variabile', img: '', desc: 'Pianale allungabile a 3 assi con sponde per travi, carpenteria metallica e carichi longitudinali eccezionali. La lunghezza variabile si adatta a ogni esigenza.' },
];

const categories = ['Gru', 'Camion', 'Rimorchi'];

const clienti = [
  { nome: 'MAK Costruzioni', logo: 'mak' },
  { nome: 'Gruppo E-Mac', logo: 'emac' },
  { nome: 'Tecnoedil Noleggi', logo: 'tecnoedil' },
  { nome: 'Geobau', logo: 'geobau' },
  { nome: 'Tama Aernova', logo: 'tama' },
  { nome: 'Filtersystem', logo: 'filtersystem' },
  { nome: 'Micron', logo: 'micron' },
  { nome: 'Tecnoperforazioni', logo: 'tecnoperforazioni' },
  { nome: 'Edil Nicoletti', logo: 'edilnicoletti' },
  { nome: 'L.E.G.O. / Legoprint', logo: 'lego' },
  { nome: 'Edil Blu', logo: 'edilblu' },
  { nome: 'Carpenteria Altipiani', logo: 'altipiani' },
  { nome: 'GND Costruzioni Elettriche', logo: 'gnd' },
  { nome: 'Frantumazione Porfidi 2000', logo: 'porfidi' },
  { nome: 'Mitter Strutture in Legno', logo: 'mitter' },
  { nome: 'Libardoni Costruzioni', logo: 'libardoni' },
];

const testimonials = [
  { name: 'Andrea M.', comp: 'Mak Costruzioni', logo: 'mak', text: 'Collaboriamo con Nardin per i sollevamenti più delicati. Ineguagliabili.', spec: 'Sollevamenti Speciali' },
  { name: 'Giuseppe B.', comp: 'E-Mac / GB Manci', logo: 'emac', text: 'Esperti assoluti nel trasporto di gru a torre. Logistica impeccabile.', spec: 'Trasporto Gru' },
  { name: 'Luca T.', comp: 'Tecnoedil', logo: 'tecnoedil', text: 'Professionalità e mezzi sempre al top. Un riferimento a Trento.', spec: 'Trasporto Gru' },
  { name: 'Hans G.', comp: 'Geobau', logo: 'geobau', text: 'Unica scelta possibile per contesti alpini difficili.', spec: 'Trasporto Sonde' },
];

const projects = [
  { id: 'p1', title: 'Sollevamento Strutture Cemento', cat: 'Cantieristica', img: '/images/progetto-1.webp' },
  { id: 'p2', title: 'Logistica Vigneti Eroici', cat: 'Agricoltura', img: '/images/progetto-2.webp' },
  { id: 'p3', title: 'Movimentazione Gru Potain', cat: 'Trasporti Speciali', img: '/images/progetto-3.webp' },
];

const caseStudies = [
  {
    title: 'Montaggio Gru Edile Terex FC6.24H',
    sub: 'Centro storico — Gru a rotazione in alto',
    desc: 'Montaggio di gru a torre Terex FC6.24 a rotazione in alto per cantiere in centro storico. Altezza di lavoro 18 m, braccio da 24 m. Soluzione studiata per spazi urbani ristretti dove le gru tradizionali non possono operare.',
    tags: ['Terex FC6.24', 'Altezza 18 m — Braccio 24 m', 'Centro storico'],
    img: '/images/progetto-1.webp',
  },
  {
    title: 'Montaggio Impianto Lavorazione Legname',
    sub: 'Montaggio industriale in combinata',
    desc: 'Installazione di impianto per lavorazione legname da 8 tonnellate con impiego simultaneo di due autogrù in combinata. La doppia gru si è resa necessaria per gestire le dimensioni e l\'altezza dell\'impianto in sicurezza.',
    tags: ['Doppia gru in combinata', '8 tonnellate', 'Montaggio industriale'],
    img: '/images/progetto-2.webp',
  },
  {
    title: 'Trasporto Eccezionale — Paratoie La Spezia',
    sub: 'Bacino di contenimento — La Spezia',
    desc: 'Trasporto di paratoie metalliche da 20 metri di lunghezza destinate a un bacino di contenimento a La Spezia. Gestione completa di permessi eccezionali, scorta tecnica e logistica su percorso nazionale.',
    tags: ['Trasporto Eccezionale', '20 m lunghezza', 'La Spezia'],
    img: '/images/progetto-3.webp',
  },
];

const faqs = [
  { q: 'In quali zone operate?', a: 'Operiamo in tutto il Trentino-Alto Adige, Veneto e Lombardia. Per lavori urgenti siamo disponibili in tutta l\'Italia del Nord.' },
  { q: 'Gestite i permessi per i trasporti eccezionali?', a: 'Sì, gestiamo internamente tutte le autorizzazioni necessarie, incluse scorta tecnica e permessi speciali.' },
  { q: 'Avete copertura assicurativa?', a: 'Sì, operiamo con assicurazione vettoriale All-Risks su tutti i lavori.' },
  { q: 'Quanto tempo ci vuole per un preventivo?', a: 'Rispondiamo entro 24 ore in orario lavorativo. Per urgenze siamo raggiungibili H24 al +39 348 4420285.' },
  { q: 'Operate anche nel weekend o per emergenze?', a: 'Sì, per interventi urgenti siamo disponibili H24 tramite WhatsApp al +39 348 4420285.' },
];

const S = {
  orange: '#C2410C',
  black: '#FFFFFF',
  dark: '#F4F5F7',
  border: '#E3E5E8',
  text: '#15171A',
  muted: '#3F4246',
  gray: '#565A60',
  bebas: "'Bebas Neue', sans-serif",
  inter: "'Inter', sans-serif",
};

const inp = (extra = {}) => ({
  width: '100%',
  background: S.black,
  border: `1px solid ${S.border}`,
  color: S.text,
  padding: '12px 14px',
  fontSize: 16,
  outline: 'none',
  fontFamily: S.inter,
  ...extra,
});

export default function Home() {
  const [tab, setTab] = useState('Gru');
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(isMobileNow);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalId, setModalId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [state, handleSubmit] = useForm('xnjowlpd');

  useEffect(() => {
    const checkMobile = () => setMobile(window.innerWidth < 900);
    const checkScroll = () => setScrolled(window.scrollY > 50);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    window.addEventListener('scroll', checkScroll);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const openMenu = () => { setMenuOpen(true); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { setMenuOpen(false); document.body.style.overflow = 'unset'; };

  const fleet = fleetData.filter(m => m.cat === tab);
  const modal = fleetData.find(m => m.id === modalId);

  return (
    <div style={{ fontFamily: S.inter, background: S.black, color: S.text, overflowX: 'hidden' }}>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-33.333%); } }
        #ticker { animation: ticker 26s linear infinite; display: flex; white-space: nowrap; align-items: center; }
        @keyframes logos { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        #logos { animation: logos 80s linear infinite; display: flex; width: max-content; align-items: center; }
        #logos-wrap:hover #logos { animation-play-state: paused; }
        @media (max-width: 899px) { #ticker { animation-duration: 13s; } #logos { animation-duration: 57s; } }
        @media (prefers-reduced-motion: reduce) { #ticker, #logos { animation: none; } }
        input:focus, textarea:focus, select:focus { border-color: #EA580C !important; }
        @media (max-width: 899px) { .mobile-cta-bar { display: flex !important; } body { padding-bottom: 64px; } }
      `}</style>

      {/* FLEET MODAL */}
      {modal && (
        <div onClick={() => setModalId(null)} style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(22,24,27,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: S.dark, border: `1px solid ${S.border}`, maxWidth: 680, width: '100%', overflow: 'hidden' }}>
            <div style={{ aspectRatio: '4 / 3', maxHeight: '48vh', width: '100%', overflow: 'hidden', position: 'relative' }}>
              {modal.img ? <img src={modal.img} alt={modal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ECEEF1', color: S.gray, fontSize: 14, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Foto in arrivo</div>}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
              <button onClick={() => setModalId(null)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.7)', border: `1px solid ${S.border}`, color: S.text, width: 36, height: 36, cursor: 'pointer', fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
              <span style={{ position: 'absolute', bottom: 16, left: 20, background: S.orange, color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', padding: '3px 10px', textTransform: 'uppercase' }}>{modal.cat}</span>
            </div>
            <div style={{ padding: '24px 28px 28px' }}>
              <div style={{ fontFamily: S.bebas, fontSize: 30, letterSpacing: '0.05em', color: S.text, marginBottom: 8 }}>{modal.name}</div>
              <div style={{ display: 'inline-block', background: S.border, padding: '4px 12px', marginBottom: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: '#9A3412', textTransform: 'uppercase' }}>{modal.cap}</span>
              </div>
              <p style={{ color: S.muted, fontSize: mobile ? 15 : 16, lineHeight: mobile ? 1.55 : 1.65, marginBottom: 20 }}>{modal.desc}</p>
              <button onClick={() => { setModalId(null); go('contatti'); }} style={{ width: '100%', background: S.orange, color: '#fff', border: 'none', padding: 14, cursor: 'pointer', fontWeight: 700, fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                RICHIEDI PREVENTIVO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 150, background: S.black, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '64px 20px 32px', overflowY: 'auto' }}>
          <button onClick={closeMenu} aria-label="Chiudi menu" style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: S.text, fontSize: 28, cursor: 'pointer' }}>×</button>
          {[
            { to: '/', label: 'Home' },
            { to: '/noleggio-autogru-trento', label: 'Noleggio Autogrù' },
            { to: '/trasporti-eccezionali-trentino', label: 'Trasporti Eccezionali' },
            { to: '/trasporto-gru-edili', label: 'Gru Edili' },
            { to: '/logistica-industriale', label: 'Logistica' },
          ].map(item => (
            <Link key={item.to} to={item.to} onClick={closeMenu} style={{ color: S.text, textDecoration: 'none', cursor: 'pointer', fontFamily: S.bebas, fontSize: 'clamp(24px, 7.5vw, 34px)', lineHeight: 1.1, letterSpacing: '0.08em', textAlign: 'center', textTransform: 'uppercase' }}>
              {item.label}
            </Link>
          ))}
          <LangSwitch big />
          <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ background: S.orange, color: '#fff', padding: '12px 32px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 8 }}>CHIAMA ORA</a>
        </div>
      )}

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', borderBottom: `1px solid ${S.border}`, padding: scrolled ? '10px 0' : '18px 0', transition: 'all 0.3s' }}>
        <div style={{ maxWidth: mobile ? 1280 : 1520, margin: '0 auto', padding: mobile ? '0 14px' : '0 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 48 }}>
          <Link to="/" style={{ cursor: 'pointer' }}>
            <img src="/images/logo-nardin-new.webp" alt="Nardin Autotrasporti e Sollevamenti" width={242} height={72} style={{ height: mobile ? 34 : 64, width: 'auto', objectFit: 'contain' }} onError={e => { e.currentTarget.style.display = 'none'; }} />
          </Link>
          {!mobile && (
            <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/noleggio-autogru-trento', label: 'Noleggio Autogrù' },
                { to: '/trasporti-eccezionali-trentino', label: 'Trasporti Eccezionali' },
                { to: '/trasporto-gru-edili', label: 'Gru Edili' },
                { to: '/logistica-industriale', label: 'Logistica' },
              ].map(item => (
                <Link key={item.to} to={item.to} style={{ color: S.gray, textDecoration: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.text)}
                  onMouseLeave={e => (e.currentTarget.style.color = S.gray)}
                >{item.label}</Link>
              ))}
              <LangSwitch />
              <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ background: S.orange, color: '#fff', padding: '9px 18px', textDecoration: 'none', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>CHIAMA ORA</a>
            </div>
          )}
          {mobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <LangSwitch />
              <button onClick={openMenu} aria-label="Apri menu" aria-expanded={menuOpen} style={{ background: 'none', border: `1px solid ${S.border}`, color: S.text, width: 36, height: 36, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
              </button>
            </div>
          )}
        </div>
      </nav>

      <main>
      {/* HERO */}
      <section id="home" style={{ position: 'relative', minHeight: mobile ? 'auto' : '100vh', display: mobile ? 'block' : 'flex', alignItems: 'flex-end', paddingTop: mobile ? 73 : 0, paddingBottom: mobile ? 32 : 80, overflow: 'hidden' }}>
        <div style={mobile ? { position: 'relative', height: '34svh', marginBottom: -40 } : { position: 'absolute', inset: 0 }}>
          <img src={mobile ? "/images/hero-m.webp" : "/images/hero.webp"} fetchPriority="high" alt="Nardin Autotrasporti — Sollevamenti industriali e trasporti speciali Trento" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: mobile ? '22% 60%' : 'center', opacity: 1 }} />
          <div style={{ position: 'absolute', inset: 0, background: mobile ? 'linear-gradient(to bottom, rgba(255,255,255,0) 55%, #FFFFFF 100%)' : 'linear-gradient(100deg, #FFFFFF 44%, rgba(255,255,255,0.85) 60%, rgba(255,255,255,0) 84%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #FFFFFF 4%, transparent 30%)' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px', width: '100%' }}>
          <div style={{ maxWidth: 720 }}>
            <h1 style={{ fontFamily: S.bebas, fontSize: mobile ? 40 : 'clamp(46px, 6.5vw, 100px)', lineHeight: 0.93, letterSpacing: '0.02em', marginBottom: mobile ? 16 : 24, color: S.text }}>
              SOLLEVAMENTI<br />
              <span style={{ color: S.orange }}>INDUSTRIALI</span><br />
              E TRASPORTI SPECIALI
            </h1>
            <p style={{ fontSize: mobile ? 15 : 'clamp(17px, 1.6vw, 20px)', color: S.muted, maxWidth: 540, lineHeight: mobile ? 1.55 : 1.65, marginBottom: mobile ? 24 : 40 }}>
              Autogrù Effer fino a 95 t/m, flotta proprietaria, permessi inclusi. Operativi a Trento e in tutto il Nord Italia dal 1980.
            </p>
            <div style={mobile ? { display: 'grid', gridTemplateColumns: '1fr', gap: 12 } : { display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={() => go('contatti')} style={{ background: S.orange, color: '#fff', border: 'none', padding: mobile ? '0 12px' : '16px 36px', height: mobile ? 52 : 'auto', cursor: 'pointer', fontSize: mobile ? 13 : 13, fontWeight: 700, letterSpacing: mobile ? '0.1em' : '0.2em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#9A3412')}
                onMouseLeave={e => (e.currentTarget.style.background = S.orange)}
              >RICHIEDI PREVENTIVO GRATUITO</button>
              <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ background: '#FFFFFF', color: S.text, border: `1px solid ${S.border}`, padding: mobile ? '0 12px' : '16px 36px', height: mobile ? 52 : 'auto', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: mobile ? '0.1em' : '0.2em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = S.orange)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = S.border)}
              >CHIAMA ORA: 0461 990268</a>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER con dati */}
      <div style={{ background: S.orange, overflow: 'hidden', padding: mobile ? '9px 0' : '11px 0' }}>
        <div id="ticker" aria-label="40+ anni di esperienza, 95 t/m portata massima, H24 pronto intervento, 16+ mezzi in flotta">
          {[0, 1, 2].flatMap(k => [
            { n: '40+', l: 'Anni di esperienza' }, { l: 'Noleggio autogrù Trento' },
            { n: '95', l: 't/m portata massima' }, { l: 'Trasporti eccezionali' },
            { n: 'H24', l: 'Pronto intervento' }, { l: 'Permessi inclusi' },
            { n: '16+', l: 'Mezzi in flotta' }, { l: 'Nord Italia' },
          ].map((it, i) => (
            <span key={k + '-' + i} aria-hidden={k > 0} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: mobile ? '0 18px' : '0 28px', color: '#fff' }}>
              <span style={{ fontSize: mobile ? 12 : 13, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{it.n ? it.n + ' ' : ''}{it.l}</span>
              <span style={{ opacity: 0.5, marginLeft: mobile ? 8 : 18 }}>◆</span>
            </span>
          )))}
        </div>
      </div>

      {/* CLIENTI */}
      <section style={{ padding: mobile ? '22px 0 28px' : '34px 0 44px', background: S.black, borderBottom: `1px solid ${S.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, margin: mobile ? '0 0 22px' : '0 0 34px', padding: '0 20px' }}>
          <span style={{ width: mobile ? 28 : 56, height: 2, background: S.orange, flexShrink: 0 }} />
          <p style={{ fontFamily: S.bebas, fontSize: mobile ? 24 : 36, fontWeight: 400, lineHeight: 1, whiteSpace: 'nowrap', letterSpacing: '0.08em', color: S.text, textTransform: 'uppercase', textAlign: 'center' }}>Lavorano con noi</p>
          <span style={{ width: mobile ? 28 : 56, height: 2, background: S.orange, flexShrink: 0 }} />
        </div>
        <div id="logos-wrap" style={{ overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)' }}>
          <div id="logos">
            {[0, 1].flatMap(k => clienti.map((c, i) => (
              <div key={k + '-' + i} aria-hidden={k > 0} style={{ flex: '0 0 auto', height: mobile ? 40 : 56, margin: mobile ? '0 16px' : '0 30px', display: 'flex', alignItems: 'center' }}>
                <img src={`/images/cliente-${c.logo}.webp`} alt={c.nome} loading="lazy" decoding="async" style={{ height: (c.logo === 'geobau' || c.logo === 'mitter') ? '100%' : (mobile ? 34 : 46), width: 'auto', maxWidth: mobile ? 150 : 210, objectFit: 'contain' }} />
              </div>
            )))}
          </div>
        </div>
      </section>

      {/* SERVIZI */}
      <section id="servizi" style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,120px) 0', background: S.dark, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Cosa Facciamo</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: mobile ? 18 : 48 }}>
            I NOSTRI<br /><span style={{ color: S.orange }}>SERVIZI</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 2, background: S.border }}>
            {[
              { n: '01', t: 'Noleggio Autogrù Trento', d: 'Autogrù Effer e Hiab fino a 95 t/m con operatore. Per montaggi industriali, carpenterie metalliche e movimentazioni in spazi angusti.', tags: ['Effer fino a 95 t/m', 'Con Operatore', 'Spazi Angusti'], to: '/noleggio-autogru-trento' },
              { n: '02', t: 'Trasporti Eccezionali', d: 'Gestione completa per carichi fuori sagoma in tutto il Trentino e Nord Italia. Permessi speciali e scorta tecnica inclusi.', tags: ['Carichi Fuori Sagoma', 'Permessi Inclusi', 'Scorta Tecnica'], to: '/trasporti-eccezionali-trentino' },
              { n: '03', t: 'Trasporto Gru Edili', d: 'Smontaggio, trasporto e rimontaggio di gru a torre Potain e similari. Pianificazione logistica completa per cantieri di ogni dimensione.', tags: ['Gru Potain', 'Logistica Cantiere', 'Nord Italia'], to: '/trasporto-gru-edili' },
              { n: '04', t: 'Logistica Industriale', d: 'Movimentazione macchinari pesanti, macchine utensili, prefabbricati e carpenteria metallica. Soluzioni su misura per ogni esigenza.', tags: ['Macchinari Pesanti', 'Prefabbricati', 'Su Misura'], to: '/logistica-industriale' },
            ].map((s, i) => (
              <div key={i} style={{ background: S.black, borderTop: `3px solid ${S.orange}`, padding: mobile ? '16px 16px' : 'clamp(24px,4vw,48px)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: mobile ? 'none' : 'block', fontFamily: S.bebas, fontSize: 56, color: S.orange, lineHeight: 1, marginBottom: 12 }}>{s.n}</div>
                <h3 style={{ fontFamily: S.bebas, fontSize: mobile ? 20 : 'clamp(22px,2.5vw,30px)', color: S.text, marginBottom: mobile ? 8 : 12 }}>{s.t}</h3>
                <p style={{ color: S.gray, fontSize: mobile ? 15 : 16, lineHeight: mobile ? 1.55 : 1.7, marginBottom: mobile ? 16 : 20, flexGrow: mobile ? 0 : 1 }}>{s.d}</p>
                <div style={{ display: mobile ? 'none' : 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {s.tags.map(tag => <span key={tag} style={{ border: `1px solid ${S.border}`, padding: '3px 10px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: S.gray, textTransform: 'uppercase' }}>{tag}</span>)}
                </div>
                <Link to={s.to} style={{ display: 'inline-block', alignSelf: 'flex-start', marginTop: 'auto', background: S.orange, border: `1px solid ${S.orange}`, color: '#fff', padding: '8px 20px', cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#9A3412'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = S.orange; e.currentTarget.style.color = '#fff'; }}
                >SCOPRI IL SERVIZIO →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOTTA */}
      <section id="flotta" style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,120px) 0', background: S.black, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Flotta Proprietaria</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 20 }}>
            <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text }}>
              PARCO<br /><span style={{ color: S.orange }}>MEZZI</span>
            </h2>
            <div style={{ display: 'flex', gap: 2, background: S.border }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setTab(cat)} style={{ background: tab === cat ? S.orange : S.dark, color: tab === cat ? '#fff' : S.gray, border: 'none', padding: '10px 22px', cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'all 0.2s' }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div key={tab} style={mobile ? { display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', gap: 12, background: 'none', margin: '0 -20px', padding: '0 20px 8px', scrollPaddingLeft: 20, scrollbarWidth: 'none' as const } : { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, background: S.border }}>
            {fleet.map(item => (
              <div key={item.id} onClick={() => setModalId(item.id)} style={{ ...(mobile ? { flex: '0 0 84%', scrollSnapAlign: 'start', } : {}), background: S.dark, cursor: 'pointer', overflow: 'hidden' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#F4F5F7')}
                onMouseLeave={e => (e.currentTarget.style.background = S.dark)}
              >
                <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', position: 'relative' }}>
                  {item.img ? (
                    <LazyImg src={item.img} alt={item.name} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                  ) : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ECEEF1', color: S.gray, fontSize: 14, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Foto in arrivo</div>}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }} />
                </div>
                <div style={{ padding: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: '#9A3412', textTransform: 'uppercase', marginBottom: 6 }}>{item.cap}</div>
                  <h3 style={{ fontFamily: S.bebas, fontSize: 18, color: S.text, marginBottom: 6, lineHeight: 1.1 }}>{item.name}</h3>
                  <p style={{ fontSize: 14, color: S.gray, lineHeight: 1.5, marginBottom: 12, ...(mobile ? { display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' } : {}) }}>{item.desc}</p>
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.orange, textTransform: 'uppercase' }}>DETTAGLI →</span>
                </div>
              </div>
            ))}
          </div>
          {mobile && <CarouselDots count={fleet.length} label="Scorri per vedere tutto" />}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,120px) 0', background: S.dark, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Dicono di Noi</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: 40 }}>
            PARTNER DI<br /><span style={{ color: S.orange }}>FIDUCIA</span>
          </h2>
          <div style={mobile ? { display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', gap: 12, background: 'none', margin: '0 -20px', padding: '0 20px 8px', scrollPaddingLeft: 20, scrollbarWidth: 'none' as const } : { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2, background: S.border }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ ...(mobile ? { flex: '0 0 84%', scrollSnapAlign: 'start', } : {}), background: S.black, borderTop: `3px solid ${S.orange}`, padding: 'clamp(20px,3vw,32px)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}><div aria-label="5 stelle su 5" style={{ color: S.orange, fontSize: 18, letterSpacing: 2 }}>★★★★★</div><img src={`/images/cliente-${t.logo}.webp`} alt={t.comp} loading="lazy" style={{ height: 36, maxWidth: 120, objectFit: 'contain' }} /></div>
                <p style={{ color: S.muted, fontSize: 15, lineHeight: mobile ? 1.55 : 1.7, fontStyle: 'italic', flexGrow: 1, marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: S.text, textTransform: 'uppercase', marginBottom: 2 }}>{t.name}</p>
                  <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: S.orange, textTransform: 'uppercase', marginBottom: 8 }}>{t.comp}</p>
                  <span style={{ border: `1px solid ${S.border}`, padding: '3px 9px', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', color: S.gray, textTransform: 'uppercase' }}>{t.spec}</span>
                </div>
              </div>
            ))}
          </div>
          {mobile && <CarouselDots count={testimonials.length} label="Scorri per vedere tutto" />}
        </div>
      </section>

      {/* CASI STUDIO */}
      <section style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,120px) 0', background: S.black, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Casi Reali</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: mobile ? 18 : 48 }}>
            CASI<br /><span style={{ color: S.orange }}>STUDIO</span>
          </h2>
          <div style={mobile ? { display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', gap: 12, background: 'none', margin: '0 -20px', padding: '0 20px 8px', scrollPaddingLeft: 20, scrollbarWidth: 'none' as const } : { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, background: S.border }}>
            {caseStudies.map((c, i) => (
              <div key={i} style={{ ...(mobile ? { flex: '0 0 84%', scrollSnapAlign: 'start', } : {}), background: S.dark, overflow: 'hidden' }}>
                <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                  <LazyImg src={c.img} alt={c.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(30%)', transition: 'transform 0.6s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.filter = 'grayscale(0%)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(30%)'; }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
                </div>
                <div style={{ padding: 24 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: '#9A3412', textTransform: 'uppercase', marginBottom: 6 }}>{c.sub}</p>
                  <h3 style={{ fontFamily: S.bebas, fontSize: 22, color: S.text, marginBottom: 12, letterSpacing: '0.03em' }}>{c.title}</h3>
                  <p style={{ color: S.gray, fontSize: 15, lineHeight: 1.6, marginBottom: 16 }}>{c.desc}</p>
                  <div style={{ display: mobile ? 'none' : 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {c.tags.map(tag => (
                      <span key={tag} style={{ border: `1px solid ${S.border}`, padding: '2px 8px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: S.gray, textTransform: 'uppercase' }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {mobile && <CarouselDots count={caseStudies.length} label="Scorri per vedere tutto" />}
        </div>
      </section>




      {/* COME LAVORIAMO */}
      <section style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,100px) 0', background: S.dark, borderBottom: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Il Nostro Processo</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: mobile ? 18 : 48 }}>
            COME<br /><span style={{ color: S.orange }}>LAVORIAMO</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'minmax(0,1fr)' : 'repeat(4,1fr)', gap: 2, background: S.border }}>
            {[
              { n: '01', title: 'Ci Contatti', desc: 'Telefonata, WhatsApp o form online. Risposta entro 2 ore in orario lavorativo.', icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              ) },
              { n: '02', title: 'Sopralluogo Gratuito', desc: 'Valutiamo il cantiere e le condizioni operative per garantire la soluzione più sicura.', icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              ) },
              { n: '03', title: 'Preventivo in 24h', desc: 'Ricevi un preventivo dettagliato entro 24 ore. Permessi e scorta tecnica già inclusi.', icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M9 16l2 2 4-4"/></svg>
              ) },
              { n: '04', title: 'Intervento in Sicurezza', desc: 'I nostri operatori esperti eseguono il lavoro rispettando tutti gli standard di sicurezza.', icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              ) },
            ].map((step, i) => (
              <div key={i} style={{ background: S.dark, borderTop: `3px solid ${S.orange}`, padding: mobile ? '18px 20px' : 'clamp(24px,3vw,40px)', display: 'flex', flexDirection: 'column', gap: mobile ? 8 : 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {step.icon}
                  <span style={{ fontFamily: S.bebas, fontSize: mobile ? 30 : 48, color: S.orange, lineHeight: 1 }}>{step.n}</span>
                                  </div>
                <h3 style={{ fontFamily: S.bebas, fontSize: 22, color: S.text, letterSpacing: '0.03em' }}>{step.title}</h3>
                <p style={{ color: S.gray, fontSize: mobile ? 14 : 15, lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,100px) 0', background: S.black, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Domande Frequenti</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: mobile ? 18 : 48 }}>
            TUTTO<br /><span style={{ color: S.orange }}>QUELLO CHE SERVE</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, background: S.border }}>
            {faqs.map((f, i) => (
              <div key={i} style={{ background: S.black }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ fontFamily: S.bebas, fontSize: 18, color: S.text, letterSpacing: '0.03em' }}>{f.q}</span>
                  <span style={{ color: '#9A3412', fontSize: 24, fontWeight: 400, flexShrink: 0, marginLeft: 16 }}>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 24px 20px', borderTop: `1px solid ${S.border}` }}>
                    <p style={{ color: S.muted, fontSize: mobile ? 15 : 16, lineHeight: mobile ? 1.55 : 1.7, paddingTop: 16 }}>{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATTI */}
      <section id="contatti" style={{ padding: mobile ? '34px 0' : 'clamp(60px,8vw,120px) 0', background: S.dark, borderTop: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 22, height: 2, background: S.orange }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.3em', color: S.orange, textTransform: 'uppercase' }}>Contattaci</span>
          </div>
          <h2 style={{ fontFamily: S.bebas, fontSize: mobile ? 28 : 'clamp(36px,6vw,72px)', lineHeight: 0.95, color: S.text, marginBottom: 24 }}>
            PREVENTIVO<br /><span style={{ color: S.orange }}>GRATUITO</span>
          </h2>

          {/* TRUST BADGE */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 40, padding: '16px 20px', background: S.dark, border: `1px solid ${S.border}` }}>
            {[
              { label: '★ 5.0 Google', link: 'https://www.google.com/maps/place/Nardin+Autotrasporti' },
              { label: 'Dal 1980', link: null },
              { label: 'H24 Reperibili', link: null },
              { label: 'Permessi Inclusi', link: null },
              { label: 'Assicurazione All-Risks', link: null },
            ].map((b, i) => b.link ? (
              <a key={i} href={b.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: S.orange, textTransform: 'uppercase', textDecoration: 'none', borderRight: i < 4 ? `1px solid ${S.border}` : 'none', paddingRight: 12 }}>{b.label}</a>
            ) : (
              <span key={i} style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: S.gray, textTransform: 'uppercase', borderRight: i < 4 ? `1px solid ${S.border}` : 'none', paddingRight: 12 }}>{b.label}</span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1.6fr', gap: 2, background: S.border }}>
            {/* INFO PANEL */}
            <div style={{ background: S.dark, padding: 'clamp(28px,4vw,52px)', display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Telefono Diretto</p>
                <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ fontFamily: S.bebas, fontSize: 'clamp(24px,3vw,36px)', color: S.text, textDecoration: 'none' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.orange)}
                  onMouseLeave={e => (e.currentTarget.style.color = S.text)}
                >+39 0461 990268</a>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>WhatsApp H24</p>
                <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} target="_blank" rel="noopener noreferrer" style={{ fontFamily: S.bebas, fontSize: 'clamp(20px,2.5vw,30px)', color: S.text, textDecoration: 'none' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#166534')}
                  onMouseLeave={e => (e.currentTarget.style.color = S.text)}
                >+39 348 4420285</a>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Sede Operativa</p>
                <p style={{ color: S.text, fontSize: 17, lineHeight: 1.5 }}>Via Aeroporto, 31<br />38121 Trento (TN)</p>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Email</p>
                <a href="mailto:info@nardinautotrasporti.it" style={{ color: '#9A3412', fontSize: mobile ? 15 : 16, fontWeight: 600, textDecoration: 'none' }}>info@nardinautotrasporti.it</a>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: `1px solid ${S.border}` }}>
                <p style={{ fontSize: 12, color: '#565A60', lineHeight: mobile ? 1.55 : 1.7 }}>
                  Nardin Autotrasporti s.n.c.<br />
                  P.IVA 01762870226<br />
                  Albo Autotrasportatori TN/2053832Z
                </p>
              </div>
            </div>

            {/* FORM */}
            <div style={{ background: S.black, padding: mobile ? '16px 16px' : 'clamp(28px,4vw,52px)', order: mobile ? -1 : 0 }}>
              {state.succeeded ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', gap: 14 }}>
                  <div style={{ fontFamily: S.bebas, fontSize: 72, color: S.orange }}>✓</div>
                  <h3 style={{ fontFamily: S.bebas, fontSize: 32, color: S.text }}>RICHIESTA INVIATA</h3>
                  <p style={{ color: S.muted, fontSize: 17, lineHeight: 1.6 }}>Ti richiamiamo entro 2 ore in orario lavorativo.<br />Per urgenze: <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ color: S.orange, fontWeight: 600, textDecoration: 'none' }}>0461 990268</a></p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 12 }}>
                    <div>
                      <label htmlFor="cf-company" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Ragione Sociale *</label>
                      <input id="cf-company" name="company" type="text" required placeholder="Azienda S.r.l." style={inp()} />
                      <ValidationError prefix="Company" field="company" errors={state.errors} style={{ color: '#EF4444', fontSize: 13, marginTop: 3 }} />
                    </div>
                    <div>
                      <label htmlFor="cf-phone" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Telefono *</label>
                      <input id="cf-phone" name="phone" type="tel" required placeholder="+39 ..." style={inp()} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cf-email" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Email *</label>
                    <input id="cf-email" name="email" type="email" required placeholder="info@azienda.it" style={inp()} />
                    <ValidationError prefix="Email" field="email" errors={state.errors} style={{ color: '#EF4444', fontSize: 13, marginTop: 3 }} />
                  </div>
                  <div>
                    <label htmlFor="cf-service" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Tipo Intervento</label>
                    <select id="cf-service" name="service" style={inp({ cursor: 'pointer' })}>
                      <option>Noleggio Autogrù</option>
                      <option>Sollevamento Industriale</option>
                      <option>Trasporto Eccezionale</option>
                      <option>Montaggio Gru Edili</option>
                      <option>Altro</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cf-location" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Luogo / Cantiere</label>
                    <input id="cf-location" name="location" type="text" placeholder="Città, indirizzo cantiere..." style={inp()} />
                  </div>
                  <div>
                    <label htmlFor="cf-message" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Descrizione Lavoro</label>
                    <textarea id="cf-message" name="message" rows={3} placeholder="Pesi, dimensioni, altezze, tempistiche, note..." style={inp({ resize: 'vertical', fontFamily: S.inter })} />
                    <ValidationError prefix="Message" field="message" errors={state.errors} style={{ color: '#EF4444', fontSize: 13, marginTop: 3 }} />
                  </div>
                  <div>
                    <label htmlFor="cf-attachment" style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: S.gray, textTransform: 'uppercase', marginBottom: 6 }}>Foto Carico / Cantiere (opzionale)</label>
                    <input id="cf-attachment" name="attachment" type="file" accept="image/*,.pdf" style={{ ...inp(), padding: '10px 14px', cursor: 'pointer' }} />
                  </div>
                  <button type="submit" disabled={state.submitting} style={{ background: S.orange, color: '#fff', border: 'none', padding: 18, cursor: state.submitting ? 'not-allowed' : 'pointer', opacity: state.submitting ? 0.6 : 1, fontSize: 13, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase' }}
                    onMouseEnter={e => { if (!state.submitting) e.currentTarget.style.background = '#9A3412'; }}
                    onMouseLeave={e => { if (!state.submitting) e.currentTarget.style.background = S.orange; }}
                  >
                    {state.submitting ? 'INVIO IN CORSO...' : 'RICHIEDI PREVENTIVO GRATUITO'}
                  </button>
                  <p style={{ fontSize: 13, color: '#565A60', textAlign: 'center' }}>Ti richiamiamo entro 2 ore in orario lavorativo. Per urgenze: <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ color: S.orange, fontWeight: 600, textDecoration: 'none' }}>0461 990268</a></p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      </main>
      <footer style={{ background: '#EEF0F2', borderTop: `4px solid ${S.orange}`, padding: 'clamp(36px,6vw,72px) 0 100px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: mobile ? '0 20px' : '0 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 28 }}>
            <div>
              <img src="/images/logo-nardin-new.webp" alt="Nardin Autotrasporti e Sollevamenti" width={188} height={56} loading="lazy" decoding="async" style={{ height: 56, width: 'auto', objectFit: 'contain', marginBottom: 12 }} onError={e => { e.currentTarget.style.display = 'none'; }} />
              <p style={{ color: '#4B5057', fontSize: 14, maxWidth: 280, lineHeight: 1.6 }}>Noleggio autogrù, trasporti eccezionali e sollevamenti industriali a Trento dal 1980.</p>
              <p style={{ color: '#4B5057', fontSize: 13, marginTop: 12, lineHeight: mobile ? 1.55 : 1.7 }}>
                Nardin Autotrasporti s.n.c. di Nardin Walter e Ivana<br />
                P.IVA 01762870226 · Albo TN/2053832Z<br />
                Assicurazione Vettoriale All-Risks
              </p>
            </div>
            <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.orange, textTransform: 'uppercase', marginBottom: 12 }}>Navigazione</p>
                {['servizi', 'flotta', 'contatti'].map(id => (
                  <button key={id} onClick={() => go(id)} style={{ display: 'block', background: 'none', border: 'none', color: '#4B5057', cursor: 'pointer', fontSize: 14, textTransform: 'capitalize', padding: '3px 0', textAlign: 'left' }}
                    onMouseEnter={e => (e.currentTarget.style.color = S.text)}
                    onMouseLeave={e => (e.currentTarget.style.color = '#4B5057')}
                  >{id.replace('-', ' ')}</button>
                ))}
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.orange, textTransform: 'uppercase', marginBottom: 12 }}>Contatti</p>
                <p style={{ color: '#4B5057', fontSize: 14, lineHeight: 1.9 }}>
                  Via Aeroporto, 31<br />38121 Trento (TN)<br />
                  <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ color: '#4B5057', textDecoration: 'none' }}>+39 0461 990268</a><br />
                  <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} style={{ color: '#166534', textDecoration: 'none', fontSize: 13 }}>WhatsApp H24</a><br />
                  <a href="mailto:info@nardinautotrasporti.it" style={{ color: '#9A3412', fontWeight: 600, textDecoration: 'none', fontSize: 13 }}>info@nardinautotrasporti.it</a>
                </p>
              </div>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <p style={{ fontSize: 12, color: '#4B5057' }}>© 2026 Nardin Autotrasporti s.n.c. — Tutti i diritti riservati</p>
            <a href="https://www.instagram.com/nardinautotrasporti/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, fontWeight: 700, color: '#4B5057', textDecoration: 'none', textTransform: 'uppercase' }}
              onMouseEnter={e => (e.currentTarget.style.color = S.text)}
              onMouseLeave={e => (e.currentTarget.style.color = '#4B5057')}
            >Instagram</a>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA BAR */}
      <div className="mobile-cta-bar" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 120, background: '#FFFFFF', borderTop: `1px solid ${S.border}`, padding: '10px 16px', gap: 8 }}>
        <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ flex: 1, background: S.orange, color: '#fff', padding: '12px 8px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, whiteSpace: 'nowrap' }}>CHIAMA</a>
        <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} target="_blank" rel="noopener noreferrer" style={{ flex: 1, background: '#15803D', color: '#fff', padding: '12px 8px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, whiteSpace: 'nowrap' }}>WHATSAPP</a>
        <button onClick={() => go('contatti')} style={{ flex: 1, background: S.dark, color: S.text, border: `1px solid ${S.border}`, padding: '12px 8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>PREVENTIVO</button>
      </div>

      {/* WHATSAPP FAB (desktop only) */}
      {!mobile && (
        <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} target="_blank" rel="noopener noreferrer" style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 110, background: '#15803D', color: '#fff', width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '2px solid rgba(255,255,255,0.15)' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#15803D'; e.currentTarget.style.transform = 'scale(1.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#15803D'; e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.539 2.016 2.126-.54c1.029.563 2.025.844 3.162.844 3.181 0 5.767-2.586 5.768-5.766.001-3.18-2.587-5.767-5.768-5.767zm3.39 8.251c-.146.415-.852.756-1.201.838-.34.08-.783.14-1.258-.02-.275-.092-.591-.219-1.025-.407-1.84-.794-3.037-2.673-3.129-2.797-.093-.125-.751-.998-.751-1.913 0-.915.481-1.363.652-1.547.171-.184.372-.231.496-.231s.248.001.356.006c.115.005.27-.042.423.328.158.382.541 1.32.588 1.414.047.094.078.204.016.331-.062.126-.093.204-.186.31l-.279.325c-.093.107-.191.224-.083.41.108.187.481.794 1.033 1.285.711.634 1.312.83 1.5.922.188.092.297.077.406-.05.109-.127.466-.541.59-.727.124-.186.248-.156.417-.094s1.071.505 1.257.599c.186.094.31.141.356.221s.047.533-.099.948zM12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11-11-4.925-11-11 4.925-11 11-11z" />
          </svg>
        </a>
      )}

    </div>
  );
}

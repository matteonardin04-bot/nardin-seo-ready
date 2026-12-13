import { isMobileNow } from './isMobileNow';
import { useState, useEffect, ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import LangSwitch from './LangSwitch';
import { S } from './shared';

const ROUTE_NAV_ITEMS = [
  { to: '/de', label: 'Home' },
  { to: '/de/autokranvermietung-trient', label: 'Autokranvermietung' },
  { to: '/de/schwertransporte-trentino', label: 'Schwertransporte' },
  { to: '/de/baukran-transport-montage', label: 'Baukrane' },
  { to: '/de/industrielogistik', label: 'Logistik' },
];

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

export function useIsMobile() {
  const [mobile, setMobile] = useState(isMobileNow);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 900);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return mobile;
}

// Navigates to a section. If it's not on the homepage, goes home first then scrolls.
export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();
  return (id: string) => {
    if (location.pathname === '/de') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/de');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
    }
  };
}

export function Navbar({ mobile }: { mobile: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => { setMenuOpen(true); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { setMenuOpen(false); document.body.style.overflow = 'unset'; };

  return (
    <>
      {menuOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 150, background: S.black, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '64px 20px 32px', overflowY: 'auto' }}>
          <button onClick={closeMenu} aria-label="Menü schließen" style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: S.text, fontSize: 28, cursor: 'pointer' }}>×</button>
          {ROUTE_NAV_ITEMS.map(item => (
            <Link key={item.to} to={item.to} onClick={closeMenu} style={{ color: S.text, textDecoration: 'none', cursor: 'pointer', fontFamily: S.bebas, fontSize: 'clamp(24px, 7.5vw, 34px)', lineHeight: 1.1, letterSpacing: '0.08em', textAlign: 'center', textTransform: 'uppercase' }}>
              {item.label}
            </Link>
          ))}
          <LangSwitch big />
          <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ background: S.orange, color: '#fff', padding: '12px 32px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 8 }}>JETZT ANRUFEN</a>
        </div>
      )}

      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', borderBottom: `1px solid ${S.border}`, padding: scrolled ? '10px 0' : '18px 0', transition: 'all 0.3s' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/de" style={{ cursor: 'pointer' }}>
            <img src="/images/logo-nardin-new.webp" alt="Nardin Autotrasporti" width={215} height={64} style={{ height: mobile ? 34 : 64, width: 'auto', objectFit: 'contain' }} onError={e => { e.currentTarget.style.display = 'none'; }} />
          </Link>
          {!mobile && (
            <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              {ROUTE_NAV_ITEMS.map(item => (
                <Link key={item.to} to={item.to} style={{ color: S.gray, textDecoration: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.text)}
                  onMouseLeave={e => (e.currentTarget.style.color = S.gray)}
                >{item.label}</Link>
              ))}
              <LangSwitch />
              <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ background: S.orange, color: '#fff', padding: '9px 18px', textDecoration: 'none', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>JETZT ANRUFEN</a>
            </div>
          )}
          {mobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <LangSwitch />
              <button onClick={openMenu} aria-label="Menü öffnen" style={{ background: 'none', border: `1px solid ${S.border}`, color: S.text, width: 36, height: 36, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
                <span style={{ width: 16, height: 2, background: S.text, display: 'block' }} />
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

export function Footer() {
  const go = useSectionNav();
  return (
    <footer style={{ background: '#EEF0F2', borderTop: `4px solid ${S.orange}`, padding: 'clamp(36px,6vw,72px) 0 100px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 28 }}>
          <div>
            <img src="/images/logo-nardin-new.webp" alt="Nardin Autotrasporti" width={188} height={56} loading="lazy" decoding="async" style={{ height: 56, width: 'auto', objectFit: 'contain', marginBottom: 12 }} onError={e => { e.currentTarget.style.display = 'none'; }} />
            <p style={{ color: '#4B5057', fontSize: 14, maxWidth: 280, lineHeight: 1.6 }}>Autokranvermietung, Schwertransporte und Industriehübe in Trient seit 1980.</p>
            <p style={{ color: '#4B5057', fontSize: 13, marginTop: 12, lineHeight: 1.7 }}>
              Nardin Autotrasporti s.n.c. di Nardin Walter e Ivana<br />USt-IdNr. IT01762870226 · Register TN/2053832Z<br />All-Risks-Frachtführerversicherung
            </p>
          </div>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.orange, textTransform: 'uppercase', marginBottom: 12 }}>Leistungen</p>
              {[
                { to: '/de/autokranvermietung-trient', label: 'Autokranvermietung' },
                { to: '/de/schwertransporte-trentino', label: 'Schwertransporte' },
                { to: '/de/baukran-transport-montage', label: 'Transport von Baukranen' },
                { to: '/de/industrielogistik', label: 'Industrielogistik' },
              ].map(s => (
                <Link key={s.to} to={s.to} style={{ display: 'block', color: '#4B5057', fontSize: 14, padding: '3px 0', textDecoration: 'none' }}>{s.label}</Link>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.orange, textTransform: 'uppercase', marginBottom: 12 }}>Navigation</p>
              {[
                { id: 'servizi', label: 'Leistungen' },
                { id: 'flotta', label: 'Flotte' },
                { id: 'contatti', label: 'Kontakt' },
              ].map(item => (
                <button key={item.id} onClick={() => go(item.id)} style={{ display: 'block', background: 'none', border: 'none', color: '#4B5057', cursor: 'pointer', fontSize: 14, textTransform: 'capitalize', padding: '3px 0', textAlign: 'left' }}
                  onMouseEnter={e => (e.currentTarget.style.color = S.text)}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4B5057')}
                >{item.label}</button>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: S.orange, textTransform: 'uppercase', marginBottom: 12 }}>Kontakt</p>
              <p style={{ color: '#4B5057', fontSize: 14, lineHeight: 1.9 }}>
                Via Aeroporto, 31<br />38121 Trient (TN), Italien<br />
                <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ color: '#4B5057', textDecoration: 'none' }}>+39 0461 990268</a><br />
                <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} style={{ color: '#166534', textDecoration: 'none', fontSize: 13 }}>WhatsApp 24/7</a><br />
                <a href="mailto:info@nardinautotrasporti.it" style={{ color: '#9A3412', fontWeight: 600, textDecoration: 'none', fontSize: 13 }}>info@nardinautotrasporti.it</a>
              </p>
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontSize: 12, color: '#4B5057' }}>© 2026 Nardin Autotrasporti s.n.c. — Alle Rechte vorbehalten</p>
          <a href="https://www.instagram.com/nardinautotrasporti/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, fontWeight: 700, color: '#4B5057', textDecoration: 'none', textTransform: 'uppercase' }}>Instagram</a>
        </div>
      </div>
    </footer>
  );
}

export function StickyMobileBar({ onPreventivo }: { onPreventivo: () => void }) {
  return (
    <div className="mobile-cta-bar" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 120, background: '#FFFFFF', borderTop: `1px solid ${S.border}`, padding: '10px 16px', gap: 8 }}>
      <a href="tel:+390461990268" onClick={trackPhoneClick} style={{ flex: 1, background: S.orange, color: '#fff', padding: '12px 8px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, whiteSpace: 'nowrap' }}>ANRUFEN</a>
      <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} target="_blank" rel="noopener noreferrer" style={{ flex: 1, background: '#15803D', color: '#fff', padding: '12px 8px', textDecoration: 'none', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, whiteSpace: 'nowrap' }}>WHATSAPP</a>
      <button onClick={onPreventivo} style={{ flex: 1, background: S.dark, color: S.text, border: `1px solid ${S.border}`, padding: '12px 8px', cursor: 'pointer', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>ANGEBOT</button>
    </div>
  );
}

export function WhatsAppFab({ mobile }: { mobile: boolean }) {
  if (mobile) return null;
  return (
    <a href="https://wa.me/393484420285" onClick={trackWhatsAppClick} target="_blank" rel="noopener noreferrer" style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 110, background: '#15803D', color: '#fff', width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '2px solid rgba(255,255,255,0.15)' }}>
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.539 2.016 2.126-.54c1.029.563 2.025.844 3.162.844 3.181 0 5.767-2.586 5.768-5.766.001-3.18-2.587-5.767-5.768-5.767zm3.39 8.251c-.146.415-.852.756-1.201.838-.34.08-.783.14-1.258-.02-.275-.092-.591-.219-1.025-.407-1.84-.794-3.037-2.673-3.129-2.797-.093-.125-.751-.998-.751-1.913 0-.915.481-1.363.652-1.547.171-.184.372-.231.496-.231s.248.001.356.006c.115.005.27-.042.423.328.158.382.541 1.32.588 1.414.047.094.078.204.016.331-.062.126-.093.204-.186.31l-.279.325c-.093.107-.191.224-.083.41.108.187.481.794 1.033 1.285.711.634 1.312.83 1.5.922.188.092.297.077.406-.05.109-.127.466-.541.59-.727.124-.186.248-.156.417-.094s1.071.505 1.257.599c.186.094.31.141.356.221s.047.533-.099.948zM12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11-11-4.925-11-11 4.925-11 11-11z" />
      </svg>
    </a>
  );
}

export function PageChrome({ children }: { children: ReactNode }) {
  const mobile = useIsMobile();
  const go = useSectionNav();
  return (
    <div style={{ fontFamily: S.inter, background: S.black, color: S.text, overflowX: 'hidden' }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input:focus, textarea:focus, select:focus { border-color: #EA580C !important; }
        @media (max-width: 899px) { .mobile-cta-bar { display: flex !important; } body { padding-bottom: 64px; } }
      `}</style>
      <Navbar mobile={mobile} />
      {children}
      <Footer />
      <StickyMobileBar onPreventivo={() => {
        if (document.getElementById('contatti-servizio')) go('contatti-servizio');
        else go('contatti');
      }} />
      <WhatsAppFab mobile={mobile} />
    </div>
  );
}

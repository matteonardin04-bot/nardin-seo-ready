import React, { Suspense, lazy, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
// Each page is loaded on demand: a visitor landing on a service page (e.g. from
// Google Ads) no longer downloads the much larger Home page code first.
const Home = lazy(() => import('./pages/Home'));
const NoleggioAutogru = lazy(() => import('./pages/NoleggioAutogru'));
const TrasportiEccezionali = lazy(() => import('./pages/TrasportiEccezionali'));
const TrasportoGruEdili = lazy(() => import('./pages/TrasportoGruEdili'));
const LogisticaIndustriale = lazy(() => import('./pages/LogisticaIndustriale'));
const NotFound = lazy(() => import('./pages/NotFound'));
const HomeDe = lazy(() => import('./pages/de/HomeDe'));
const AutokranvermietungDe = lazy(() => import('./pages/de/AutokranvermietungDe'));
const SchwertransporteDe = lazy(() => import('./pages/de/SchwertransporteDe'));
const BaukranDe = lazy(() => import('./pages/de/BaukranDe'));
const IndustrielogistikDe = lazy(() => import('./pages/de/IndustrielogistikDe'));
import './index.css';

// Scrolls to the top of the page every time the route changes.
// React Router doesn't do this automatically — without it, navigating to a
// new page keeps whatever scroll position the previous page was left at.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Pagine pre-renderizzate: la pagina della prima visita viene caricata prima di "attaccare" React
// all'HTML già presente (hydrate), così il contenuto resta a schermo senza essere ridisegnato.
const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  '/': () => import('./pages/Home'),
  '/noleggio-autogru-trento': () => import('./pages/NoleggioAutogru'),
  '/trasporti-eccezionali-trentino': () => import('./pages/TrasportiEccezionali'),
  '/trasporto-gru-edili': () => import('./pages/TrasportoGruEdili'),
  '/logistica-industriale': () => import('./pages/LogisticaIndustriale'),
  '/de': () => import('./pages/de/HomeDe'),
  '/de/autokranvermietung-trient': () => import('./pages/de/AutokranvermietungDe'),
  '/de/schwertransporte-trentino': () => import('./pages/de/SchwertransporteDe'),
  '/de/baukran-transport-montage': () => import('./pages/de/BaukranDe'),
  '/de/industrielogistik': () => import('./pages/de/IndustrielogistikDe'),
};
const lazyPages: Record<string, React.ComponentType> = {
  '/': Home, '/noleggio-autogru-trento': NoleggioAutogru, '/trasporti-eccezionali-trentino': TrasportiEccezionali,
  '/trasporto-gru-edili': TrasportoGruEdili, '/logistica-industriale': LogisticaIndustriale, '/de': HomeDe,
  '/de/autokranvermietung-trient': AutokranvermietungDe, '/de/schwertransporte-trentino': SchwertransporteDe,
  '/de/baukran-transport-montage': BaukranDe, '/de/industrielogistik': IndustrielogistikDe,
};

async function start() {
  const root = document.getElementById('root')!;
  const prerendered = root.hasAttribute('data-pre');
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const pages = { ...lazyPages };
  if (prerendered && loaders[path]) pages[path] = (await loaders[path]()).default;
  const P = (p: string) => { const C = pages[p]; return <C />; };
  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={null}>
        <Routes>
          {Object.keys(pages).map(p => <Route key={p} path={p} element={P(p)} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </React.StrictMode>
  );
  if (prerendered) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
start();

// Usato solo in fase di build per il pre-rendering delle pagine (HTML già pronto al primo caricamento).
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import Home from './pages/Home';
import NoleggioAutogru from './pages/NoleggioAutogru';
import TrasportiEccezionali from './pages/TrasportiEccezionali';
import TrasportoGruEdili from './pages/TrasportoGruEdili';
import LogisticaIndustriale from './pages/LogisticaIndustriale';
import HomeDe from './pages/de/HomeDe';
import AutokranvermietungDe from './pages/de/AutokranvermietungDe';
import SchwertransporteDe from './pages/de/SchwertransporteDe';
import BaukranDe from './pages/de/BaukranDe';
import IndustrielogistikDe from './pages/de/IndustrielogistikDe';
import { Suspense } from 'react';
export { LANDING_PAGES } from './landing/LandingPage';
import type { ComponentType } from 'react';

export const routes: Record<string, ComponentType> = {
  '/': Home,
  '/noleggio-autogru-trento': NoleggioAutogru,
  '/trasporti-eccezionali-trentino': TrasportiEccezionali,
  '/trasporto-gru-edili': TrasportoGruEdili,
  '/logistica-industriale': LogisticaIndustriale,
  '/de': HomeDe,
  '/de/autokranvermietung-trient': AutokranvermietungDe,
  '/de/schwertransporte-trentino': SchwertransporteDe,
  '/de/baukran-transport-montage': BaukranDe,
  '/de/industrielogistik': IndustrielogistikDe,
};

export function render(url: string, mobile: boolean): string {
  (globalThis as { __SSR_MOBILE__?: boolean }).__SSR_MOBILE__ = mobile;
  const Page = routes[url];
  return renderToString(<StaticRouter location={url}><Suspense fallback={null}><Page /></Suspense></StaticRouter>);
}

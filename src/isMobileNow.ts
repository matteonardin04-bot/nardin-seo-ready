// Stato iniziale "telefono o computer": nel browser lo legge subito dalla larghezza
// (evita un primo disegno sbagliato); nel pre-rendering usa il valore impostato dallo script.
export function isMobileNow(): boolean {
  if (typeof window === 'undefined') return Boolean((globalThis as { __SSR_MOBILE__?: boolean }).__SSR_MOBILE__);
  return window.innerWidth < 900;
}

// Estatísticas de acesso com o GoatCounter (sem cookies, sem dados pessoais).
// Painel: https://maribarbalho.goatcounter.com
//
// - A primeira visualização é contada pelo próprio count.js ao carregar.
// - As navegações internas (SPA) são contadas aqui, a cada troca de rota.
// - Cliques: elementos com data-gc-event="nome" viram eventos com esse nome;
//   links externos, PDFs e e-mail são registrados automaticamente.
// O count.js ignora localhost, então o desenvolvimento não gera contagens.
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export const GOATCOUNTER_URL = "https://maribarbalho.goatcounter.com/count";

type GoatCounter = {
  count?: (vars: { path: string; title?: string; event?: boolean }) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

function count(vars: { path: string; title?: string; event?: boolean }) {
  try {
    window.goatcounter?.count?.(vars);
  } catch {
    // Bloqueadores de anúncio podem impedir o script: o site segue normal.
  }
}

/** Texto visível do elemento, sem setas e avisos para leitor de tela. */
const label = (el: Element) =>
  (el.textContent ?? "").replace(/\(abre em nova aba\)/g, "").replace(/[↗→▶←]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);

/** Nome do evento para um clique, ou null quando o clique não deve ser registrado. */
function eventFor(target: Element): { path: string; title: string } | null {
  const tracked = target.closest<HTMLElement>("[data-gc-event]");
  if (tracked) {
    return { path: tracked.dataset.gcEvent!, title: label(tracked) };
  }
  const a = target.closest<HTMLAnchorElement>("a[href]");
  if (!a) return null;
  const href = a.getAttribute("href") ?? "";
  const title = label(a);
  if (href.startsWith("mailto:")) return { path: "contato-email", title };
  if (href.toLowerCase().endsWith(".pdf")) return { path: `download-${href.split("/").pop()}`, title };
  if (/^https?:\/\//.test(href) && a.host !== window.location.host) {
    const url = new URL(href);
    const where = url.host.replace(/^www\./, "");
    const page = window.location.pathname.replace(/^\/+|\/+$/g, "") || "home";
    return { path: `saida-${where}-${page}`, title: `${title} → ${url.host}${url.pathname}`.slice(0, 120) };
  }
  return null;
}

/** Conta as trocas de página e os cliques principais. Usar uma vez, na raiz. */
export function useAnalytics() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    // A primeira página já foi contada pelo count.js no carregamento.
    if (first.current) {
      first.current = false;
      return;
    }
    count({ path: pathname, title: document.title });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const ev = eventFor(e.target);
      if (ev) count({ ...ev, event: true });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
}

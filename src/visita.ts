// De onde a pessoa veio, para saber quais canais trazem contatos. Fica só nesta aba
// e só sai do navegador junto com um pedido enviado pelo formulário.
const KEY = 'visita';

/** Guarda a primeira página da visita. As seguintes não mudam a origem. */
export function recordVisit() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const query = new URLSearchParams(location.search);
    const visit: Record<string, string> = { entrada: location.pathname };
    for (const name of ['utm_source', 'utm_medium', 'utm_campaign']) {
      const value = query.get(name);
      if (value) visit[name] = value.slice(0, 200);
    }
    if (['gclid', 'gbraid', 'wbraid'].some((name) => query.has(name))) visit.clique = 'google';
    else if (query.has('fbclid')) visit.clique = 'meta';
    const from = document.referrer ? new URL(document.referrer).hostname : '';
    if (from && from !== location.hostname) visit.referencia = from;
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Sem armazenamento, o pedido só chega sem a origem.
  }
}

/** A origem da visita e a página do envio, para mandar com o pedido. */
export function readVisit(): string {
  let visit = {};
  try {
    visit = JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    // Segue só com a página do envio.
  }
  return JSON.stringify({ ...visit, pagina: location.pathname });
}

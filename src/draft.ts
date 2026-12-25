// O que o visitante digitou nesta aba. Nada disso é enviado: só poupa redigitar.
const DRAFT_KEY = 'contato_rascunho';
const STORE_KEY = 'catalogo_loja';

export const STORE_NAME_MAX = 40;

export type Draft = Partial<Record<'nome' | 'email' | 'telefone' | 'mensagem', string>>;

function read(key: string): string {
  try {
    return window.sessionStorage.getItem(key) ?? '';
  } catch {
    return '';
  }
}

function write(key: string, value: string) {
  try {
    if (value) window.sessionStorage.setItem(key, value);
    else window.sessionStorage.removeItem(key);
  } catch {
    // Sem armazenamento, o rascunho só não é guardado.
  }
}

export function readDraft(): Draft {
  try {
    return JSON.parse(read(DRAFT_KEY) || '{}') as Draft;
  } catch {
    return {};
  }
}

export const saveDraft = (draft: Draft | null) => write(DRAFT_KEY, draft ? JSON.stringify(draft) : '');

export const readStoreName = () => read(STORE_KEY).slice(0, STORE_NAME_MAX);
export const saveStoreName = (name: string) => write(STORE_KEY, name.trim());

/** Leva o nome da loja para o formulário, sem passar por cima do que a pessoa escreveu. */
export function draftStoreMessage(name: string) {
  const draft = readDraft();
  const prefix = 'Nome da loja: ';
  if (!name.trim() || (draft.mensagem && !draft.mensagem.startsWith(prefix))) return;
  const rest = draft.mensagem?.split('\n').slice(1).join('\n') ?? '';
  saveDraft({ ...draft, mensagem: `${prefix}${name.trim()}\n${rest}` });
}

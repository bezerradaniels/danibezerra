import { readVisit } from '../visita';
import { readDraft, saveDraft } from '../draft';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { SERVICE_OPTIONS, getWhatsAppUrl } from '../data/home';
import { useHydrated } from '../useHydrated';
import { WhatsAppIcon } from './Icons';

const VALID_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

// Só tira espaços e maiúsculas. Apagar outros caracteres trocaria o endereço por um
// que não existe, sem a pessoa ver: o que está errado vira erro em validateEmail.
function sanitizeEmailInput(raw: string): string {
  return raw.replace(/\s+/g, '').toLowerCase();
}

// Só ASCII, como o FILTER_VALIDATE_EMAIL do api/contato.php.
const EMAIL_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;

function validateEmail(email: string): string {
  if (EMAIL_PATTERN.test(email)) return '';
  const withoutAccents = email.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (withoutAccents !== email && EMAIL_PATTERN.test(withoutAccents)) {
    return `E-mail não leva acento nem cedilha. Seria ${withoutAccents}?`;
  }
  return 'Informe um e-mail válido, como voce@empresa.com.';
}

function isZeroEightHundredPrefix(digits: string): boolean {
  return (
    digits === '0' ||
    digits === '08' ||
    digits === '080' ||
    digits.startsWith('0800')
  );
}

function extractPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11 && digits.startsWith('55')) {
    digits = digits.slice(2);
  }
  if (!isZeroEightHundredPrefix(digits)) {
    digits = digits.replace(/^0+/, '');
  }
  // Um "55" inicial pode ser o código do país, e isso só se confirma no 12º dígito:
  // cortar antes, no limite de fixo, transformaria +55 31 9... em outro número.
  if (digits.startsWith('55')) return digits.slice(0, 11);
  const maxDigits =
    !digits.startsWith('0800') && digits.length >= 3 && /[2-5]/.test(digits.charAt(2)) ? 10 : 11;
  return digits.slice(0, maxDigits);
}

function formatPhone(digits: string): string {
  if (!digits) return '';
  if (isZeroEightHundredPrefix(digits)) {
    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 11)}`;
  }
  if (digits.length <= 2) return `(${digits}`;
  const isLandline = /[2-5]/.test(digits.charAt(2));
  const splitAt = isLandline ? 6 : 7;
  if (digits.length <= splitAt) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, splitAt)}-${digits.slice(splitAt)}`;
}

function validatePhone(digits: string): string {
  if (!digits) return 'Informe seu WhatsApp ou telefone.';
  if (digits.startsWith('0800') || isZeroEightHundredPrefix(digits)) {
    if (digits.length < 11) {
      return 'Número 0800 incompleto. Informe os 11 dígitos (0800 000 0000).';
    }
    const suffix = digits.slice(4);
    if (/^(\d)\1+$/.test(suffix) || suffix === '1234567' || suffix === '7654321') {
      return 'Esse número não parece real. Confira os dígitos.';
    }
    return '';
  }
  const isLandline = /[2-5]/.test(digits.charAt(2));
  if (digits.length === 10 && /[6-8]/.test(digits[2])) {
    return 'Falta o 9 depois do DDD, como (11) 99876-5432.';
  }
  if (digits.length < (isLandline ? 10 : 11)) {
    return 'Número incompleto. Informe o DDD e o número completo.';
  }
  if (!VALID_DDDS.has(Number(digits.slice(0, 2)))) {
    return `O DDD ${digits.slice(0, 2)} não é válido. Confira o número.`;
  }
  // Mesma regra do api/contato.php: celular começa com 9, fixo de 2 a 5.
  if (!/^\d{2}(?:9\d{8}|[2-5]\d{7})$/.test(digits)) {
    return 'Esse número não parece válido. Confira o DDD e os dígitos.';
  }
  const subscriber = digits.slice(-8);
  if (/^(\d)\1+$/.test(subscriber) || subscriber === '12345678' || subscriber === '87654321') {
    return 'Esse número não parece real. Confira os dígitos.';
  }
  return '';
}

const FIELD_IDS = {
  nome: 'contato-nome',
  email: 'contato-email',
  telefone: 'contato-telefone',
  servicos: 'contato-servicos',
} as const;

interface FormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  servicos?: string;
}

interface ContactFormProps {
  preselectedService?: string;
  /** Lembrete de preço abaixo do botão; muda conforme a página. */
  note?: string;
  submitLabel?: string;
  /** Como o pedido é chamado na mensagem de WhatsApp depois do envio. */
  requestName?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
}

export function ContactForm({
  preselectedService,
  note = 'Gestão a partir de R$ 800/mês com 50% de desconto nos 6 primeiros meses.',
  submitLabel = 'Quero meu orçamento',
  requestName = 'pedido de orçamento',
  messageLabel = 'Contexto do projeto (opcional)',
  messagePlaceholder = 'Qual o seu segmento e a principal meta para os próximos meses?',
}: ContactFormProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [servicos, setServicos] = useState<string[]>([]);
  const [mensagem, setMensagem] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hydrated = useHydrated();

  // O formulário aparece antes do JS carregar: recolhe o que já tiver sido digitado.
  useEffect(() => {
    const read = (id: string) =>
      (document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null)?.value ?? '';
    const typed = {
      nome: read('contato-nome'),
      email: read('contato-email'),
      telefone: read('contato-telefone'),
      mensagem: read('contato-mensagem'),
    };
    const draft = readDraft();
    typed.nome ||= draft.nome ?? '';
    typed.email ||= draft.email ?? '';
    typed.telefone ||= draft.telefone ?? '';
    typed.mensagem ||= draft.mensagem ?? '';
    if (typed.nome) setNome(typed.nome);
    if (typed.email) setEmail(sanitizeEmailInput(typed.email));
    if (typed.telefone) setTelefone(formatPhone(extractPhoneDigits(typed.telefone)));
    if (typed.mensagem) setMensagem(typed.mensagem);
  }, []);

  useEffect(() => {
    if (submitted) saveDraft(null);
    else if (nome || email || telefone || mensagem) saveDraft({ nome, email, telefone, mensagem });
  }, [nome, email, telefone, mensagem, submitted]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (dropdownRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!preselectedService) return;
    setServicos((prev) => (prev.includes(preselectedService) ? prev : [...prev, preselectedService]));
    setErrors((prev) => ({ ...prev, servicos: undefined }));
  }, [preselectedService]);

  const toggleService = (service: string) => {
    setServicos((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service],
    );
    setErrors((prev) => ({ ...prev, servicos: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: FormErrors = {};
    if (!nome.trim()) nextErrors.nome = 'Informe seu nome.';
    const emailErr = validateEmail(email.trim());
    if (emailErr) nextErrors.email = emailErr;
    const phoneErr = validatePhone(extractPhoneDigits(telefone));
    if (phoneErr) nextErrors.telefone = phoneErr;
    if (servicos.length === 0) nextErrors.servicos = 'Selecione ao menos um serviço de interesse.';

    // As mensagens precisam estar no DOM antes do foco, para o leitor de tela
    // ler o erro junto com o campo.
    flushSync(() => {
      setErrors(nextErrors);
      setSubmitError('');
      setAnnouncement('');
    });

    const invalid = (Object.keys(FIELD_IDS) as (keyof FormErrors)[]).filter(
      (key) => nextErrors[key],
    );
    if (invalid.length > 0) {
      document.getElementById(FIELD_IDS[invalid[0]])?.focus();
      setAnnouncement(invalid.map((key) => nextErrors[key]).join(' '));
      return;
    }

    setSubmitting(true);
    try {
      const body = new FormData();
      body.set('etapa', '1');
      body.set('nome', nome.trim());
      body.set('email', email.trim());
      body.set('telefone', telefone.trim());
      body.set('servico', servicos.join(', '));
      if (mensagem.trim()) body.set('mensagem', mensagem.trim());
      body.set('site', honeypot);
      body.set('visita', readVisit());

      const response = await fetch('/api/contato.php', {
        method: 'POST',
        body,
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.erro ||
            'Não foi possível enviar pelo formulário agora. Você pode falar comigo direto no WhatsApp.',
        );
        return;
      }

      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      if (data.registrado !== false) {
        w.dataLayer.push({
          event: 'form_contato_enviado',
          form_id: 'form-contato',
          form_nome: 'Orçamento',
          servico: servicos.join(', '),
          origem: 'site',
          etapa: 1,
        });
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Sem conexão com o servidor de envio no momento. Chame no WhatsApp para atendimento imediato.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const firstName = nome.trim().split(/\s+/)[0] || '';
    const waText = `Olá, Daniel! Acabei de enviar o ${requestName} pelo site (${servicos.join(', ')}).`;
    return (
      <div className="form-card">
        <div className="form-success" role="status">
          <span className="check-big" aria-hidden="true">
            ✓
          </span>
          <h3 className="h3">Recebido{firstName ? `, ${firstName}` : ''}!</h3>
          <p className="body-copy">
            Respondo pessoalmente em até 1 dia útil. Se quiser adiantar a conversa agora, pode chamar
            direto no WhatsApp.
          </p>
          <a
            className="btn"
            data-cta="whatsapp_form_sucesso"
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="btn-in">
              <WhatsAppIcon />
              Continuar no WhatsApp
            </span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <form id="form-contato" className="form" onSubmit={handleSubmit} noValidate>
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contato-site">Não preencha este campo</label>
          <input
            id="contato-site"
            name="site"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <p className="sr-only" role="status">
          {announcement}
        </p>

        <div className="field">
          <label htmlFor="contato-nome">Nome</label>
          <input
            id="contato-nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            placeholder="Seu nome"
            value={nome}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? 'contato-nome-erro' : undefined}
            onChange={(e) => {
              setNome(e.target.value);
              if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }));
            }}
          />
          {errors.nome && (
            <span className="field-error" id="contato-nome-erro">
              {errors.nome}
            </span>
          )}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="contato-email">E-mail</label>
            <input
              id="contato-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="voce@empresa.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contato-email-erro' : undefined}
              onChange={(e) => {
                setEmail(sanitizeEmailInput(e.target.value));
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
            {errors.email && (
              <span className="field-error" id="contato-email-erro">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="contato-telefone">WhatsApp</label>
            <input
              id="contato-telefone"
              name="telefone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
              required
              placeholder="(00) 00000-0000"
              value={telefone}
              aria-invalid={Boolean(errors.telefone)}
              aria-describedby={errors.telefone ? 'contato-telefone-erro' : undefined}
              onChange={(e) => {
                const formatted = formatPhone(extractPhoneDigits(e.target.value));
                setTelefone(formatted);
                if (errors.telefone) setErrors((prev) => ({ ...prev, telefone: undefined }));
              }}
            />
            {errors.telefone && (
              <span className="field-error" id="contato-telefone-erro">
                {errors.telefone}
              </span>
            )}
          </div>
        </div>

        <fieldset className="field field--chips">
          <legend>Serviços de interesse</legend>
          <div
            className="multi-select"
            ref={dropdownRef}
            onBlur={(event) => {
              // Fecha quando o Tab sai do seletor. Clique fora é tratado no mousedown.
              const next = event.relatedTarget as Node | null;
              if (next && !event.currentTarget.contains(next)) setDropdownOpen(false);
            }}
          >
            <button
              ref={triggerRef}
              type="button"
              id="contato-servicos"
              className="multi-select-trigger"
              aria-describedby={errors.servicos ? 'contato-servicos-erro' : undefined}
              aria-expanded={dropdownOpen}
              aria-controls={dropdownOpen ? 'contato-servicos-opcoes' : undefined}
              data-invalid={errors.servicos ? true : undefined}
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <span className={servicos.length === 0 ? 'is-placeholder' : ''}>
                {servicos.length > 0 ? servicos.join(', ') : 'Selecione os serviços'}
              </span>
              <svg
                className={`multi-select-chevron${dropdownOpen ? ' is-open' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {dropdownOpen && (
              <div
                className="multi-select-menu"
                id="contato-servicos-opcoes"
                role="group"
                aria-label="Serviços de interesse"
              >
                {SERVICE_OPTIONS.map((service) => {
                  const checked = servicos.includes(service);
                  return (
                    <label
                      className={`multi-select-option${checked ? ' is-selected' : ''}`}
                      key={service}
                    >
                      <input
                        type="checkbox"
                        name="servicos"
                        value={service}
                        checked={checked}
                        onChange={() => toggleService(service)}
                      />
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
          {errors.servicos && (
            <span className="field-error" id="contato-servicos-erro">
              {errors.servicos}
            </span>
          )}
        </fieldset>

        <div className="field">
          <label htmlFor="contato-mensagem">{messageLabel}</label>
          <textarea
            id="contato-mensagem"
            name="mensagem"
            rows={3}
            placeholder={messagePlaceholder}
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
          />
        </div>

        {submitError && (
          <div className="form-error" role="alert">
            <p>{submitError}</p>
            <a
              data-cta="whatsapp_form_erro"
              href={getWhatsAppUrl(
                `Olá, Daniel! Sou ${nome.trim()} e tentei enviar o ${requestName} pelo site (${servicos.join(', ')}).`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar pelo WhatsApp
            </a>
          </div>
        )}

        <button className="btn btn--block" type="submit" disabled={!hydrated || submitting}>
          <span className="btn-in">
            {submitting ? 'Enviando...' : submitLabel}
            {!submitting && (
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            )}
          </span>
        </button>

        <p className="form-note">
          Resposta em até 1 dia útil, direto comigo. {note} Veja como seus dados são usados na{' '}
          <a href="/privacidade/" target="_blank" rel="noopener">
            política de privacidade
          </a>
          .
        </p>
      </form>
    </div>
  );
}

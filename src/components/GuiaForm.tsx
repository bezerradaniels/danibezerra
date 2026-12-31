import { type FormEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { getWhatsAppUrl } from '../data/home';
import { useHydrated } from '../useHydrated';
import {
  extractPhoneDigits,
  formatPhone,
  sanitizeEmailInput,
  validateEmail,
  validatePhone,
} from '../validacao';
import { readVisit } from '../visita';
import { WhatsAppIcon } from './Icons';

/** O mesmo nome da lista `$pdfs` do api/contato.php: é por ele que o PDF certo sai no e-mail. */
export const MATERIAL = 'Guia Tráfego Pago 2027';
export const PDF_URL = '/guia-trafego-pago-2027/guia-trafego-pago-2027.pdf';

type Field = 'nome' | 'email' | 'telefone';
type Errors = Partial<Record<Field, string>>;

const FIELDS: { name: Field; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { name: 'nome', label: 'Nome', type: 'text', autoComplete: 'name', placeholder: 'Seu nome' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email', placeholder: 'voce@empresa.com' },
  { name: 'telefone', label: 'WhatsApp', type: 'tel', autoComplete: 'tel-national', placeholder: '(00) 00000-0000' },
];

export function GuiaForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lead, setLead] = useState<{ nome: string; email: string } | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const hydrated = useHydrated();

  // O formulário some com o envio: leva o foco (e o leitor de tela) para o download.
  useEffect(() => {
    if (lead) doneRef.current?.focus();
  }, [lead]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const nome = String(body.get('nome')).trim();
    const email = sanitizeEmailInput(String(body.get('email')));
    const telefone = String(body.get('telefone')).trim();

    const next: Errors = {};
    if (!nome) next.nome = 'Informe seu nome.';
    const emailError = validateEmail(email);
    if (emailError) next.email = emailError;
    const phoneError = validatePhone(extractPhoneDigits(telefone));
    if (phoneError) next.telefone = phoneError;
    // A mensagem precisa estar na página antes do foco, para ser lida junto com o campo.
    flushSync(() => {
      setErrors(next);
      setSubmitError('');
    });
    const first = FIELDS.find(({ name }) => next[name]);
    if (first) {
      document.getElementById(`guia-${first.name}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      body.set('nome', nome);
      body.set('email', email);
      body.set('material', MATERIAL);
      body.set('visita', readVisit());
      const response = await fetch('/api/contato.php', { method: 'POST', body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setSubmitError(data.erro || 'Não foi possível enviar agora. Tente de novo ou peça o guia no WhatsApp.');
        return;
      }
      // Evento próprio dos materiais: quem baixa o guia não conta como pedido de orçamento.
      if (data.registrado !== false) {
        const w = window as Window & { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: 'form_infografico_enviado',
          form_id: 'form-guia-2027',
          form_nome: MATERIAL,
          origem: 'site',
        });
      }
      setLead({ nome, email });
    } catch {
      setSubmitError('Sem conexão com o servidor. Confira sua internet ou peça o guia no WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (lead) {
    return (
      <div className="form-card guia-done">
        <span className="guia-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.500 4.600 4.600L19 7.500" />
          </svg>
        </span>
        <h2 ref={doneRef} tabIndex={-1}>
          Pronto, {lead.nome.split(/\s+/)[0]}. O guia é seu
        </h2>
        <p>
          Baixe agora pelo botão. Também envio uma cópia para <strong>{lead.email}</strong>.
        </p>
        <a className="btn btn--block" data-cta="guia_2027_baixar" href={PDF_URL} target="_blank" rel="noopener">
          <span className="btn-in">Baixar o guia em PDF</span>
        </a>
        <a
          className="guia-wa"
          data-cta="whatsapp_guia_2027"
          href={getWhatsAppUrl('Olá, Daniel! Baixei o guia Tráfego Pago 2027 e quero falar sobre os meus anúncios.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Falar sobre os meus anúncios
        </a>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2 className="guia-form-title">Receba o guia em PDF</h2>
      <form className="form" id="form-guia-2027" noValidate onSubmit={handleSubmit}>
        {FIELDS.map(({ name, label, ...input }) => (
          <div className="field" key={name}>
            <label htmlFor={`guia-${name}`}>{label}</label>
            <input
              {...input}
              id={`guia-${name}`}
              name={name}
              required
              aria-invalid={errors[name] ? true : undefined}
              aria-describedby={errors[name] ? `guia-${name}-erro` : undefined}
              onChange={(event) => {
                if (name === 'telefone')
                  event.target.value = formatPhone(extractPhoneDigits(event.target.value));
                if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
              }}
            />
            {errors[name] && (
              <span className="field-error" id={`guia-${name}-erro`}>
                {errors[name]}
              </span>
            )}
          </div>
        ))}
        {/* Campo isca: só robôs preenchem. */}
        <div className="guia-isca" aria-hidden="true">
          <label htmlFor="guia-site">Não preencha</label>
          <input id="guia-site" name="site" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {submitError && (
          <div className="form-error" role="alert">
            <p>{submitError}</p>
            <a
              data-cta="whatsapp_guia_2027_erro"
              href={getWhatsAppUrl('Olá, Daniel! Quero receber o guia Tráfego Pago 2027.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir o guia no WhatsApp
            </a>
          </div>
        )}

        <button className="btn btn--block" type="submit" disabled={!hydrated || submitting}>
          <span className="btn-in">{submitting ? 'Enviando...' : 'Quero o guia grátis'}</span>
        </button>
        <p className="form-note">
          Uso seus dados para enviar o guia e falar com você sobre ele. Veja a{' '}
          <a href="/privacidade/" target="_blank" rel="noopener">
            política de privacidade
          </a>
          .
        </p>
      </form>
    </div>
  );
}

import { type FormEvent, useEffect, useState } from 'react';
import { SERVICE_OPTIONS, getWhatsAppUrl } from '../data/home';
import { WhatsAppIcon } from './Icons';

const VALID_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

function extractPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 11 && digits.startsWith('55')) {
    digits = digits.slice(2);
  }
  return digits.replace(/^0+/, '').slice(0, 11);
}

function formatPhone(digits: string): string {
  if (!digits) return '';
  if (digits.length <= 2) return `(${digits}`;
  const isLandline = /[2-5]/.test(digits.charAt(2));
  const splitAt = isLandline ? 6 : 7;
  if (digits.length <= splitAt) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, splitAt)}-${digits.slice(splitAt)}`;
}

function validatePhone(digits: string): string {
  if (!digits) return 'Informe seu WhatsApp com DDD.';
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
  const subscriber = digits.slice(-8);
  if (/^(\d)\1+$/.test(subscriber) || subscriber === '12345678' || subscriber === '87654321') {
    return 'Esse número não parece real. Confira os dígitos.';
  }
  return '';
}

interface FormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  servicos?: string;
}

export function ContactForm({ preselectedService }: { preselectedService?: string }) {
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
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail válido, como voce@empresa.com.';
    }
    const phoneErr = validatePhone(extractPhoneDigits(telefone));
    if (phoneErr) nextErrors.telefone = phoneErr;
    if (servicos.length === 0) nextErrors.servicos = 'Selecione ao menos um serviço de interesse.';

    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) return;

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
    const waText = `Olá, Daniel! Acabei de enviar o pedido de orçamento pelo site (${servicos.join(', ')}).`;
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

        <label className="field" htmlFor="contato-nome">
          <span>Nome</span>
          <input
            id="contato-nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            placeholder="Seu nome"
            value={nome}
            aria-invalid={Boolean(errors.nome)}
            onChange={(e) => {
              setNome(e.target.value);
              if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }));
            }}
          />
          {errors.nome && <span className="field-error">{errors.nome}</span>}
        </label>

        <div className="field-row">
          <label className="field" htmlFor="contato-email">
            <span>E-mail</span>
            <input
              id="contato-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="voce@empresa.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>

          <label className="field" htmlFor="contato-telefone">
            <span>WhatsApp</span>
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
              onChange={(e) => {
                const formatted = formatPhone(extractPhoneDigits(e.target.value));
                setTelefone(formatted);
                if (errors.telefone) setErrors((prev) => ({ ...prev, telefone: undefined }));
              }}
            />
            {errors.telefone && <span className="field-error">{errors.telefone}</span>}
          </label>
        </div>

        <fieldset className="field field--chips">
          <legend>Serviços de interesse</legend>
          <div className="chips">
            {SERVICE_OPTIONS.map((service) => (
              <label className="chip-toggle" key={service}>
                <input
                  type="checkbox"
                  name="servicos"
                  value={service}
                  checked={servicos.includes(service)}
                  onChange={() => toggleService(service)}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
          {errors.servicos && <span className="field-error">{errors.servicos}</span>}
        </fieldset>

        <label className="field" htmlFor="contato-mensagem">
          <span>Contexto do projeto (opcional)</span>
          <textarea
            id="contato-mensagem"
            name="mensagem"
            rows={3}
            placeholder="Qual o seu segmento e a principal meta para os próximos meses?"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
          />
        </label>

        {submitError && (
          <p className="form-error" role="alert">
            {submitError}
          </p>
        )}

        <button className="btn btn--block" type="submit" disabled={submitting}>
          <span className="btn-in">
            {submitting ? 'Enviando...' : 'Quero meu orçamento'}
            {!submitting && (
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            )}
          </span>
        </button>

        <p className="form-note">
          Resposta em até 1 dia útil, direto comigo. Gestão a partir de R$ 800/mês com 50% de
          desconto nos 6 primeiros meses.
        </p>
      </form>
    </div>
  );
}

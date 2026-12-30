// Ferramentas WebMCP: agentes de IA que rodam no navegador (navigator.modelContext)
// podem consultar os serviços e pedir orçamento sem ler a página nem preencher o formulário.
// Navegadores sem WebMCP simplesmente ignoram.
import { readVisit } from './visita';
import { buildAgentData } from './agent';
import { SERVICE_OPTIONS, SITE } from './data/home';

interface ToolResult {
  content: { type: 'text'; text: string }[];
  isError?: boolean;
}

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
}

type ModelContext = { registerTool: (tool: WebMcpTool) => unknown };

const text = (value: string, isError = false): ToolResult => ({
  content: [{ type: 'text', text: value }],
  ...(isError && { isError: true }),
});

const consultarServicos: WebMcpTool = {
  name: 'consultar_servicos',
  description:
    'Lista os serviços de Daniel Bezerra (Google Ads, Meta Ads, sites, GA4 e SEO), preços, método, portfólio, perguntas frequentes e formas de contato.',
  inputSchema: { type: 'object', properties: {} },
  annotations: { readOnlyHint: true },
  execute: async () => text(JSON.stringify(buildAgentData(), null, 2)),
};

const solicitarOrcamento: WebMcpTool = {
  name: 'solicitar_orcamento',
  description:
    'Envia um pedido de orçamento para Daniel Bezerra, como o formulário de contato do site. Use só com os dados e o consentimento da pessoa. A resposta chega pelo WhatsApp ou e-mail em até 1 dia útil.',
  inputSchema: {
    type: 'object',
    properties: {
      nome: { type: 'string', description: 'Nome da pessoa.' },
      email: { type: 'string', format: 'email', description: 'E-mail para resposta.' },
      telefone: {
        type: 'string',
        description: 'WhatsApp com DDD, número brasileiro. Ex.: (61) 99999-9999.',
      },
      servicos: {
        type: 'array',
        items: { type: 'string', enum: [...SERVICE_OPTIONS] },
        minItems: 1,
        description: 'Serviços de interesse.',
      },
      mensagem: {
        type: 'string',
        description: 'Opcional: o que a empresa faz e o que precisa.',
      },
    },
    required: ['nome', 'email', 'telefone', 'servicos'],
  },
  execute: async (input) => {
    const servicos = Array.isArray(input.servicos) ? input.servicos.map(String) : [];
    const body = new FormData();
    body.set('etapa', '1');
    body.set('nome', String(input.nome ?? '').trim());
    body.set('email', String(input.email ?? '').trim());
    body.set('telefone', String(input.telefone ?? '').trim());
    body.set('servico', servicos.join(', '));
    const mensagem = String(input.mensagem ?? '').trim();
    if (mensagem) body.set('mensagem', mensagem);
    body.set('visita', readVisit());

    try {
      const response = await fetch('/api/contato.php', { method: 'POST', body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        return text(data.erro || `Não foi possível enviar agora. Tente pelo WhatsApp: https://wa.me/${SITE.whatsappNumber}`, true);
      }

      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'form_contato_enviado',
        form_id: 'webmcp',
        form_nome: 'Orçamento',
        servico: servicos.join(', '),
        origem: 'webmcp',
        etapa: 1,
      });
      return text('Pedido enviado. Daniel responde pessoalmente em até 1 dia útil.');
    } catch {
      return text(`Sem conexão com o servidor de envio. Tente pelo WhatsApp: https://wa.me/${SITE.whatsappNumber}`, true);
    }
  },
};

export function registerWebMcpTools(): void {
  const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (typeof modelContext?.registerTool !== 'function') return;

  for (const tool of [consultarServicos, solicitarOrcamento]) {
    try {
      modelContext.registerTool(tool);
    } catch (error) {
      console.warn(`WebMCP: não foi possível registrar ${tool.name}`, error);
    }
  }
}

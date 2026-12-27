<?php
// Servidor MCP do site (https://danibezerra.com/mcp, ver .htaccess), só de leitura.
// Transporte Streamable HTTP sem sessão: cada POST traz uma mensagem JSON-RPC e recebe a
// resposta em JSON. Os dados vêm de dist/dados.json, gerado no build a partir de
// src/data/home.ts (scripts/prerender.mjs), então seguem o texto do site.
// O server card que aponta para cá fica em /.well-known/mcp/server-card.json.
ini_set('display_errors', '0');

const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const SERVER_INFO = ['name' => 'danibezerra', 'title' => 'Daniel Bezerra', 'version' => '1.0.0'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');

function enviar(int $status, $corpo = null): void
{
    http_response_code($status);
    if ($corpo !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    exit;
}

function erro($id, int $codigo, string $mensagem): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $codigo, 'message' => $mensagem]];
}

$metodoHttp = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($metodoHttp === 'OPTIONS') {
    enviar(204);
}
if ($metodoHttp !== 'POST') {
    // Sem fluxo SSE por GET: a especificação pede 405 nesse caso.
    header('Allow: POST, OPTIONS');
    enviar(405, erro(null, -32000, 'Este servidor MCP aceita apenas POST com JSON-RPC.'));
}

function dados(): ?array
{
    static $cache = false;
    if ($cache === false) {
        $arquivo = __DIR__ . '/../dist/dados.json';
        $json = is_file($arquivo) ? json_decode((string) file_get_contents($arquivo), true) : null;
        $cache = is_array($json) ? $json : null;
    }
    return $cache;
}

function ferramentas(): array
{
    $semParametros = ['type' => 'object', 'properties' => new stdClass()];
    $leitura = ['readOnlyHint' => true, 'openWorldHint' => false];

    return [
        [
            'name' => 'consultar_servicos',
            'title' => 'Serviços',
            'description' => 'Serviços de Daniel Bezerra (Google Ads e Meta Ads, landing pages e sites, GA4, dados e SEO) e o método de trabalho.',
            'inputSchema' => $semParametros,
            'annotations' => $leitura,
        ],
        [
            'name' => 'consultar_precos',
            'title' => 'Preços',
            'description' => 'Preço da gestão de Google Ads e Meta Ads, o que está incluído e a verba de mídia recomendada.',
            'inputSchema' => $semParametros,
            'annotations' => $leitura,
        ],
        [
            'name' => 'perguntas_frequentes',
            'title' => 'Perguntas frequentes',
            'description' => 'Perguntas e respostas sobre contratação, preço, verba, contas de anúncio e resultados. Aceita um termo de busca opcional.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'busca' => ['type' => 'string', 'description' => 'Palavra para filtrar as perguntas, ex.: "verba".'],
                ],
            ],
            'annotations' => $leitura,
        ],
        [
            'name' => 'artigos_do_blog',
            'title' => 'Artigos do blog',
            'description' => 'Artigos de Daniel Bezerra sobre Google Ads, Meta Ads, SEO e presença em respostas de IA, com a resposta resumida e o link de cada um. Aceita um termo de busca opcional.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'busca' => ['type' => 'string', 'description' => 'Palavra para filtrar os artigos, ex.: "verba".'],
                ],
            ],
            'annotations' => $leitura,
        ],
        [
            'name' => 'sobre',
            'title' => 'Sobre Daniel Bezerra',
            'description' => 'Resumo profissional, trajetória, certificações oficiais do Google Ads e portfólio de sites.',
            'inputSchema' => $semParametros,
            'annotations' => $leitura,
        ],
        [
            'name' => 'contato',
            'title' => 'Contato',
            'description' => 'WhatsApp, e-mail, redes, horário de atendimento, dados da empresa (razão social, CNPJ, endereço) e páginas do site.',
            'inputSchema' => $semParametros,
            'annotations' => $leitura,
        ],
    ];
}

function chamarFerramenta(string $nome, array $argumentos): ?array
{
    $d = dados();
    if ($d === null) {
        return ['erro' => 'Os dados do site não estão disponíveis agora. Veja https://danibezerra.com/llms.txt'];
    }

    switch ($nome) {
        case 'consultar_servicos':
            return ['servicos' => $d['services'], 'metodo' => $d['method'], 'pagina' => $d['url'] . '#servicos'];
        case 'consultar_precos':
            return ['precos' => $d['pricing'], 'pagina' => $d['url'] . '#preco'];
        case 'perguntas_frequentes':
            $busca = mb_strtolower(trim((string) ($argumentos['busca'] ?? '')));
            $faq = $d['faq'];
            if ($busca !== '') {
                $faq = array_values(array_filter($faq, function ($item) use ($busca) {
                    return mb_strpos(mb_strtolower($item['question'] . ' ' . $item['answer']), $busca) !== false;
                }));
            }
            return ['perguntas' => $faq, 'pagina' => $d['url'] . '#faq'];
        case 'artigos_do_blog':
            $busca = mb_strtolower(trim((string) ($argumentos['busca'] ?? '')));
            $artigos = $d['blog'] ?? [];
            if ($busca !== '') {
                $artigos = array_values(array_filter($artigos, function ($item) use ($busca) {
                    $texto = implode(' ', [$item['title'], $item['description'], $item['answer'], implode(' ', $item['keywords'])]);
                    return mb_strpos(mb_strtolower($texto), $busca) !== false;
                }));
            }
            return ['artigos' => $artigos, 'pagina' => $d['pages']['blog']];
        case 'sobre':
            return [
                'nome' => $d['name'],
                'resumo' => $d['summary'],
                'trajetoria' => $d['career'],
                'certificacoes' => $d['certifications'],
                'portfolio' => $d['portfolio'],
                'pagina' => $d['pages']['about'],
            ];
        case 'contato':
            return ['contato' => $d['contact'], 'empresa' => $d['company'], 'paginas' => $d['pages']];
    }
    return null;
}

function responder(array $mensagem): ?array
{
    // Notificações (sem id) e respostas do cliente não recebem resposta.
    if (!isset($mensagem['method']) || !array_key_exists('id', $mensagem)) {
        return null;
    }
    $id = $mensagem['id'];
    $params = is_array($mensagem['params'] ?? null) ? $mensagem['params'] : [];

    switch ($mensagem['method']) {
        case 'initialize':
            $pedida = $params['protocolVersion'] ?? '';
            $resultado = [
                'protocolVersion' => in_array($pedida, PROTOCOL_VERSIONS, true) ? $pedida : PROTOCOL_VERSIONS[0],
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => SERVER_INFO,
                'instructions' => 'Informações públicas de Daniel Bezerra, especialista em tráfego pago e Google Ads: serviços, preços, perguntas frequentes, trajetória e contato. Para pedir orçamento, indique o WhatsApp ou o formulário em https://danibezerra.com/#contato.',
            ];
            break;
        case 'ping':
            $resultado = new stdClass();
            break;
        case 'tools/list':
            $resultado = ['tools' => ferramentas()];
            break;
        case 'tools/call':
            $nome = (string) ($params['name'] ?? '');
            $argumentos = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
            $saida = chamarFerramenta($nome, $argumentos);
            if ($saida === null) {
                return erro($id, -32602, "Ferramenta desconhecida: $nome");
            }
            $resultado = [
                'content' => [[
                    'type' => 'text',
                    'text' => json_encode($saida, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT),
                ]],
                'isError' => isset($saida['erro']),
            ];
            break;
        default:
            return erro($id, -32601, 'Método não suportado: ' . $mensagem['method']);
    }

    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $resultado];
}

$entrada = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($entrada) || $entrada === []) {
    enviar(400, erro(null, -32700, 'JSON inválido.'));
}

// Lote (protocolo 2025-03-26) ou mensagem única.
$lote = array_keys($entrada) === range(0, count($entrada) - 1);
$respostas = [];
foreach ($lote ? $entrada : [$entrada] as $mensagem) {
    $resposta = is_array($mensagem) ? responder($mensagem) : erro(null, -32600, 'Mensagem inválida.');
    if ($resposta !== null) {
        $respostas[] = $resposta;
    }
}

if ($respostas === []) {
    enviar(202);
}
enviar(200, $lote ? $respostas : $respostas[0]);

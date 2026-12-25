import type { ReactNode } from 'react';
import { WHATSAPP_PATH } from './Icons';
import { ProductArt, type Product } from './ProductArt';

// Filme de 14s em SVG, só com cores chapadas: os produtos entram em cena, vão para o
// catálogo, o cliente adiciona dois, envia o pedido no WhatsApp e a câmera abre para os
// resultados. Sem animação, fica parado no quadro final.

/** Posiciona no SVG e anima em um grupo interno, para o CSS não apagar a posição. */
function At({
  x,
  y,
  className,
  outer,
  children,
}: {
  x: number;
  y: number;
  className: string;
  outer?: string;
  children: ReactNode;
}) {
  return (
    <g className={outer} transform={`translate(${x} ${y})`}>
      <g className={className}>{children}</g>
    </g>
  );
}

const PRODUCTS: { name: Product; x: number; y: number; tint: string; price: string }[] = [
  { name: 'sneaker', x: 208, y: 132, tint: '#ffe3da', price: 'R$ 89' },
  { name: 'headphones', x: 292, y: 132, tint: '#e0e6ff', price: 'R$ 120' },
  { name: 'bag', x: 208, y: 272, tint: '#e4f3da', price: 'R$ 59' },
  { name: 'perfume', x: 292, y: 272, tint: '#fbe1ec', price: 'R$ 75' },
];

function WhatsAppGlyph({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24">
      <path fill="#fff" d={WHATSAPP_PATH} />
    </svg>
  );
}

function Card({ width, height }: { width: number; height: number }) {
  return <rect fill="#fff" x={-width / 2} y={-height / 2} width={width} height={height} rx="16" />;
}

export function CatalogStage() {
  return (
    <div className="service-stage cat-stage" aria-hidden="true">
      <svg className="cat-film" viewBox="0 0 500 440" focusable="false">
        <defs>
          <clipPath id="cat-screen">
            <rect x="158" y="32" width="184" height="376" rx="23" />
          </clipPath>
        </defs>

        {/* Luzes de estúdio */}
        <path className="cat-beam cat-beam-1" fill="#fff" d="M60-20h70l150 480H120z" />
        <path className="cat-beam cat-beam-2" fill="#fff" d="M370-20h70L380 460H220z" />

        <g className="cat-scene">
          <At x={250} y={220} className="cat-cam">
            <g transform="translate(-250 -220)">
              {/* Celular e catálogo */}
              <g className="cat-device">
                <rect fill="#05070b" x="150" y="24" width="200" height="392" rx="31" />
                <rect fill="#fff" x="158" y="32" width="184" height="376" rx="23" />
                <rect fill="#05070b" x="223" y="38" width="54" height="13" rx="6.5" />
                <text x="170" y="69" fontSize="15" fontWeight="700">
                  Sua loja
                </text>
                <path fill="none" stroke="#0b0d12" strokeWidth="2.2" strokeLinejoin="round" d="M310 59h18l-2 14h-14zM314 59a5 6 0 0 1 10 0" />
                {PRODUCTS.map((item) => (
                  <g key={item.name}>
                    <rect fill={item.tint} x={item.x - 40} y={item.y - 50} width="80" height="100" rx="14" />
                    <text x={item.x - 40} y={item.y + 68} fontSize="12" fontWeight="600">
                      {item.price}
                    </text>
                    <circle fill="#0b0d12" cx={item.x + 30} cy={item.y + 63} r="9" />
                    <path stroke="#fff" strokeWidth="1.8" strokeLinecap="round" d={`M${item.x + 26} ${item.y + 63}h8M${item.x + 30} ${item.y + 59}v8`} />
                  </g>
                ))}
                <At x={250} y={378} className="cat-send">
                  <rect fill="#0b7a3e" x="-82" y="-17" width="164" height="34" rx="17" />
                  <WhatsAppGlyph x={-59} y={-8} size={16} />
                  <text x="10" y="4.5" fontSize="12.5" fontWeight="600" fill="#fff" textAnchor="middle">
                    Enviar pedido
                  </text>
                </At>
              </g>

              {/* Produtos: entram grandes em cena e pousam nos cartões */}
              {PRODUCTS.map((item, index) => (
                <At key={item.name} x={item.x} y={item.y} className={`cat-product cat-product-${index + 1}`}>
                  <g className="cat-float">
                    <ProductArt name={item.name} />
                  </g>
                </At>
              ))}

              {/* Itens voando para a sacola: X e Y separados formam o arco */}
              {PRODUCTS.slice(0, 2).map((item, index) => (
                <At key={item.name} x={item.x} y={item.y} className={`cat-fly-x cat-fly-x-${index + 1}`}>
                  <g className={`cat-fly-y cat-fly-y-${index + 1}`}>
                    <ProductArt name={item.name} />
                  </g>
                </At>
              ))}
              <At x={329} y={55} className="cat-badge cat-badge-1">
                <circle fill="#c23a1e" r="8.5" />
                <text y="3.6" fontSize="10.5" fontWeight="700" fill="#fff" textAnchor="middle">
                  1
                </text>
              </At>
              <At x={329} y={55} className="cat-badge cat-badge-2">
                <circle fill="#c23a1e" r="8.5" />
                <text y="3.6" fontSize="10.5" fontWeight="700" fill="#fff" textAnchor="middle">
                  2
                </text>
              </At>

              {/* Conversa no WhatsApp */}
              <g clipPath="url(#cat-screen)">
                <g className="cat-chat">
                  <rect fill="#efe8de" x="158" y="32" width="184" height="376" />
                  <rect fill="#0b6156" x="158" y="32" width="184" height="54" />
                  <WhatsAppGlyph x={169} y={54} size={21} />
                  <text x="197" y="69" fontSize="13" fontWeight="600" fill="#fff">
                    WhatsApp da loja
                  </text>
                  <At x={263} y={160} className="cat-msg cat-msg-1">
                    <rect fill="#d9fdd3" x="-69" y="-58" width="138" height="116" rx="12" />
                    <rect fill="#ffe3da" x="-61" y="-50" width="58" height="46" rx="8" />
                    <rect fill="#e0e6ff" x="3" y="-50" width="58" height="46" rx="8" />
                    <g transform="translate(-32 -28) scale(.66)">
                      <ProductArt name="sneaker" />
                    </g>
                    <g transform="translate(32 -28) scale(.62)">
                      <ProductArt name="headphones" />
                    </g>
                    <text x="-59" y="14" fontSize="11.5" fontWeight="600">
                      Pedido: 2 itens
                    </text>
                    <text x="-59" y="30" fontSize="11.5" fill="#3d4654">
                      Cupom BEMVINDO10
                    </text>
                    <text x="-59" y="48" fontSize="14" fontWeight="700">
                      R$ 188,10
                    </text>
                  </At>
                  <At x={204} y={244} className="cat-typing">
                    <rect fill="#fff" x="-34" y="-13" width="50" height="26" rx="13" />
                    <circle className="cat-dot" fill="#6b7483" cx="-21" cy="0" r="3" />
                    <circle className="cat-dot cat-dot-2" fill="#6b7483" cx="-9" cy="0" r="3" />
                    <circle className="cat-dot cat-dot-3" fill="#6b7483" cx="3" cy="0" r="3" />
                  </At>
                  <At x={234} y={258} className="cat-msg cat-msg-2">
                    <rect fill="#fff" x="-64" y="-26" width="138" height="52" rx="12" />
                    <text x="-54" y="-5" fontSize="11.5">
                      Pedido confirmado!
                    </text>
                    <text x="-54" y="13" fontSize="11.5">
                      Entrego hoje às 17h.
                    </text>
                  </At>
                </g>
              </g>

              {/* Toque do cliente */}
              <g className="cat-touch">
                <circle className="cat-ripple" r="13" />
                <circle className="cat-finger" r="10" />
              </g>
            </g>
          </At>

          {/* Plano aberto: o que acontece em volta da venda */}
          <At x={77} y={118} className="cat-card cat-card-1" outer="cat-at--card-1">
            <Card width={128} height={84} />
            <g transform="translate(0 -12)">
              <ProductArt name="sneaker" />
            </g>
            <rect fill="#0b0d12" x="-36" y="17" width="72" height="19" rx="9.5" />
            <text y="30.5" fontSize="11" fontWeight="600" fill="#fff" textAnchor="middle">
              Anúncio
            </text>
          </At>
          <At x={423} y={104} className="cat-card cat-card-2" outer="cat-at--card-2">
            <Card width={132} height={62} />
            <circle fill="#0b7a3e" cx="-44" r="13" />
            <path fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m-50 0 4 4 8-8" />
            <text x="-25" y="-3" fontSize="11" fontWeight="600">
              Novo pedido
            </text>
            <text x="-25" y="12" fontSize="11" fill="#566070">
              R$ 188,10
            </text>
          </At>
          <At x={77} y={304} className="cat-card cat-card-3" outer="cat-at--card-3">
            <Card width={128} height={66} />
            <text y="-9" fontSize="11" textAnchor="middle" fill="#566070">
              Cupom aplicado
            </text>
            <rect fill="#ffc94d" x="-52" y="1" width="104" height="22" rx="6" />
            <text y="16" fontSize="11.5" fontWeight="700" textAnchor="middle">
              BEMVINDO10
            </text>
          </At>
          <At x={423} y={296} className="cat-card cat-card-4" outer="cat-at--card-4">
            <Card width={132} height={118} />
            <text x="-52" y="-37" fontSize="11" fontWeight="600">
              Painel de análise
            </text>
            {[20, 32, 27, 46, 62].map((height, index) => (
              <rect
                key={height}
                className={`cat-bar cat-bar-${index + 1}`}
                fill={index === 4 ? '#3d5afe' : '#c9d3ff'}
                x={-52 + index * 22}
                y={46 - height}
                width="16"
                height={height}
                rx="4"
              />
            ))}
          </At>
        </g>
      </svg>
    </div>
  );
}

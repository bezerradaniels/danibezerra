import { ProductArt, type Product } from './ProductArt';

// Onde cada produto espia para fora da sacola: os quatro últimos que entraram.
const SLOTS = [
  { x: 62, y: 44, r: -14 },
  { x: 138, y: 44, r: 13 },
  { x: 88, y: 36, r: -4 },
  { x: 114, y: 38, r: 7 },
];

/** Sacola do pedido, com a inicial da loja e os produtos escolhidos. */
export function DemoBag({ products, initial }: { products: Product[]; initial: string }) {
  return (
    <svg className="demo-bag" viewBox="0 0 200 134" aria-hidden="true">
      <path fill="none" stroke="#085c2e" strokeWidth="5" d="M76 66V40a24 24 0 0 1 48 0v26" />
      <path fill="#085c2e" d="M38 62h124v8H38z" />
      {products.slice(-SLOTS.length).map((name, index) => {
        const slot = SLOTS[index];
        return (
          <g key={name} transform={`translate(${slot.x} ${slot.y}) rotate(${slot.r})`}>
            <g className="demo-bag-item">
              <ProductArt name={name} />
            </g>
          </g>
        );
      })}
      <path fill="#0b7a3e" d="M38 66h124l6 58q1 8-7 8H39q-8 0-7-8z" />
      <text x="100" y="114" textAnchor="middle" fontSize="42" fontWeight="700" fill="#fff">
        {initial}
      </text>
    </svg>
  );
}

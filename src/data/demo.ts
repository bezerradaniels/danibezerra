import type { Product } from '../components/ProductArt';

// Loja fictícia da demonstração. Os preços batem com os da animação do hero em /catalogo/.
export type DemoCategory = 'Calçados e roupas' | 'Acessórios' | 'Casa e beleza';

export interface DemoProduct {
  id: Product;
  name: string;
  detail: string;
  price: number;
  category: DemoCategory;
  tint: string;
}

export const DEMO_CATEGORIES: DemoCategory[] = ['Calçados e roupas', 'Acessórios', 'Casa e beleza'];

export const DEMO_PRODUCTS: DemoProduct[] = [
  { id: 'sneaker', name: 'Tênis casual', detail: 'Do 34 ao 43', price: 89, category: 'Calçados e roupas', tint: '#ffe3da' },
  { id: 'headphones', name: 'Fone sem fio', detail: 'Azul ou preto', price: 120, category: 'Acessórios', tint: '#e0e6ff' },
  { id: 'bag', name: 'Bolsa de ombro', detail: 'Alça regulável', price: 59, category: 'Acessórios', tint: '#e4f3da' },
  { id: 'perfume', name: 'Perfume floral', detail: 'Frasco de 50 ml', price: 75, category: 'Casa e beleza', tint: '#fbe1ec' },
  { id: 'tee', name: 'Camiseta listrada', detail: 'Do P ao GG', price: 49, category: 'Calçados e roupas', tint: '#dcf0fa' },
  { id: 'cap', name: 'Boné clássico', detail: 'Tamanho único', price: 45, category: 'Acessórios', tint: '#e9e1fd' },
  { id: 'watch', name: 'Relógio de pulso', detail: 'Pulseira de silicone', price: 139, category: 'Acessórios', tint: '#d9f0ec' },
  { id: 'mug', name: 'Caneca de cerâmica', detail: '300 ml', price: 32, category: 'Casa e beleza', tint: '#fff0cc' },
];

export const DEMO_COUPON = { code: 'BEMVINDO10', rate: 0.1 };

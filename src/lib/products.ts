import type { Product } from './types';
import { supabaseAdmin, isConfigured } from './supabase/server';

/** Catalogo de contingencia: a loja funciona mesmo sem o Supabase configurado. */
export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'local-1', slug: 'pacote-250g', name: 'Pacote 250g',
    tagline: 'Torra fresca, moído na hora do pedido',
    description:
      'Café 100% arábica de Minas Gerais, torrado e moído. Embalagem de 250g com válvula desgaseificadora, que deixa o gás da torra sair sem deixar o oxigênio entrar. Rende cerca de 20 xícaras.',
    price_cents: 3300, compare_at_cents: null, units: 1, weight_grams: 280, stock: 30,
    free_shipping: false, is_subscription: false, badge: null, active: true, sort: 1,
  },
  {
    id: 'local-2', slug: 'dupla-500g', name: 'Dupla — 2×250g',
    tagline: 'Dois pacotes, R$ 32 cada',
    description: 'Dois pacotes de 250g. Para quem toma café todo dia e não quer ficar sem.',
    price_cents: 6400, compare_at_cents: 6600, units: 2, weight_grams: 560, stock: 15,
    free_shipping: false, is_subscription: false, badge: 'ECONOMIA', active: true, sort: 2,
  },
  {
    id: 'local-3', slug: 'trio-750g', name: 'Trio — 3×250g',
    tagline: 'Três pacotes, R$ 31 cada',
    description: 'O formato mais pedido: café fresco por quase um mês inteiro, numa entrega só.',
    price_cents: 9300, compare_at_cents: 9900, units: 3, weight_grams: 840, stock: 10,
    free_shipping: false, is_subscription: false, badge: 'MAIS VENDIDO', active: true, sort: 3,
  },
  {
    id: 'local-4', slug: 'caixa-1kg', name: 'Caixa — 4×250g',
    tagline: 'Quatro pacotes, R$ 30 cada — o melhor preço',
    description: 'Um quilo de café 100% arábica torrado e moído, dividido em quatro pacotes de 250g para manter o frescor. O menor preço por pacote da loja.',
    price_cents: 12000, compare_at_cents: 13200, units: 4, weight_grams: 1120, stock: 8,
    free_shipping: false, is_subscription: false, badge: 'MELHOR PREÇO', active: true, sort: 4,
  },
  {
    id: 'local-5', slug: 'assinatura-mensal', name: 'Assinatura Mensal — 4×250g',
    tagline: 'Seu café chega todo mês, sempre fresco',
    description: 'Um quilo de café por mês, torrado poucos dias antes da entrega. Você não precisa lembrar de pedir — e nunca fica sem. Cancele quando quiser.',
    price_cents: 12000, compare_at_cents: null, units: 4, weight_grams: 1120, stock: 99,
    free_shipping: false, is_subscription: true, badge: 'ASSINATURA', active: true, sort: 5,
  },
];

export async function getProducts(): Promise<Product[]> {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return FALLBACK_PRODUCTS;
  try {
    const { data, error } = await supabaseAdmin()
      .from('products').select('*').eq('active', true).order('sort');
    if (error || !data?.length) return FALLBACK_PRODUCTS;
    return data as Product[];
  } catch {
    return FALLBACK_PRODUCTS;
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

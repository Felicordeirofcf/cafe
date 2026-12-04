import type { ShippingOption } from './types';
import { SITE } from './site';

const digits = (v: string) => (v || '').replace(/\D/g, '');

/** Faixas de CEP atendidas por entrega em maos no Rio (capital + Grande Rio). */
const RIO_RANGES: [number, number][] = [
  [20000000, 23799999], // Rio de Janeiro capital
  [24000000, 24799999], // Niteroi / Sao Goncalo
  [25000000, 25275999], // Duque de Caxias / Sao Joao de Meriti
  [26000000, 26600999], // Nova Iguacu / Belford Roxo / Queimados
];

export const isRio = (cep: string) => {
  const n = Number(digits(cep));
  if (!n || digits(cep).length !== 8) return false;
  return RIO_RANGES.some(([a, b]) => n >= a && n <= b);
};

/** Caixa usada no envio, em funcao da quantidade de pacotes de 250g. */
export function boxFor(units: number) {
  if (units <= 2) return { height: 7, width: 15, length: 20 };
  if (units <= 4) return { height: 11, width: 16, length: 22 };
  if (units <= 8) return { height: 14, width: 20, length: 25 };
  return { height: 18, width: 25, length: 30 };
}

/** Tabela fixa de contingencia: usada quando nao ha token do Melhor Envio. */
const TABLE: Record<string, { base: number[]; days: number }> = {
  //            ate 500g, 1kg,  2kg,  5kg
  sudeste:   { base: [2200, 2600, 3200, 4200], days: 4 },
  sul:       { base: [2800, 3300, 3900, 5200], days: 6 },
  centro:    { base: [3000, 3600, 4300, 5800], days: 8 },
  nordeste:  { base: [3400, 4000, 4800, 6400], days: 9 },
  norte:     { base: [3800, 4600, 5600, 7400], days: 12 },
};

function regionOf(cep: string) {
  const d = digits(cep);
  const f = Number(d[0]);
  if ([0, 1, 2, 3].includes(f)) return 'sudeste';
  if ([8, 9].includes(f)) return 'sul';
  if (f === 7) return 'centro';
  if ([4, 5].includes(f)) return 'nordeste';
  return 'norte';
}

function tableQuote(cep: string, weightGrams: number): ShippingOption[] {
  const r = TABLE[regionOf(cep)];
  const w = weightGrams + 120; // embalagem
  const idx = w <= 500 ? 0 : w <= 1000 ? 1 : w <= 2000 ? 2 : 3;
  const extra = w > 5000 ? Math.ceil((w - 5000) / 1000) * 700 : 0;
  const price = r.base[idx] + extra;
  return [
    { id: 'tabela-pac', name: 'Entrega econômica', carrier: 'Correios', priceCents: price, days: r.days },
    { id: 'tabela-sedex', name: 'Entrega expressa', carrier: 'Correios', priceCents: Math.round(price * 1.75), days: Math.max(1, Math.round(r.days / 2)) },
  ];
}

type MEService = {
  id: number; name: string; price: string; custom_price?: string;
  delivery_time?: number; company?: { name?: string }; error?: string;
};

async function melhorEnvioQuote(cep: string, weightGrams: number, units: number): Promise<ShippingOption[]> {
  const token = process.env.MELHOR_ENVIO_TOKEN;
  if (!token) return [];
  const sandbox = process.env.MELHOR_ENVIO_SANDBOX === 'true';
  const base = sandbox ? 'https://sandbox.melhorenvio.com.br' : 'https://melhorenvio.com.br';
  const box = boxFor(units);

  try {
    const res = await fetch(`${base}/api/v2/me/shipment/calculate`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'User-Agent': `${SITE.name} (contato via site)`,
      },
      body: JSON.stringify({
        from: { postal_code: digits(process.env.ORIGIN_CEP || '20000000') },
        to: { postal_code: digits(cep) },
        package: { ...box, weight: Number(((weightGrams + 120) / 1000).toFixed(3)) },
      }),
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const data = (await res.json()) as MEService[];
    return (Array.isArray(data) ? data : [])
      .filter((s) => !s.error && (s.custom_price || s.price))
      .map((s) => ({
        id: `me-${s.id}`,
        name: `${s.company?.name ?? ''} ${s.name}`.trim(),
        carrier: s.company?.name ?? 'Melhor Envio',
        priceCents: Math.round(parseFloat(s.custom_price || s.price) * 100),
        days: s.delivery_time ?? null,
      }))
      .sort((a, b) => a.priceCents - b.priceCents);
  } catch {
    return [];
  }
}

export async function quoteShipping(opts: {
  cep: string;
  weightGrams: number;
  units: number;
  subtotalCents: number;
  hasFreeShippingItem?: boolean;
}): Promise<ShippingOption[]> {
  const { cep, weightGrams, units, subtotalCents, hasFreeShippingItem } = opts;
  const out: ShippingOption[] = [];

  if (isRio(cep)) {
    out.push({
      id: 'rio-combinar',
      name: 'Entrega em mãos no Rio',
      carrier: 'Entrega própria',
      priceCents: 0,
      days: null,
      toArrange: true,
      note: 'Valor e horário combinados por WhatsApp após o pedido.',
    });
  }

  const freeByCart = hasFreeShippingItem || subtotalCents >= SITE.freeShippingFromCents;
  if (freeByCart) {
    out.push({
      id: 'gratis',
      name: 'Frete grátis',
      carrier: 'Correios',
      priceCents: 0,
      days: regionOf(cep) === 'sudeste' ? 5 : 9,
      note: 'Incluído no valor do kit.',
    });
  }

  const me = await melhorEnvioQuote(cep, weightGrams, units);
  const paid = me.length ? me.slice(0, 4) : tableQuote(cep, weightGrams);
  out.push(...paid);

  return out;
}

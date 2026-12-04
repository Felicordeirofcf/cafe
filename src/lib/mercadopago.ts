import type { CartLine } from './types';
import { SITE } from './site';

type PrefResult = { id: string; init_point: string; sandbox_init_point: string };

export const mpConfigured = () => Boolean(process.env.MP_ACCESS_TOKEN);

export async function createPreference(params: {
  orderCode: string;
  lines: CartLine[];
  shippingCents: number;
  payer: { name: string; email: string; phone?: string };
}): Promise<{ url: string; id: string } | null> {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return null;

  const items = params.lines.map((l) => ({
    id: l.slug,
    title: l.name,
    quantity: l.quantity,
    currency_id: 'BRL',
    unit_price: Number((l.priceCents / 100).toFixed(2)),
  }));

  if (params.shippingCents > 0) {
    items.push({
      id: 'frete', title: 'Frete', quantity: 1, currency_id: 'BRL',
      unit_price: Number((params.shippingCents / 100).toFixed(2)),
    });
  }

  const res = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      items,
      external_reference: params.orderCode,
      payer: { name: params.payer.name, email: params.payer.email },
      back_urls: {
        success: `${SITE.url}/pedido/${params.orderCode}?status=sucesso`,
        pending: `${SITE.url}/pedido/${params.orderCode}?status=pendente`,
        failure: `${SITE.url}/pedido/${params.orderCode}?status=falha`,
      },
      auto_return: 'approved',
      notification_url: `${SITE.url}/api/webhooks/mercadopago`,
      statement_descriptor: SITE.shortName.toUpperCase(),
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as PrefResult;
  return { url: data.init_point || data.sandbox_init_point, id: data.id };
}

export async function getPayment(paymentId: string) {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return null;
  const res = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!res.ok) return null;
  return res.json();
}

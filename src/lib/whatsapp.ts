import { SITE, waLink } from './site';
import { brl } from './format';
import type { Order } from './types';

export const DEFAULT_TEMPLATES = [
  { key: 'pedido_confirmado', title: 'Pedido confirmado', body: 'Oi {{nome}}! Aqui é o {{loja}}. Seu pedido {{codigo}} foi confirmado — total de {{total}}. Já estou separando seu café e te aviso quando sair para entrega.' },
  { key: 'pagamento_pendente', title: 'Pagamento pendente', body: 'Oi {{nome}}! Seu pedido {{codigo}} está aguardando o pagamento. Qualquer dúvida me chama por aqui.' },
  { key: 'pedido_enviado', title: 'Pedido enviado', body: 'Oi {{nome}}! Seu pedido {{codigo}} saiu para entrega. Código de rastreio: {{rastreio}}.' },
  { key: 'entrega_rio', title: 'Combinar entrega no Rio', body: 'Oi {{nome}}! Sobre o pedido {{codigo}}: faço a entrega em mãos aqui no Rio. Qual o melhor dia e horário pra você?' },
  { key: 'recompra', title: 'Lembrete de recompra', body: 'Oi {{nome}}! Faz um mês que você pediu o café. Já está acabando? Tenho torra nova saindo essa semana.' },
  { key: 'torra_nova', title: 'Avisar torra nova', body: 'Oi {{nome}}! Saiu torra nova hoje. Se quiser garantir o seu, me avisa que eu separo.' },
];

export function renderTemplate(body: string, order: Partial<Order>) {
  return body
    .replace(/{{nome}}/g, (order.customer_name || '').split(' ')[0] || 'tudo bem')
    .replace(/{{loja}}/g, SITE.name)
    .replace(/{{codigo}}/g, order.code || '')
    .replace(/{{total}}/g, brl(order.total_cents || 0))
    .replace(/{{rastreio}}/g, order.tracking_code || 'em breve');
}

export function orderWaLink(order: Partial<Order>, body: string) {
  const phone = (order.customer_phone || '').replace(/\D/g, '');
  const full = phone.length <= 11 ? `55${phone}` : phone;
  return waLink(full, renderTemplate(body, order));
}

/** Disparo automatico via Z-API (opcional). Sem credencial, retorna false. */
export async function sendWhatsapp(phone: string, message: string): Promise<boolean> {
  const { ZAPI_INSTANCE, ZAPI_TOKEN, ZAPI_CLIENT_TOKEN } = process.env;
  if (!ZAPI_INSTANCE || !ZAPI_TOKEN) return false;
  const digits = phone.replace(/\D/g, '');
  const full = digits.length <= 11 ? `55${digits}` : digits;
  try {
    const res = await fetch(
      `https://api.z-api.io/instances/${ZAPI_INSTANCE}/token/${ZAPI_TOKEN}/send-text`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(ZAPI_CLIENT_TOKEN ? { 'Client-Token': ZAPI_CLIENT_TOKEN } : {}),
        },
        body: JSON.stringify({ phone: full, message }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

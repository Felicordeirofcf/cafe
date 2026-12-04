import Link from 'next/link';
import { CheckCircle2, Clock, MessageCircle, Package } from 'lucide-react';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { brl, fmtDate, STATUS_LABEL, STATUS_COLOR } from '@/lib/format';
import { SITE, waLink } from '@/lib/site';
import type { Order, OrderItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function load(code: string) {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  const db = supabaseAdmin();
  const { data: order } = await db.from('orders').select('*').eq('code', code).single();
  if (!order) return null;
  const { data: items } = await db.from('order_items').select('*').eq('order_id', order.id);
  return { order: order as Order, items: (items ?? []) as OrderItem[] };
}

export default async function PedidoPage({
  params, searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { code } = await params;
  const { status } = await searchParams;
  const data = await load(code);

  const pago = status === 'sucesso' || data?.order.status === 'paid';

  return (
    <div className="container-x max-w-3xl py-16">
      <div className="card p-8 text-center">
        {pago ? (
          <CheckCircle2 className="mx-auto h-14 w-14 text-moss" strokeWidth={1.4} />
        ) : (
          <Clock className="mx-auto h-14 w-14 text-caramel" strokeWidth={1.4} />
        )}

        <h1 className="h-display mt-5 text-3xl">
          {pago ? 'Pedido confirmado!' : 'Pedido registrado'}
        </h1>
        <p className="mt-2 text-espresso/60">
          {pago
            ? 'Já estou separando seu café da torra mais nova.'
            : 'Assim que o pagamento cair eu começo a separar seu café.'}
        </p>

        <p className="mt-6 inline-block rounded-full bg-cream-100 px-5 py-2 font-mono text-sm font-semibold tracking-wider">
          {code}
        </p>

        {data && (
          <>
            <span className={`badge mt-4 block w-fit mx-auto ${STATUS_COLOR[data.order.status]}`}>
              {STATUS_LABEL[data.order.status]}
            </span>

            <div className="mt-8 space-y-2 border-t border-espresso/10 pt-6 text-left text-sm">
              {data.items.map((i) => (
                <div key={i.id} className="flex justify-between">
                  <span className="text-espresso/65">{i.quantity}× {i.name}</span>
                  <span className="font-medium">{brl(i.unit_price_cents * i.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 text-espresso/65">
                <span>Frete {data.order.shipping_method ? `· ${data.order.shipping_method}` : ''}</span>
                <span>{data.order.shipping_to_arrange ? 'a combinar' : data.order.shipping_cents === 0 ? 'grátis' : brl(data.order.shipping_cents)}</span>
              </div>
              <div className="flex justify-between border-t border-espresso/10 pt-3 text-base font-semibold">
                <span>Total</span><span>{brl(data.order.total_cents)}</span>
              </div>
              <p className="pt-3 text-xs text-espresso/45">Feito em {fmtDate(data.order.created_at)}</p>
            </div>

            {data.order.shipping_to_arrange && (
              <div className="mt-6 rounded-xl bg-caramel/10 p-4 text-left text-sm text-espresso/75">
                <strong>Entrega em mãos no Rio.</strong> Me chama no WhatsApp que a gente
                combina o dia, o horário e o valor da entrega.
              </div>
            )}
          </>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={waLink(SITE.whatsapp, `Oi! Fiz o pedido ${code} no site.`)} target="_blank" rel="noreferrer" className="btn-accent">
            <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
          </a>
          <Link href="/conta" className="btn-ghost"><Package className="h-4 w-4" /> Meus pedidos</Link>
          <Link href="/loja" className="btn-ghost">Continuar comprando</Link>
        </div>
      </div>
    </div>
  );
}

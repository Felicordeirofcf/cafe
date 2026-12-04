import { MessageCircle } from 'lucide-react';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { brl, fmtDate, STATUS_LABEL, STATUS_COLOR } from '@/lib/format';
import { DEFAULT_TEMPLATES, orderWaLink } from '@/lib/whatsapp';
import { updateOrder } from '../actions';
import type { Order, OrderItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

const STATUSES = ['pending', 'paid', 'packed', 'shipped', 'delivered', 'canceled'];

export default async function AdminPedidos() {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return <div className="card p-8">Configure o Supabase para usar o painel.</div>;
  }
  const db = supabaseAdmin();
  const { data: ordersData } = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(100);
  const orders = (ordersData ?? []) as Order[];
  const ids = orders.map((o) => o.id);
  const { data: itemsData } = ids.length
    ? await db.from('order_items').select('*').in('order_id', ids)
    : { data: [] };
  const items = (itemsData ?? []) as OrderItem[];

  const tplEnviado = DEFAULT_TEMPLATES.find((t) => t.key === 'pedido_enviado')!;
  const tplRio = DEFAULT_TEMPLATES.find((t) => t.key === 'entrega_rio')!;

  return (
    <div className="space-y-5">
      <h1 className="h-display text-2xl">Pedidos</h1>

      {!orders.length && <div className="card p-8 text-center text-sm text-espresso/50">Nenhum pedido ainda.</div>}

      {orders.map((o) => {
        const its = items.filter((i) => i.order_id === o.id);
        return (
          <div key={o.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold">{o.code}</span>
                  <span className={`badge ${STATUS_COLOR[o.status]}`}>{STATUS_LABEL[o.status]}</span>
                  {o.shipping_to_arrange && <span className="badge bg-caramel/15 text-caramel-dark">Entrega Rio</span>}
                </div>
                <p className="mt-1.5 text-sm font-medium">{o.customer_name}</p>
                <p className="text-xs text-espresso/50">{o.customer_email} · {o.customer_phone}</p>
                <p className="mt-0.5 text-xs text-espresso/40">{fmtDate(o.created_at)}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-semibold">{brl(o.total_cents)}</p>
                <p className="text-xs text-espresso/50">
                  frete {o.shipping_to_arrange ? 'a combinar' : o.shipping_cents === 0 ? 'grátis' : brl(o.shipping_cents)}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 border-t border-espresso/8 pt-4 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-espresso/45">Itens</h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {its.map((i) => (
                    <li key={i.id} className="flex justify-between">
                      <span className="text-espresso/70">{i.quantity}× {i.name}</span>
                      <span>{brl(i.unit_price_cents * i.quantity)}</span>
                    </li>
                  ))}
                </ul>
                {o.address && (
                  <p className="mt-3 text-xs leading-relaxed text-espresso/55">
                    {o.address.street}, {o.address.number}
                    {o.address.complement ? ` — ${o.address.complement}` : ''}<br />
                    {o.address.district} · {o.address.city}/{o.address.state} · {o.address.cep}
                  </p>
                )}
                {o.notes && <p className="mt-2 rounded-lg bg-cream-100 p-2 text-xs text-espresso/70">Obs: {o.notes}</p>}
              </div>

              <div>
                <form action={updateOrder} className="space-y-3">
                  <input type="hidden" name="id" value={o.id} />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label">Status</label>
                      <select name="status" defaultValue={o.status} className="input">
                        {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="label">Código de rastreio</label>
                      <input name="tracking_code" defaultValue={o.tracking_code ?? ''} className="input" placeholder="AA123456789BR" />
                    </div>
                  </div>
                  <button className="btn-primary btn-sm w-full">Salvar</button>
                </form>

                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={orderWaLink(o, tplEnviado.body)} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                    <MessageCircle className="h-3.5 w-3.5" /> Avisar envio
                  </a>
                  {o.shipping_to_arrange && (
                    <a href={orderWaLink(o, tplRio.body)} target="_blank" rel="noreferrer" className="btn-accent btn-sm">
                      <MessageCircle className="h-3.5 w-3.5" /> Combinar entrega
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

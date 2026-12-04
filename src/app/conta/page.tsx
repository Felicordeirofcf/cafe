import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Package, Truck } from 'lucide-react';
import { supabaseServer, isConfigured } from '@/lib/supabase/server';
import { brl, fmtDate, STATUS_LABEL, STATUS_COLOR } from '@/lib/format';
import { SignOut } from '@/components/SignOut';
import type { Order } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Meus pedidos' };

export default async function Conta() {
  if (!isConfigured()) {
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <h1 className="h-display text-2xl">Área do cliente</h1>
        <p className="mt-3 text-espresso/60">
          Configure as variáveis do Supabase para ativar login e histórico de pedidos.
        </p>
        <Link href="/loja" className="btn-primary mt-6">Ver os kits</Link>
      </div>
    );
  }

  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');

  const { data } = await sb
    .from('orders').select('*').order('created_at', { ascending: false });
  const orders = (data ?? []) as Order[];

  return (
    <div className="container-x max-w-4xl py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="h-display text-3xl">Meus pedidos</h1>
          <p className="mt-1 text-sm text-espresso/50">{user.email}</p>
        </div>
        <SignOut />
      </div>

      {!orders.length ? (
        <div className="card mt-8 p-12 text-center">
          <Package className="mx-auto h-12 w-12 text-espresso/20" strokeWidth={1.3} />
          <p className="mt-4 text-espresso/60">Você ainda não fez nenhum pedido.</p>
          <Link href="/loja" className="btn-primary mt-6">Escolher um kit</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-semibold tracking-wide">{o.code}</p>
                  <p className="mt-0.5 text-xs text-espresso/45">{fmtDate(o.created_at)}</p>
                </div>
                <span className={`badge ${STATUS_COLOR[o.status]}`}>{STATUS_LABEL[o.status]}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/10 pt-4">
                <div className="text-sm text-espresso/60">
                  <p className="flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5" />
                    {o.shipping_to_arrange ? 'Entrega em mãos no Rio' : o.shipping_method || 'Correios'}
                  </p>
                  {o.tracking_code && (
                    <p className="mt-1">Rastreio: <span className="font-mono font-semibold text-espresso">{o.tracking_code}</span></p>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-display text-xl font-semibold">{brl(o.total_cents)}</span>
                  <Link href={`/pedido/${o.code}`} className="ml-4 text-sm font-semibold text-caramel-dark hover:underline">
                    Detalhes →
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

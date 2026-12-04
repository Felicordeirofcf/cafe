import Link from 'next/link';
import { TrendingUp, Package, Users, AlertTriangle } from 'lucide-react';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { brl, fmtDate, STATUS_LABEL, STATUS_COLOR } from '@/lib/format';
import type { Order, Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminHome() {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return <div className="card p-8">Configure o Supabase para usar o painel.</div>;
  }
  const db = supabaseAdmin();
  const { data: ordersData } = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(200);
  const { data: productsData } = await db.from('products').select('*').order('sort');

  const orders = (ordersData ?? []) as Order[];
  const products = (productsData ?? []) as Product[];

  const pagos = orders.filter((o) => ['paid', 'packed', 'shipped', 'delivered'].includes(o.status));
  const receita = pagos.reduce((a, o) => a + o.total_cents, 0);
  const ticket = pagos.length ? Math.round(receita / pagos.length) : 0;
  const pendentes = orders.filter((o) => o.status === 'pending').length;
  const clientes = new Set(orders.map((o) => o.customer_email)).size;
  const estoqueBaixo = products.filter((p) => p.stock <= 5 && !p.is_subscription);

  const cards = [
    { icon: TrendingUp, label: 'Receita confirmada', value: brl(receita), sub: `${pagos.length} pedidos pagos` },
    { icon: Package, label: 'Ticket médio', value: brl(ticket), sub: `${pendentes} aguardando pagamento` },
    { icon: Users, label: 'Clientes', value: String(clientes), sub: 'e-mails únicos' },
    { icon: AlertTriangle, label: 'Estoque baixo', value: String(estoqueBaixo.length), sub: 'produtos com 5 ou menos' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="h-display text-2xl">Visão geral</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="card p-5">
            <Icon className="h-5 w-5 text-caramel-dark" strokeWidth={1.6} />
            <p className="mt-3 text-xs uppercase tracking-wider text-espresso/45">{label}</p>
            <p className="font-display text-2xl font-semibold">{value}</p>
            <p className="text-xs text-espresso/45">{sub}</p>
          </div>
        ))}
      </div>

      {estoqueBaixo.length > 0 && (
        <div className="card border-amber-200 bg-amber-50 p-5">
          <h2 className="flex items-center gap-2 font-semibold text-amber-900">
            <AlertTriangle className="h-4 w-4" /> Repor estoque
          </h2>
          <ul className="mt-2 text-sm text-amber-900/80">
            {estoqueBaixo.map((p) => (
              <li key={p.id}>{p.name} — {p.stock} em estoque</li>
            ))}
          </ul>
          <Link href="/admin/produtos" className="mt-3 inline-block text-sm font-semibold text-amber-900 underline">
            Atualizar estoque
          </Link>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-espresso/8 px-5 py-4">
          <h2 className="font-semibold">Últimos pedidos</h2>
          <Link href="/admin/pedidos" className="text-sm font-semibold text-caramel-dark hover:underline">Ver todos →</Link>
        </div>
        {!orders.length ? (
          <p className="p-8 text-center text-sm text-espresso/50">Nenhum pedido ainda.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-100 text-left text-xs uppercase tracking-wider text-espresso/50">
                <tr>
                  <th className="px-5 py-3">Código</th><th className="px-5 py-3">Cliente</th>
                  <th className="px-5 py-3">Data</th><th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 8).map((o) => (
                  <tr key={o.id} className="border-t border-espresso/6">
                    <td className="px-5 py-3 font-mono text-xs font-semibold">{o.code}</td>
                    <td className="px-5 py-3">{o.customer_name}</td>
                    <td className="px-5 py-3 text-espresso/55">{fmtDate(o.created_at)}</td>
                    <td className="px-5 py-3"><span className={`badge ${STATUS_COLOR[o.status]}`}>{STATUS_LABEL[o.status]}</span></td>
                    <td className="px-5 py-3 text-right font-semibold">{brl(o.total_cents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

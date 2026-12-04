import { MessageCircle } from 'lucide-react';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { brl, fmtDate } from '@/lib/format';
import { DEFAULT_TEMPLATES, orderWaLink } from '@/lib/whatsapp';
import type { Order } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminClientes() {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return <div className="card p-8">Configure o Supabase para usar o painel.</div>;
  }
  const { data } = await supabaseAdmin().from('orders').select('*').order('created_at', { ascending: false });
  const orders = (data ?? []) as Order[];

  const map = new Map<string, { name: string; phone: string | null; email: string; pedidos: number; total: number; ultimo: string }>();
  for (const o of orders) {
    const k = o.customer_email;
    const cur = map.get(k);
    if (cur) {
      cur.pedidos += 1;
      cur.total += o.total_cents;
      cur.phone = cur.phone || o.customer_phone;
    } else {
      map.set(k, { name: o.customer_name, phone: o.customer_phone, email: k, pedidos: 1, total: o.total_cents, ultimo: o.created_at });
    }
  }
  const clientes = [...map.values()].sort((a, b) => b.total - a.total);
  const tpl = DEFAULT_TEMPLATES.find((t) => t.key === 'recompra')!;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="h-display text-2xl">Clientes</h1>
        <p className="mt-1 text-sm text-espresso/50">
          {clientes.length} clientes · ordenados por quanto já compraram
        </p>
      </div>

      {!clientes.length ? (
        <div className="card p-8 text-center text-sm text-espresso/50">Nenhum cliente ainda.</div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-cream-100 text-left text-xs uppercase tracking-wider text-espresso/50">
              <tr>
                <th className="px-5 py-3">Cliente</th><th className="px-5 py-3">Pedidos</th>
                <th className="px-5 py-3">Último</th><th className="px-5 py-3 text-right">Total gasto</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => (
                <tr key={c.email} className="border-t border-espresso/6">
                  <td className="px-5 py-3">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-espresso/45">{c.email}</p>
                  </td>
                  <td className="px-5 py-3">{c.pedidos}</td>
                  <td className="px-5 py-3 text-espresso/55">{fmtDate(c.ultimo)}</td>
                  <td className="px-5 py-3 text-right font-semibold">{brl(c.total)}</td>
                  <td className="px-5 py-3 text-right">
                    {c.phone && (
                      <a href={orderWaLink({ customer_name: c.name, customer_phone: c.phone }, tpl.body)}
                        target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                        <MessageCircle className="h-3.5 w-3.5" /> Recompra
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

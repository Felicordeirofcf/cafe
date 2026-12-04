import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { brl } from '@/lib/format';
import { updateProduct } from '../actions';
import type { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminProdutos() {
  if (!isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return <div className="card p-8">Configure o Supabase para usar o painel.</div>;
  }
  const { data } = await supabaseAdmin().from('products').select('*').order('sort');
  const products = (data ?? []) as Product[];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="h-display text-2xl">Produtos</h1>
        <p className="mt-1 text-sm text-espresso/50">
          Edite preço e estoque direto aqui. A loja atualiza na hora.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <form key={p.id} action={updateProduct} className="card p-5">
            <input type="hidden" name="id" value={p.id} />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold">{p.name}</h2>
                <p className="text-xs text-espresso/45">
                  {p.units} × 250g · {brl(Math.round(p.price_cents / p.units))} por pacote
                </p>
              </div>
              {p.badge && <span className="badge bg-espresso text-cream">{p.badge}</span>}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="label">Preço (R$)</label>
                <input name="price" defaultValue={(p.price_cents / 100).toFixed(2)} className="input" inputMode="decimal" />
              </div>
              <div>
                <label className="label">Estoque</label>
                <input name="stock" type="number" min={0} defaultValue={p.stock} className="input" />
              </div>
            </div>

            <label className="mt-3 flex items-center gap-2 text-sm text-espresso/70">
              <input type="checkbox" name="active" defaultChecked={p.active} className="accent-caramel" />
              Visível na loja
            </label>

            <button className="btn-primary btn-sm mt-4 w-full">Salvar</button>
          </form>
        ))}
      </div>
    </div>
  );
}

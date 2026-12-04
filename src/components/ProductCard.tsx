'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { PouchScene } from './art/PackShot';
import { brl } from '@/lib/format';
import { useCart } from '@/lib/cart';
import type { Product } from '@/lib/types';

export function ProductCard({ p, featured = false }: { p: Product; featured?: boolean }) {
  const add = useCart((s) => s.add);
  const [done, setDone] = useState(false);

  const perUnit = Math.round(p.price_cents / p.units);
  const save = p.compare_at_cents ? p.compare_at_cents - p.price_cents : 0;

  return (
    <article className={`card group relative flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift ${featured ? 'ring-2 ring-caramel' : ''}`}>
      {p.badge && (
        <span className={`badge absolute left-4 top-4 z-10 ${featured ? 'bg-caramel text-white' : 'bg-espresso text-cream'}`}>
          {p.badge}
        </span>
      )}

      <Link href={`/produto/${p.slug}`} className="relative block h-60 overflow-hidden bg-espresso">
        <PouchScene units={p.units} idx={p.units} className="h-full w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/produto/${p.slug}`}>
          <h3 className="h-display text-lg leading-snug">{p.name}</h3>
        </Link>
        {p.tagline && <p className="mt-1 text-sm text-espresso/55">{p.tagline}</p>}

        <div className="mt-4 flex items-end gap-2">
          <span className="font-display text-2xl font-semibold text-espresso">{brl(p.price_cents)}</span>
          {p.compare_at_cents && (
            <span className="pb-1 text-sm text-espresso/35 line-through">{brl(p.compare_at_cents)}</span>
          )}
          {p.is_subscription && <span className="pb-1.5 text-xs text-espresso/50">/mês</span>}
        </div>
        <p className="mt-0.5 text-xs text-espresso/45">
          {brl(perUnit)} por pacote de 250g{save > 0 && ` · economia de ${brl(save)}`}
        </p>

        <button
          onClick={() => { add(p); setDone(true); setTimeout(() => setDone(false), 1400); }}
          disabled={p.stock <= 0}
          className={`mt-5 w-full ${done ? 'btn bg-moss text-white' : 'btn-primary'}`}
        >
          {p.stock <= 0 ? 'Esgotado' : done ? <><Check className="h-4 w-4" /> No carrinho</> : <><Plus className="h-4 w-4" /> Adicionar</>}
        </button>
      </div>
    </article>
  );
}

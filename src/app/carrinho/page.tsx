'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart, cartTotals } from '@/lib/cart';
import { brl } from '@/lib/format';
import { SITE } from '@/lib/site';
import { Pouch } from '@/components/art/PackShot';

export default function Carrinho() {
  const { lines, setQty, remove } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { subtotalCents, count, hasFreeShippingItem } = cartTotals(lines);
  const faltaFrete = Math.max(0, SITE.freeShippingFromCents - subtotalCents);

  if (!mounted) return <div className="container-x py-24" />;

  if (!lines.length) {
    return (
      <div className="container-x py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-espresso/20" strokeWidth={1.3} />
        <h1 className="h-display mt-5 text-2xl">Seu carrinho está vazio</h1>
        <p className="mt-2 text-espresso/55">Escolha um kit e o café sai da torra mais nova.</p>
        <Link href="/loja" className="btn-primary mt-7">Ver os kits</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <h1 className="h-display text-3xl">Carrinho</h1>
      <p className="mt-1 text-sm text-espresso/50">{count} {count === 1 ? 'item' : 'itens'}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {lines.map((l) => (
            <li key={l.slug} className="card flex gap-4 p-4">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-100">
                <Pouch className="absolute inset-x-1 bottom-0 h-[88%] w-auto" />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/produto/${l.slug}`} className="font-semibold text-espresso hover:underline">{l.name}</Link>
                    <p className="text-xs text-espresso/45">
                      {brl(Math.round(l.priceCents / l.units))} por pacote
                      {l.isSubscription && ' · cobrança mensal'}
                    </p>
                  </div>
                  <button onClick={() => remove(l.slug)} className="rounded-lg p-1.5 text-espresso/35 hover:bg-cream-100 hover:text-rose-600" aria-label="Remover">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-espresso/15">
                    <button onClick={() => setQty(l.slug, l.quantity - 1)} className="p-2 text-espresso/60 hover:text-espresso" aria-label="Diminuir">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{l.quantity}</span>
                    <button onClick={() => setQty(l.slug, l.quantity + 1)} className="p-2 text-espresso/60 hover:text-espresso" aria-label="Aumentar">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-display text-lg font-semibold">{brl(l.priceCents * l.quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="h-display text-lg">Resumo</h2>

          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-espresso/60">Subtotal</dt>
              <dd className="font-semibold">{brl(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-espresso/60">Frete</dt>
              <dd className="text-espresso/60">
                {hasFreeShippingItem || faltaFrete === 0 ? 'Grátis' : 'calculado no checkout'}
              </dd>
            </div>
          </dl>

          {!hasFreeShippingItem && faltaFrete > 0 && (
            <div className="mt-4 rounded-xl bg-cream-100 p-3.5">
              <p className="text-xs text-espresso/65">
                Faltam <strong>{brl(faltaFrete)}</strong> para o frete grátis.
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-espresso/10">
                <div className="h-full rounded-full bg-caramel transition-all"
                  style={{ width: `${Math.min(100, (subtotalCents / SITE.freeShippingFromCents) * 100)}%` }} />
              </div>
            </div>
          )}

          <div className="mt-5 flex justify-between border-t border-espresso/10 pt-4">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl font-semibold">{brl(subtotalCents)}</span>
          </div>

          <Link href="/checkout" className="btn-primary mt-5 w-full">
            Finalizar pedido <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/loja" className="mt-3 block text-center text-sm text-espresso/55 hover:text-espresso">
            Continuar comprando
          </Link>
        </aside>
      </div>
    </div>
  );
}

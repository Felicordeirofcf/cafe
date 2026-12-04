'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import type { Product } from '@/lib/types';

export function AddToCart({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-espresso/15 bg-white">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-espresso/60 hover:text-espresso" aria-label="Diminuir">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-semibold">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="p-3 text-espresso/60 hover:text-espresso" aria-label="Aumentar">
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={() => { add(product, qty); setDone(true); setTimeout(() => setDone(false), 1600); }}
          disabled={product.stock <= 0}
          className={`flex-1 ${done ? 'btn bg-moss text-white' : 'btn-primary'}`}
        >
          {product.stock <= 0 ? 'Esgotado' : done ? <><Check className="h-4 w-4" /> Adicionado</> : <><ShoppingBag className="h-4 w-4" /> Adicionar ao carrinho</>}
        </button>
      </div>

      {done && (
        <Link href="/carrinho" className="mt-3 block text-center text-sm font-semibold text-caramel-dark hover:underline">
          Ir para o carrinho →
        </Link>
      )}
      {product.stock > 0 && product.stock <= 5 && (
        <p className="mt-3 text-sm text-caramel-dark">Restam {product.stock} em estoque.</p>
      )}
    </div>
  );
}

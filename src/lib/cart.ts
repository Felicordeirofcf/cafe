'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartLine, Product } from './types';

type CartState = {
  lines: CartLine[];
  add: (p: Product, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (p, qty = 1) =>
        set((s) => {
          const i = s.lines.findIndex((l) => l.slug === p.slug);
          if (i >= 0) {
            const lines = [...s.lines];
            lines[i] = { ...lines[i], quantity: lines[i].quantity + qty };
            return { lines };
          }
          return {
            lines: [
              ...s.lines,
              {
                slug: p.slug,
                name: p.name,
                priceCents: p.price_cents,
                quantity: qty,
                units: p.units,
                weightGrams: p.weight_grams,
                freeShipping: p.free_shipping,
                isSubscription: p.is_subscription,
              },
            ],
          };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          lines: qty <= 0
            ? s.lines.filter((l) => l.slug !== slug)
            : s.lines.map((l) => (l.slug === slug ? { ...l, quantity: qty } : l)),
        })),
      remove: (slug) => set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'cafe-cart' }
  )
);

export const cartTotals = (lines: CartLine[]) => {
  const subtotalCents = lines.reduce((a, l) => a + l.priceCents * l.quantity, 0);
  const weightGrams = lines.reduce((a, l) => a + l.weightGrams * l.quantity, 0);
  const units = lines.reduce((a, l) => a + l.units * l.quantity, 0);
  const count = lines.reduce((a, l) => a + l.quantity, 0);
  const hasFreeShippingItem = lines.some((l) => l.freeShipping);
  return { subtotalCents, weightGrams, units, count, hasFreeShippingItem };
};

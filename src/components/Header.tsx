'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { Logo } from './art/Logo';
import { useCart, cartTotals } from '@/lib/cart';

const NAV = [
  { href: '/loja', label: 'Loja' },
  { href: '/assinatura', label: 'Assinatura' },
  { href: '/sobre', label: 'O café' },
  { href: '/conta', label: 'Meus pedidos' },
];

export function Header() {
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  const { count } = cartTotals(lines);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/8 bg-cream/85 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Início"><Logo /></Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className="text-sm font-medium text-espresso/70 transition hover:text-espresso">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/conta" className="hidden rounded-full p-2.5 text-espresso/70 transition hover:bg-white hover:text-espresso sm:block" aria-label="Minha conta">
            <User className="h-5 w-5" />
          </Link>
          <Link href="/carrinho" className="relative rounded-full p-2.5 text-espresso transition hover:bg-white" aria-label="Carrinho">
            <ShoppingBag className="h-5 w-5" />
            {mounted && count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-caramel text-[0.65rem] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen((v) => !v)} className="rounded-full p-2.5 text-espresso md:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-espresso/8 bg-cream px-5 py-3 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-espresso/80">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

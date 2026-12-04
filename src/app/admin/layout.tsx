import Link from 'next/link';
import { LayoutDashboard, Package, Boxes, Users, MessageCircle, Store } from 'lucide-react';
import { LogoMark } from '@/components/art/Logo';

const NAV = [
  { href: '/admin', label: 'Visão geral', icon: LayoutDashboard },
  { href: '/admin/pedidos', label: 'Pedidos', icon: Package },
  { href: '/admin/produtos', label: 'Produtos', icon: Boxes },
  { href: '/admin/clientes', label: 'Clientes', icon: Users },
  { href: '/admin/whatsapp', label: 'WhatsApp', icon: MessageCircle },
];

export const metadata = { title: 'Painel' };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100">
      <div className="mx-auto flex max-w-[1400px] gap-6 px-4 py-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-6 rounded-xl2 border border-espresso/8 bg-white p-4 shadow-soft">
            <div className="flex items-center gap-2.5 px-2 pb-4">
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-base font-semibold">Painel</span>
            </div>
            <nav className="space-y-1">
              {NAV.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-espresso/70 transition hover:bg-cream-100 hover:text-espresso">
                  <Icon className="h-4 w-4" />{label}
                </Link>
              ))}
            </nav>
            <Link href="/" className="mt-4 flex items-center gap-3 rounded-xl border-t border-espresso/8 px-3 pt-4 text-sm text-espresso/50 hover:text-espresso">
              <Store className="h-4 w-4" /> Ver a loja
            </Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <nav className="mb-4 flex gap-2 overflow-x-auto lg:hidden">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href}
                className="whitespace-nowrap rounded-full border border-espresso/12 bg-white px-4 py-2 text-xs font-semibold">
                {label}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}

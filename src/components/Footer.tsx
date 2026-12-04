import Link from 'next/link';
import { Instagram, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';
import { Logo } from './art/Logo';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-espresso/10 bg-espresso text-cream">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">{SITE.description}</p>
          <div className="mt-5 flex gap-3">
            <a href={waLink(SITE.whatsapp, 'Oi! Vim pelo site e quero saber do café.')}
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold transition hover:bg-cream/10">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold transition hover:bg-cream/10">
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-caramel-light">Loja</h4>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><Link href="/loja" className="hover:text-cream">Todos os kits</Link></li>
            <li><Link href="/assinatura" className="hover:text-cream">Assinatura mensal</Link></li>
            <li><Link href="/carrinho" className="hover:text-cream">Carrinho</Link></li>
            <li><Link href="/conta" className="hover:text-cream">Meus pedidos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-caramel-light">Entrega</h4>
          <ul className="space-y-2 text-sm text-cream/60">
            <li>Entrega em mãos no Rio</li>
            <li>Correios para todo o Brasil</li>
            <li>Frete grátis acima de R$ 144</li>
            <li><Link href="/sobre" className="hover:text-cream">Como funciona</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-cream/40 sm:flex-row">
          <span>© {new Date().getFullYear()} {SITE.name}. Café de Minas, torrado e moído.</span>
          <span>Rio de Janeiro · RJ</span>
        </div>
      </div>
    </footer>
  );
}

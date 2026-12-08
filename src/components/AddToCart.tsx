import { MessageCircle } from 'lucide-react';
import { brl } from '@/lib/format';
import { SITE, waLink } from '@/lib/site';
import type { Product } from '@/lib/types';

/** CTA direto para o WhatsApp, no lugar de carrinho e checkout. */
export function AddToCart({ product: p }: { product: Product }) {
  const msg = p.is_subscription
    ? `Oi! Quero assinar o plano mensal de ${p.units}×250g (${brl(p.price_cents)}/mês).`
    : `Oi! Quero pedir: ${p.name} — ${brl(p.price_cents)}.`;

  return (
    <div className="mt-8">
      <a href={waLink(SITE.whatsapp, msg)} target="_blank" rel="noreferrer" className="btn-primary w-full">
        <MessageCircle className="h-4 w-4" /> Pedir no WhatsApp
      </a>
      <p className="mt-3 text-center text-sm text-espresso/50">
        Combinamos entrega e pagamento por mensagem. Sem cadastro, sem carrinho.
      </p>
      {p.stock > 0 && p.stock <= 5 && (
        <p className="mt-2 text-center text-sm text-caramel-dark">Restam {p.stock} em estoque.</p>
      )}
    </div>
  );
}

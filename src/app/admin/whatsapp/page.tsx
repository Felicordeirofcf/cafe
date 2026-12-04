import { MessageCircle, Send, Users } from 'lucide-react';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { DEFAULT_TEMPLATES } from '@/lib/whatsapp';
import { SITE, waLink } from '@/lib/site';
import { blastWhatsapp } from '../actions';
import type { Order } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminWhatsapp() {
  const configured = isConfigured() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  let phones: string[] = [];

  if (configured) {
    const { data } = await supabaseAdmin().from('orders').select('customer_phone, customer_name');
    phones = [...new Set(((data ?? []) as Partial<Order>[])
      .map((o) => (o.customer_phone || '').replace(/\D/g, ''))
      .filter((p) => p.length >= 10))];
  }

  const zapiOn = Boolean(process.env.ZAPI_INSTANCE && process.env.ZAPI_TOKEN);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="h-display text-2xl">WhatsApp</h1>
        <p className="mt-1 text-sm text-espresso/50">
          Mensagens prontas e disparo para a sua base.
        </p>
      </div>

      <div className={`card p-5 ${zapiOn ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
        <p className="text-sm font-semibold">
          {zapiOn ? 'Disparo automático ativo (Z-API)' : 'Disparo automático desligado'}
        </p>
        <p className="mt-1 text-sm opacity-75">
          {zapiOn
            ? 'Pedidos novos e confirmações de pagamento saem sozinhos no WhatsApp.'
            : 'Sem ZAPI_INSTANCE e ZAPI_TOKEN, os botões abrem o WhatsApp Web com a mensagem pronta — você só aperta enviar.'}
        </p>
      </div>

      {/* templates */}
      <div className="card p-5">
        <h2 className="flex items-center gap-2 font-semibold">
          <MessageCircle className="h-4 w-4 text-caramel-dark" /> Mensagens prontas
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {DEFAULT_TEMPLATES.map((t) => (
            <div key={t.key} className="rounded-xl border border-espresso/10 bg-cream-100 p-4">
              <p className="text-sm font-semibold">{t.title}</p>
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-espresso/60">{t.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-espresso/45">
          Variáveis disponíveis: <code>{'{{nome}}'}</code>, <code>{'{{loja}}'}</code>,{' '}
          <code>{'{{codigo}}'}</code>, <code>{'{{total}}'}</code>, <code>{'{{rastreio}}'}</code>.
          Edite em <code>src/lib/whatsapp.ts</code> ou na tabela <code>whatsapp_templates</code>.
        </p>
      </div>

      {/* disparo */}
      <div className="card p-5">
        <h2 className="flex items-center gap-2 font-semibold">
          <Send className="h-4 w-4 text-caramel-dark" /> Disparo em massa
        </h2>
        <form action={blastWhatsapp} className="mt-4 space-y-4">
          <div>
            <label className="label">Mensagem</label>
            <textarea name="message" className="input min-h-28"
              placeholder="Saiu torra nova hoje. Quem quiser garantir, me chama." required />
          </div>
          <div>
            <label className="label">
              Números ({phones.length} da sua base, um por linha)
            </label>
            <textarea name="phones" className="input min-h-32 font-mono text-xs" defaultValue={phones.join('\n')} />
          </div>
          <button className="btn-primary btn-sm" disabled={!zapiOn}>
            {zapiOn ? 'Disparar agora' : 'Requer Z-API configurada'}
          </button>
        </form>
      </div>

      {/* links rapidos */}
      <div className="card p-5">
        <h2 className="flex items-center gap-2 font-semibold">
          <Users className="h-4 w-4 text-caramel-dark" /> Links rápidos
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={waLink(SITE.whatsapp, 'Teste de mensagem da loja.')} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
            Abrir meu WhatsApp
          </a>
          <a href={`https://wa.me/qr/`} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
            Gerar QR de contato
          </a>
        </div>
      </div>
    </div>
  );
}

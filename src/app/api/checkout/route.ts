import { NextResponse } from 'next/server';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { createPreference, mpConfigured } from '@/lib/mercadopago';
import { orderCode } from '@/lib/format';
import { sendWhatsapp, renderTemplate, DEFAULT_TEMPLATES } from '@/lib/whatsapp';
import { SITE } from '@/lib/site';
import type { CartLine } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const lines: CartLine[] = body.lines || [];
    if (!lines.length) return NextResponse.json({ error: 'Carrinho vazio' }, { status: 400 });

    const subtotal = lines.reduce((a, l) => a + l.priceCents * l.quantity, 0);
    const shipping = Number(body.shippingCents) || 0;
    const total = subtotal + shipping;
    const code = orderCode();

    const order = {
      code,
      user_id: body.userId || null,
      customer_name: String(body.name || '').trim(),
      customer_email: String(body.email || '').trim().toLowerCase(),
      customer_phone: String(body.phone || '').replace(/\D/g, ''),
      status: 'pending',
      payment_status: 'pending',
      subtotal_cents: subtotal,
      shipping_cents: shipping,
      total_cents: total,
      shipping_method: body.shippingName || null,
      shipping_carrier: body.shippingCarrier || null,
      shipping_days: body.shippingDays ?? null,
      shipping_to_arrange: Boolean(body.shippingToArrange),
      address: body.address || null,
      notes: body.notes || null,
    };

    // 1) grava o pedido (se o Supabase estiver configurado)
    if (isConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const db = supabaseAdmin();
      const { data: created, error } = await db.from('orders').insert(order).select('id').single();
      if (error) console.error('[checkout] erro ao gravar pedido:', error.message);

      if (created?.id) {
        await db.from('order_items').insert(
          lines.map((l) => ({
            order_id: created.id,
            slug: l.slug,
            name: l.name,
            unit_price_cents: l.priceCents,
            quantity: l.quantity,
            units: l.units,
            weight_grams: l.weightGrams,
          }))
        );
        await db.from('order_events').insert({
          order_id: created.id, status: 'pending', message: 'Pedido criado pelo site.',
        });
      }
    }

    // 2) avisa a loja no WhatsApp (se Z-API configurada)
    const aviso =
      `Novo pedido ${code}\n${order.customer_name} — ${(total / 100).toFixed(2)}\n` +
      lines.map((l) => `${l.quantity}x ${l.name}`).join('\n');
    await sendWhatsapp(SITE.whatsapp, aviso);

    // 3) avisa o cliente
    if (order.customer_phone) {
      const tpl = DEFAULT_TEMPLATES.find((t) => t.key === 'pedido_confirmado')!;
      await sendWhatsapp(
        order.customer_phone,
        renderTemplate(tpl.body, { ...order, total_cents: total } as never)
      );
    }

    // 4) gera o link de pagamento
    if (mpConfigured()) {
      const pref = await createPreference({
        orderCode: code,
        lines,
        shippingCents: shipping,
        payer: { name: order.customer_name, email: order.customer_email },
      });
      if (pref) return NextResponse.json({ code, checkoutUrl: pref.url });
    }

    // sem Mercado Pago: segue para a pagina do pedido (pagamento combinado no WhatsApp)
    return NextResponse.json({ code, checkoutUrl: null });
  } catch (e) {
    console.error('[checkout]', e);
    return NextResponse.json({ error: 'Falha ao criar o pedido' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getPayment } from '@/lib/mercadopago';
import { supabaseAdmin, isConfigured } from '@/lib/supabase/server';
import { sendWhatsapp, renderTemplate, DEFAULT_TEMPLATES } from '@/lib/whatsapp';

const MAP: Record<string, { status: string; payment_status: string }> = {
  approved: { status: 'paid', payment_status: 'approved' },
  pending: { status: 'pending', payment_status: 'pending' },
  in_process: { status: 'pending', payment_status: 'in_process' },
  rejected: { status: 'pending', payment_status: 'rejected' },
  cancelled: { status: 'canceled', payment_status: 'cancelled' },
  refunded: { status: 'canceled', payment_status: 'refunded' },
};

export async function POST(req: Request) {
  try {
    const url = new URL(req.url);
    let paymentId = url.searchParams.get('data.id') || url.searchParams.get('id');
    const body = await req.json().catch(() => ({} as Record<string, unknown>));
    const data = (body as { data?: { id?: string }; type?: string }).data;
    if (!paymentId && data?.id) paymentId = String(data.id);
    if (!paymentId) return NextResponse.json({ ok: true });

    const payment = await getPayment(paymentId);
    if (!payment) return NextResponse.json({ ok: true });

    const code = payment.external_reference as string | undefined;
    const mapped = MAP[payment.status as string] ?? { status: 'pending', payment_status: String(payment.status) };
    if (!code || !isConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: true });
    }

    const db = supabaseAdmin();
    const { data: order } = await db
      .from('orders')
      .update({
        ...mapped,
        payment_id: String(paymentId),
        payment_method: payment.payment_type_id ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq('code', code)
      .select('id, code, customer_name, customer_phone, total_cents')
      .single();

    if (order?.id) {
      await db.from('order_events').insert({
        order_id: order.id,
        status: mapped.status,
        message: `Mercado Pago: ${payment.status}`,
      });

      if (mapped.status === 'paid' && order.customer_phone) {
        const tpl = DEFAULT_TEMPLATES.find((t) => t.key === 'pedido_confirmado')!;
        await sendWhatsapp(order.customer_phone, renderTemplate(tpl.body, order as never));
      }
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[webhook mp]', e);
    return NextResponse.json({ ok: true });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true });
}

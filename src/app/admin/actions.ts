'use server';
import { revalidatePath } from 'next/cache';
import { supabaseAdmin } from '@/lib/supabase/server';
import { sendWhatsapp } from '@/lib/whatsapp';

export async function updateOrder(formData: FormData) {
  const id = String(formData.get('id'));
  const status = String(formData.get('status') || '');
  const tracking = String(formData.get('tracking_code') || '').trim();

  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (status) patch.status = status;
  patch.tracking_code = tracking || null;

  const db = supabaseAdmin();
  await db.from('orders').update(patch).eq('id', id);
  if (status) {
    await db.from('order_events').insert({ order_id: id, status, message: 'Atualizado no painel.' });
  }
  revalidatePath('/admin/pedidos');
  revalidatePath('/admin');
}

export async function updateProduct(formData: FormData) {
  const id = String(formData.get('id'));
  const price = Math.round(Number(String(formData.get('price')).replace(',', '.')) * 100);
  const stock = Number(formData.get('stock'));
  const active = formData.get('active') === 'on';

  await supabaseAdmin().from('products')
    .update({
      ...(Number.isFinite(price) && price > 0 ? { price_cents: price } : {}),
      ...(Number.isFinite(stock) ? { stock } : {}),
      active,
    })
    .eq('id', id);

  revalidatePath('/admin/produtos');
  revalidatePath('/loja');
  revalidatePath('/');
}

export async function blastWhatsapp(formData: FormData) {
  const message = String(formData.get('message') || '').trim();
  const phones = String(formData.get('phones') || '')
    .split(/[\n,;]+/).map((p) => p.replace(/\D/g, '')).filter((p) => p.length >= 10);
  if (!message || !phones.length) return;
  for (const p of phones) await sendWhatsapp(p, message);
  revalidatePath('/admin/whatsapp');
}

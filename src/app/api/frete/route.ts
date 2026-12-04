import { NextResponse } from 'next/server';
import { quoteShipping } from '@/lib/shipping';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const cep = String(body.cep || '').replace(/\D/g, '');
    if (cep.length !== 8) return NextResponse.json({ error: 'CEP inválido' }, { status: 400 });

    const options = await quoteShipping({
      cep,
      weightGrams: Number(body.weightGrams) || 280,
      units: Number(body.units) || 1,
      subtotalCents: Number(body.subtotalCents) || 0,
      hasFreeShippingItem: Boolean(body.hasFreeShippingItem),
    });
    return NextResponse.json({ options });
  } catch {
    return NextResponse.json({ error: 'Falha ao calcular o frete' }, { status: 500 });
  }
}

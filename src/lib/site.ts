export const SITE = {
  name: process.env.NEXT_PUBLIC_STORE_NAME || 'Sem Rótulo',
  shortName: 'SemRotulo',
  tagline: 'Sem rótulo. Só qualidade.',
  description:
    'Café 100% arábica de Minas Gerais, torrado e moído, em embalagem com válvula desgaseificadora. Sem rótulo: o investimento está no grão, não no papel.',
  whatsapp: process.env.NEXT_PUBLIC_STORE_WHATSAPP || '5521999999999',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  city: 'Rio de Janeiro',
  freeShippingFromCents: 18000,
};

export const waLink = (phone: string, text: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

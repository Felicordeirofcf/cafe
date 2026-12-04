export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  price_cents: number;
  compare_at_cents: number | null;
  units: number;
  weight_grams: number;
  stock: number;
  free_shipping: boolean;
  is_subscription: boolean;
  badge: string | null;
  active: boolean;
  sort: number;
};

export type CartLine = {
  slug: string;
  name: string;
  priceCents: number;
  quantity: number;
  units: number;
  weightGrams: number;
  freeShipping: boolean;
  isSubscription: boolean;
};

export type ShippingOption = {
  id: string;
  name: string;
  carrier: string;
  priceCents: number;
  days: number | null;
  note?: string;
  toArrange?: boolean;
};

export type Address = {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
};

export type OrderStatus =
  | 'pending' | 'paid' | 'packed' | 'shipped' | 'delivered' | 'canceled';

export type Order = {
  id: string;
  code: string;
  user_id: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  status: OrderStatus;
  payment_status: string;
  payment_id: string | null;
  payment_method: string | null;
  subtotal_cents: number;
  shipping_cents: number;
  discount_cents: number;
  total_cents: number;
  shipping_method: string | null;
  shipping_carrier: string | null;
  shipping_days: number | null;
  shipping_to_arrange: boolean;
  tracking_code: string | null;
  address: Address | null;
  notes: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  slug: string | null;
  name: string;
  unit_price_cents: number;
  quantity: number;
  units: number;
  weight_grams: number;
};

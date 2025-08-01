export type Product = { id: number; name: string; priceTON: number; image: string };
export type CartLine = Product & { qty: number };
export type Order = {
  id: string;
  items: Product[];
  total: number;
  status: 'paid' | 'sent' | 'refund';
  created: number;
};

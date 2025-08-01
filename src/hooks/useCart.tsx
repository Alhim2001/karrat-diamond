'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { Product, CartLine } from '@/types';
import { mintStubNFT } from '@/lib/ton';
import useLogger from './useLogger';

type CartCtx = {
  lines: CartLine[];
  add: (p: Product) => void;
  remove: (id: number) => void;
  total: number;
  clear: () => void;
  checkout: () => Promise<string>;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: React.PropsWithChildren) {
  const log = useLogger();
  const [lines, setLines] = useState<CartLine[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(lines));
  }, [lines]);

  const add = (p: Product) => {
    log('addToCart', { id: p.id });
    setLines((l) => {
      const ex = l.find((x) => x.id === p.id);
      return ex ? l.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x)) : [...l, { ...p, qty: 1 }];
    });
  };
  const remove = (id: number) => setLines((l) => l.filter((x) => x.id !== id));
  const clear = () => setLines([]);
  const total = lines.reduce((s, l) => s + l.priceTON * l.qty, 0);

  const checkout = async () => {
    const nft = await mintStubNFT();
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = {
      id: crypto.randomUUID(),
      items: lines,
      total,
      status: 'paid',
      created: Date.now(),
    };
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    log('checkout', order);
    clear();
    return nft;
  };

  return <CartContext.Provider value={{ lines, add, remove, total, clear, checkout }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext)!;

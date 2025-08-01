"use client";
import { useEffect, useState } from 'react';
import data from '@/data/products.json';
import ProductCard from './ProductCard';
import Card from '@/components/ui/Card';
import AddNftModal from './AddNftModal';
import { useTelegram } from '@/hooks/useTelegram';
import { isAdmin } from '@/lib/auth';

export default function ProductGrid() {
  const { user } = useTelegram();
  const admin = isAdmin(user.id);
  const [show, setShow] = useState(false);
  const [products, setProducts] = useState(data);
  useEffect(() => {
    const stored = localStorage.getItem('products');
    if (stored) setProducts(JSON.parse(stored));
    else localStorage.setItem('products', JSON.stringify(data));
  }, []);
  return (
    <>
      <AddNftModal open={show} setOpen={setShow} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
        {admin && (
          <Card
            onClick={() => setShow(true)}
            className="flex items-center justify-center cursor-pointer"
          >
            <span className="text-4xl text-accent">+</span>
          </Card>
        )}
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

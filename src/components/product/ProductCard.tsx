/* eslint-disable @next/next/no-img-element */
import type { Product } from '@/types';
import Card from '@/components/ui/Card';
import Link from 'next/link';

export default function ProductCard({ product }: { product:Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className="p-3 hover:scale-[1.03] transition">
        <img src={product.image}
             className="w-full h-44 sm:h-52 rounded-xl2 object-cover" alt={product.name}/>
        <h3 className="mt-3 text-[17px] font-medium">{product.name}</h3>
        <p className="text-[15px] font-bold text-accent">{product.priceTON} TON</p>
      </Card>
    </Link>
  );
}

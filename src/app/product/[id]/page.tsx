'use client';
/* eslint-disable @next/next/no-img-element */
import { notFound, useParams } from 'next/navigation';
import products from '@/data/products.json';
import { Product } from '@/types';
import Button from '@/components/ui/Button';
import Container from '@/components/layout/Container';
import { useCart } from '@/hooks/useCart';
import toast from '@/components/toast/useToast';
import { t } from '@/lib/i18n';

export default function ProductPage() {
  const { add } = useCart();
  const params = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(params.id)) as Product | undefined;
  if (!product) return notFound();

  return (
    <Container>
      <img
        src={product.image}
        className="w-full max-h-80 sm:max-h-[480px] rounded-xl2 object-cover"
        alt={product.name}
      />
      <h2 className="mt-4 text-xl font-semibold">{product.name}</h2>
      <p className="text-lg font-bold text-accent">{product.priceTON} TON</p>
      <Button
        className="w-full mt-6"
        onClick={() => {
          add(product);
          toast.success(t('addedToCart'));
        }}
      >
        {t('addToCart')}
      </Button>
    </Container>
  );
}

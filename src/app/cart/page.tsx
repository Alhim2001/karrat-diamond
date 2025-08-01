'use client';
/* eslint-disable @next/next/no-img-element */
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';
import { Cart } from '@/components/icons';
import { useCart } from '@/hooks/useCart';
import { t } from '@/lib/i18n';

export default function CartPage() {
  const { lines, total, remove } = useCart();
  return (
    <Container>
      <h2 className="text-lg font-semibold mb-4">{t('cart')}</h2>
      {lines.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24">
          <Cart className="h-14 w-14 text-muted mb-6" />
          <p className="text-lg font-semibold">{t('empty')}</p>
        </div>
      )}
      {lines.map(l=>(
        <div key={l.id} className="flex items-center gap-3 mb-3">
          <img src={l.image} className="w-14 h-14 rounded-xl2 object-cover" alt="item"/>
          <div className="flex-1">
            <p>{l.name}</p>
            <p className="text-accent text-sm">{l.qty} × {l.priceTON} TON</p>
          </div>
          <Button variant="ghost" onClick={()=>remove(l.id)}>×</Button>
        </div>
      ))}
      {lines.length>0 && (
        <>
          <div className="mt-4 text-right font-bold text-accent text-lg">{total} TON</div>
          <Button className="w-full mt-4" onClick={()=>window.location.href='/checkout'}>{t('checkout')}</Button>
        </>
      )}
    </Container>
  );
}

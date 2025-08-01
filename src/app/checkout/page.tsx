'use client';
import { useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import toast from '@/components/toast/useToast';
import { t } from '@/lib/i18n';

export default function Checkout() {
  const { checkout } = useCart();

  useEffect(() => {
    (async () => {
      const nft = await checkout();
      toast.success(t('nftCreated'));
      window.location.href = `/profile?hash=${nft}`;
    })();
  }, [checkout]);

  return <div className="flex justify-center items-center h-full">{t('processing')}</div>;
}

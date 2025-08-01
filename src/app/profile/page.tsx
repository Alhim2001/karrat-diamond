'use client';
import { useEffect, useState } from 'react';
import Container from '@/components/layout/Container';
import Avatar from '@/components/layout/Avatar';
import { useTelegram } from '@/hooks/useTelegram';
import { t } from '@/lib/i18n';

export default function Profile() {
  const { user } = useTelegram();
  const [hash, setHash] = useState<string | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setHash(params.get('hash'));
  }, []);

  return (
    <Container>
      <div className="flex flex-col items-center pt-4">
        <Avatar src={user?.photo_url} size="lg" />
        <h2 className="mt-3 text-lg font-semibold">{user?.first_name} {user?.last_name}</h2>
        <p className="text-muted text-sm">ID&nbsp;{user?.id}</p>
      </div>

      {hash && (
        <div className="mt-6 rounded-xl2 bg-surface p-4 text-sm">
          {t('latestNft')}&nbsp;
          <a href={`https://testnet.tonscan.org/NFT/${hash}`} target="_blank" rel="noreferrer">
            {hash.slice(0,12)}…</a>
        </div>
      )}

      {(() => {
        type OrderItem = { name: string };
        type Order = { id: string; items: OrderItem[]; total: number };
        const orders: Order[] =
          typeof window !== 'undefined'
            ? JSON.parse(localStorage.getItem('orders') || '[]')
            : [];
        return (
          <>
            <h3 className="mt-8 mb-3 text-base font-semibold">{t('orders')} ({orders.length})</h3>
            {orders.length === 0 && <p className="text-muted text-sm">{t('noOrders')}</p>}
            {orders.map((o) => (
              <div key={o.id} className="rounded-xl2 bg-surface p-3 mb-3">
                <p className="text-xs opacity-70">{o.id.slice(0, 8)}</p>
                <p className="text-sm">{o.items.map((i) => i.name).join(', ')}</p>
                <p className="text-accent font-medium">{o.total} TON</p>
              </div>
            ))}
          </>
        );
      })()}
    </Container>
  );
}

'use client';
import Container from '@/components/layout/Container';
import { useTelegram } from '@/hooks/useTelegram';
import { isAdmin } from '@/lib/auth';
import { useState } from 'react';
import type { Order } from '@/types';
import useLogger from '@/hooks/useLogger';
import Button from '@/components/ui/Button';
import { t } from '@/lib/i18n';

export default function Admin() {
  const { user } = useTelegram();
  const log = useLogger();
  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window === 'undefined') return [];
    return (JSON.parse(localStorage.getItem('orders') || '[]') as Order[]).map((o) => ({
      ...o,
      status: o.status ?? 'paid',
      created: o.created ?? Date.now(),
    }));
  });
  const [filter, setFilter] = useState<'all' | 'paid' | 'sent' | 'refund'>('all');
  const [sort, setSort] = useState<'date' | 'total'>('date');
  const [commission, setCom] = useState<number>(Number(localStorage.getItem('cc_commission') || '0'));
  if (!user || !isAdmin(user.id)) return <div className="p-6">{t('forbidden')}</div>;

  const setStatus = (id: string, s: 'paid' | 'sent' | 'refund') => {
    const next = orders.map((x) => (x.id === id ? { ...x, status: s } : x));
    setOrders(next);
    localStorage.setItem('orders', JSON.stringify(next));
    log('status', { id, status: s });
  };

  const visible = orders
    .filter((o) => filter === 'all' || o.status === filter)
    .sort((a, b) => (sort === 'date' ? b.created - a.created : b.total - a.total));
  const stats = { paid: 0, sent: 0, refund: 0 } as Record<'paid' | 'sent' | 'refund', number>;
  orders.forEach((o) => stats[o.status]++);

  const exportCsv = () => {
    const rows = ['id,date,status,total'];
    orders.forEach((o) => {
      const total = (o.total * (1 + commission / 100)).toFixed(2);
      rows.push(`${o.id},${new Date(o.created).toISOString()},${o.status},${total}`);
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Container>
      <h2 className="text-lg font-semibold my-4">{t('orders')} ({orders.length})</h2>
      <div className="flex justify-between mb-2 text-xs gap-2">
        <div className="flex gap-2">
          {(['all', 'paid', 'sent', 'refund'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-1 rounded ${filter === f ? 'bg-accent text-bg' : 'bg-bg/40'}`}
            >
              {t(f)}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {(['date', 'total'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`px-2 py-1 rounded ${sort === s ? 'bg-accent text-bg' : 'bg-bg/40'}`}
            >
              {t(s)}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs opacity-60 mb-4">
        {t('paid')}: {stats.paid} • {t('sent')}: {stats.sent} • {t('refund')}: {stats.refund}
      </p>
      <h4 className="mt-6 mb-2">{t('commission')}</h4>
      <input
        type="number"
        value={commission}
        onChange={(e) => {
          setCom(+e.target.value);
          localStorage.setItem('cc_commission', e.target.value);
        }}
        className="bg-surface border rounded p-2 w-full"
      />
      <Button className="w-full mt-3" onClick={exportCsv}>
        {t('export')}
      </Button>
      <div className="space-y-4 mt-6">
        {visible.map((o) => (
          <div key={o.id} className="rounded-xl2 bg-surface p-3 space-y-2">
            <div className="flex justify-between">
              <span className="text-xs opacity-70">{o.id.slice(0, 8)}</span>
              {(() => {
                const displayTotal = (o.total * (1 + commission / 100)).toFixed(2);
                return <span className="text-accent font-medium">{displayTotal} TON</span>;
              })()}
            </div>
            <p className="text-xs opacity-60">{o.items.map((i) => i.name).join(', ')}</p>
            <div className="flex gap-2">
              {(['paid', 'sent', 'refund'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(o.id, s)}
                  className={`text-xs px-2 py-1 rounded ${o.status === s ? 'bg-accent text-bg' : 'bg-bg/40'}`}
                >
                  {t(s)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

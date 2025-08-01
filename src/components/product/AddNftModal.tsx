"use client";
import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { t } from '@/lib/i18n';

export default function AddNftModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [form, setForm] = useState({ name: '', priceTON: 0, image: '' });
  const add = () => {
    const list = JSON.parse(localStorage.getItem('products') || '[]');
    list.push({ ...form, id: Date.now() });
    localStorage.setItem('products', JSON.stringify(list));
    setOpen(false);
    location.reload();
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <Card className="w-[320px] p-4 space-y-3">
        <input
          placeholder={t('name')}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder={t('price')}
          type="number"
          onChange={(e) => setForm({ ...form, priceTON: +e.target.value })}
        />
        <input
          placeholder={t('image')}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <Button onClick={add}>{t('addNft')}</Button>
      </Card>
    </div>
  );
}


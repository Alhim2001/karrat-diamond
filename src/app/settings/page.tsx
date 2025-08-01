"use client";
import { useState } from 'react';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useTelegram } from '@/hooks/useTelegram';
import { isAdmin } from '@/lib/auth';
import { useCart } from '@/hooks/useCart';
import toast from '@/components/toast/useToast';
import { Lang, getLang, setLang, t } from '@/lib/i18n';

export default function Settings() {
  const { dark, toggle } = useTheme();
  const { user } = useTelegram();
  const { clear } = useCart();
  const [lang, setLangState] = useState<Lang>(getLang());
  return (
    <Container>
      <h2 className="text-lg font-semibold my-4">{t('settings')}</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span>{t('dark')}</span>
          <Button variant="ghost" onClick={toggle}>{dark ? t('on') : t('off')}</Button>
        </div>
        <div className="flex items-center justify-between">
          <span>{t('lang')}</span>
          <Button
            variant="ghost"
            onClick={() => {
              const next = lang === 'ru' ? 'uk' : lang === 'uk' ? 'en' : 'ru';
              setLang(next);
              setLangState(next);
            }}
          >
            {lang.toUpperCase()}
          </Button>
        </div>
      </div>
      {isAdmin(user.id) && (
        <>
          <h3 className="text-base font-semibold mt-8 mb-3">{t('devops')}</h3>
          <div className="space-y-3">
            <Button className="w-full" onClick={() => (window.location.href = '/admin')}>
              {t('orders')}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => {
                localStorage.removeItem('orders');
                clear();
                toast.success(t('ordersCleared'));
              }}
            >
              {t('clearOrders')}
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}

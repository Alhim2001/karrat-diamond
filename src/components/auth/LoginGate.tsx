'use client';
import { useState } from 'react';
import { useTelegram } from '@/hooks/useTelegram';
import { t } from '@/lib/i18n';

export default function LoginGate({ children }: { children: React.ReactNode }) {
  const { tg } = useTelegram();
  const [authorized, setAuth] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('authorized') === '1' || !!localStorage.getItem('cc_user');
  });
  const isTelegram = !!tg?.initData;

  // если уже нажимали кнопку — пропускаем Gate
  if (authorized) return <>{children}</>;

  // показываем Gate в ЛЮБОМ случае, даже если user уже внутри,
  // переход дальше только по кнопке
  const bot = process.env.NEXT_PUBLIC_BOT || 'NftTonAppbot';
  const link = `https://t.me/${bot}?startapp`;

  const handleClick = () => {
    if (!isTelegram) return (window.location.href = link);
    sessionStorage.setItem('authorized', '1');
    setAuth(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center
                    bg-bg text-center px-6">
      <h2 className="text-xl font-semibold mb-4">{t('authorize')}</h2>
      <p className="text-muted max-w-[340px] mb-6">{t('authorizeInfo')}</p>
      <button onClick={handleClick}
              className="rounded-xl2 bg-accent text-bg font-semibold px-6 py-3">
        {t('continue')}
      </button>
    </div>
  );
}

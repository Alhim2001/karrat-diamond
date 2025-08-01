'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { isAdmin, validate } from '@/lib/auth';
import toast from '@/components/toast/useToast';
import { t } from '@/lib/i18n';

interface TelegramWebAppUser {
  id: number;
  first_name: string;
  last_name?: string;
  photo_url?: string;
  language_code?: string;
  is_premium?: boolean;
  allows_write_to_pm?: boolean;
}
interface InitDataUnsafe {
  user?: TelegramWebAppUser;
  bot?: { username: string };
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  initData: string;
  initDataUnsafe: InitDataUnsafe;
  openTelegramLink?: (url: string) => void;
}

interface TgCtx {
  tg: TelegramWebApp | null;
  user: TelegramWebAppUser;
  isDev: boolean;
  isAdmin: boolean;
}

const emptyUser: TelegramWebAppUser = {
  id: 0,
  first_name: '',
  last_name: '',
  language_code: 'en',
  allows_write_to_pm: false,
};
const TelegramContext = createContext<TgCtx | null>(null);

export function TelegramProvider({ children }: React.PropsWithChildren) {
  const [ctx, setCtx] = useState<TgCtx>(() => {
    const saved =
      typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('cc_user') || 'null')
        : null;
    const user = saved ?? emptyUser;
    return {
      tg: (globalThis as unknown as { Telegram?: { WebApp?: TelegramWebApp } })?.Telegram?.WebApp ?? null,
      user,
      isDev: process.env.NODE_ENV !== 'production',
      isAdmin: saved ? isAdmin(saved.id) : false,
    };
  });

  useEffect(() => {
    if (!ctx.tg) return;

    ctx.tg.ready();
    ctx.tg.expand();

    // Если подпись невалидна → остаёмся, но НЕ закрываемся
    const bad = !ctx.isDev && !validate(ctx.tg.initData);
    if (bad && !sessionStorage.getItem('cc_demo')) {
      toast.error(t('demoInvalid'));
      sessionStorage.setItem('cc_demo', '1');
    }

    const real = ctx.tg.initDataUnsafe.user;
    if (real) {
      localStorage.setItem('cc_user', JSON.stringify(real));
      if (!localStorage.getItem('cc_lang') && real.language_code) {
        const l = real.language_code.startsWith('uk') ? 'uk' : 'ru';
        localStorage.setItem('cc_lang', l);
      }
      setCtx((s) => ({ ...s, user: real, isAdmin: isAdmin(real.id) }));
    }
  }, [ctx.tg, ctx.isDev]);

  return <TelegramContext.Provider value={ctx}>{children}</TelegramContext.Provider>;
}

export const useTelegram = () => useContext(TelegramContext)!;

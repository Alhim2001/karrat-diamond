'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid, Cart, User, Settings } from '@/components/icons';
import { t } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const pathname = usePathname();
  const tabs = [
    { href: '/catalog', icon: Grid, label: t('catalog') },
    { href: '/cart', icon: Cart, label: t('cart') },
    { href: '/profile', icon: User, label: t('profile') },
    { href: '/settings', icon: Settings, label: t('settings') },
  ];
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 h-nav shadow-nav border-t border-b-0
                    flex justify-around items-center">
      {tabs.map(t => {
        const active = pathname.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href}
                className="flex flex-col items-center gap-0.5 text-[11px]">
            <t.icon className={cn('h-5 w-5', active ? 'text-accent' : 'text-muted')} />
            <span className={active ? 'text-accent' : 'text-muted'}>{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

'use client';
import Avatar from '@/components/layout/Avatar';
import { useTelegram } from '@/hooks/useTelegram';
import { t } from '@/lib/i18n';

export default function Header() {
  const { user, isAdmin } = useTelegram();
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-header flex items-center px-4 shadow-nav border-b">
      <Avatar src={user.photo_url} size="sm" />
      <h1 className="mx-auto text-sm font-semibold tracking-wide truncate">
        {t('appName')}
      </h1>
      <span className="text-xs opacity-70 truncate max-w-[35%]">
        {user.first_name}
        {isAdmin && ` (${t('admin')})`}
      </span>
    </header>
  );
}

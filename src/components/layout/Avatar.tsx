/* eslint-disable @next/next/no-img-element */
import { cn } from '@/lib/utils';

const SIZE = {
  sm: 'w-7 h-7', // 28 px
  md: 'w-10 h-10', // 40 px
  lg: 'w-16 h-16', // 64 px (profile)
};

export default function Avatar({
  src, size = 'sm',
}: { src?: string; size?: keyof typeof SIZE }) {
  return (
    <img
      src={src ?? '/avatar.svg'}
      alt="avatar"
      className={cn(SIZE[size], 'rounded-full object-cover')}
    />
  );
}


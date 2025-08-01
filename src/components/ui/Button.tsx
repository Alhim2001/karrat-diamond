import { cn } from '@/lib/utils';
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'solid'|'ghost'|'danger' };
export default function Button({ variant='solid', className, ...props }: Props) {
  const base = 'rounded-xl2 px-4 py-2 text-sm font-semibold transition';
  const style = variant==='solid'
    ? 'bg-accent text-bg hover:opacity-90'
    : variant==='danger'
    ? 'bg-danger text-bg hover:opacity-90'
    : 'bg-surface/70 text-text hover:bg-surface';
  return <button {...props} className={cn(base, style, className)} />;
}

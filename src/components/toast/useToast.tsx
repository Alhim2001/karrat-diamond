import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { cn } from '@/lib/utils';

const toast = {
  success: (msg: string) => spawn(msg, 'accent'),
  error: (msg: string) => spawn(msg, 'danger'),
};
export default toast;

function spawn(message: string, variant: 'accent' | 'danger') {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const root = createRoot(el);
  const destroy = () => {
    root.unmount();
    el.remove();
  };
  root.render(<Toast msg={message} variant={variant} close={destroy} />);
  setTimeout(destroy, 2200);
}

function Toast({ msg, variant, close }: { msg: string; variant: 'accent' | 'danger'; close: () => void }) {
  const cls = variant === 'danger' ? 'bg-danger' : 'bg-accent';
  useEffect(() => () => close(), [close]);
  return (
    <div className={cn('fixed bottom-[5.5rem] inset-x-4 p-3 rounded-xl2 text-bg', cls, 'shadow-card animate-pop')}>
      {msg}
    </div>
  );
}

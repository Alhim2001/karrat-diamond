import * as crypto from 'crypto';

const admins = (process.env.NEXT_PUBLIC_ADMIN_IDS || '')
  .split(',')
  .map((x) => Number(x.trim()))
  .filter(Boolean);
export const isAdmin = (id: number) => admins.includes(id);

export function validate(initData: string) {
  const url = new URLSearchParams(initData);
  const hash = url.get('hash')!;
  url.delete('hash');
  const data = [...url].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn('Missing TELEGRAM_BOT_TOKEN environment variable');
    return false;
  }
  const secret = crypto
    .createHmac('sha256', 'WebAppData')
    .update(token)
    .digest();
  const sign = crypto.createHmac('sha256', secret).update(data).digest('hex');
  return sign === hash;
}

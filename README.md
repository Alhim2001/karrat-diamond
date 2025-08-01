# Telegram Mini App – CryptoCart

Mini-магазин с оплатой TON (testnet) и NFT-квитанциями  
→ **Preview:** https://telegram-bot-omega-rust.vercel.app

## Stack
- Next.js 14 (App Router) + TypeScript
- TailwindCSS design-tokens
- Telegram WebApp SDK
- Mock TON NFT mint

## Quick Start
```bash
pnpm i
pnpm dev
```

### Admin
`/admin` доступен только Telegram-ID из `ADMIN_TG_ID`.  
Функции: статус заказа (paid→sent→refund), локальный лог.

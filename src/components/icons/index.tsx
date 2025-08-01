import type { LucideProps } from 'lucide-react';
import { ShoppingCart, User as UserIcon, Settings as SettingsIcon, Grid as GridIcon } from 'lucide-react';

export const Cart = (p: LucideProps) => <ShoppingCart {...p} stroke="currentColor" />;
export const User = (p: LucideProps) => <UserIcon {...p} stroke="currentColor" />;
export const Settings = (p: LucideProps) => <SettingsIcon {...p} stroke="currentColor" />;
export const Grid = (p: LucideProps) => <GridIcon {...p} stroke="currentColor" />;


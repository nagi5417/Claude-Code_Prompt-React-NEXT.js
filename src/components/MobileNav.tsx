'use client';

import { Home, PenLine, BarChart3, Clock, User } from 'lucide-react';
import { BottomNav } from '@/components/ui/bottom-nav';

const navItems = [
  { path: '/', icon: Home, label: 'ホーム' },
  { path: '/history', icon: Clock, label: '履歴' },
  { path: '/write', icon: PenLine, label: '書く' },
  { path: '/analytics', icon: BarChart3, label: '分析' },
  { path: '/profile', icon: User, label: 'プロフィール' },
];

export function MobileNav() {
  return <BottomNav items={navItems} className="md:hidden" />;
}

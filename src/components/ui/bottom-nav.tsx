'use client';

import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface BottomNavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}

interface BottomNavProps {
  items: BottomNavItem[];
  className?: string;
}

export function BottomNav({ items, className }: BottomNavProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-t border-border/60 pb-5 pt-2',
        className
      )}
    >
      <div className="flex justify-around items-center h-14 max-w-md mx-auto px-2">
        {items.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full gap-1 transition-colors duration-200 bg-transparent border-none cursor-pointer',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon
                size={24}
                strokeWidth={isActive ? 2.5 : 1.5}
                className={cn('transition-all duration-200', isActive && 'scale-110')}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

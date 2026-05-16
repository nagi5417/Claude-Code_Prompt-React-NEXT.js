'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  PenLine,
  BarChart3,
  Clock,
  User,
  Settings,
  BookOpen,
  PanelLeftClose,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/hooks/useSettingsStore';

const navItems = [
  { path: '/', icon: Home, label: 'ホーム' },
  { path: '/history', icon: Clock, label: '履歴' },
  { path: '/write', icon: PenLine, label: '日記を書く', accent: true },
  { path: '/analytics', icon: BarChart3, label: '分析' },
  { path: '/profile', icon: User, label: 'プロフィール' },
];

const bottomItems = [{ path: '/profile/settings', icon: Settings, label: '設定' }];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const collapsed = useSettingsStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useSettingsStore((s) => s.toggleSidebar);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col h-screen sticky top-0 border-r border-border/50 bg-card/50 backdrop-blur-sm shrink-0 transition-all duration-300 ease-in-out',
        collapsed ? 'w-[68px]' : 'w-60 lg:w-64'
      )}
    >
      {/* Logo + Collapse toggle */}
      <div
        className={cn(
          'flex items-center pt-7 transition-all duration-300',
          collapsed ? 'px-3 pb-4 justify-center' : 'px-6 pb-2 justify-between'
        )}
      >
        {collapsed ? (
          <button
            onClick={toggleSidebar}
            className="w-9 h-9 rounded-xl bg-primary shadow-sm shadow-primary/25 flex items-center justify-center shrink-0 transition-all duration-300 hover:opacity-80 active:scale-95"
            title="サイドバーを展開する"
          >
            <BookOpen size={17} className="text-primary-foreground" />
          </button>
        ) : (
          <>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen size={16} className="text-primary" />
              </div>
              <span className="text-sm font-semibold tracking-wide text-foreground/80 whitespace-nowrap">
                MIND LOG
              </span>
            </div>
            <button
              onClick={toggleSidebar}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:bg-accent/60 transition-colors"
              title="サイドバーを折りたたむ"
            >
              <PanelLeftClose size={16} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      {collapsed && (
        <div className="px-4 pb-2">
          <div className="h-px bg-border/40" />
        </div>
      )}

      {/* Nav */}
      <nav className={cn('flex-1 px-3 space-y-1', collapsed ? 'py-3' : 'py-6')}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          const iconSize = collapsed ? 20 : 18;

          if (item.accent) {
            return (
              <div key={item.path} className="relative group">
                <button
                  onClick={() => router.push(item.path)}
                  className={cn(
                    'w-full flex items-center gap-3 rounded-xl text-sm transition-all duration-200 mt-2 mb-2',
                    collapsed ? 'px-0 py-3 justify-center' : 'px-4 py-3',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-primary/10 text-primary hover:bg-primary/20'
                  )}
                >
                  <Icon size={iconSize} strokeWidth={active ? 2 : 1.5} className="shrink-0" />
                  <span
                    className={cn(
                      'font-medium whitespace-nowrap transition-all duration-300',
                      collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
                    )}
                  >
                    {item.label}
                  </span>
                </button>
                {collapsed && <Tooltip label={item.label} />}
              </div>
            );
          }

          return (
            <div key={item.path} className="relative group">
              <button
                onClick={() => router.push(item.path)}
                className={cn(
                  'w-full flex items-center gap-3 rounded-xl text-sm transition-all duration-200',
                  collapsed ? 'px-0 py-3 justify-center' : 'px-4 py-2.5',
                  active
                    ? 'bg-accent text-foreground font-medium'
                    : collapsed
                      ? 'text-foreground/60 hover:text-foreground hover:bg-accent/50'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                )}
              >
                <Icon size={iconSize} strokeWidth={active ? 2 : 1.5} className="shrink-0" />
                <span
                  className={cn(
                    'whitespace-nowrap transition-all duration-300',
                    collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
                  )}
                >
                  {item.label}
                </span>
              </button>
              {collapsed && <Tooltip label={item.label} />}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-6 space-y-1">
        <div className="h-px bg-border/40 mx-3 mb-3" />
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          const iconSize = collapsed ? 20 : 18;

          return (
            <div key={item.path} className="relative group">
              <button
                onClick={() => router.push(item.path)}
                className={cn(
                  'w-full flex items-center gap-3 rounded-xl text-sm transition-all duration-200',
                  collapsed ? 'px-0 py-3 justify-center' : 'px-4 py-2.5',
                  active
                    ? 'bg-accent text-foreground font-medium'
                    : collapsed
                      ? 'text-foreground/60 hover:text-foreground hover:bg-accent/50'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                )}
              >
                <Icon size={iconSize} strokeWidth={active ? 2 : 1.5} className="shrink-0" />
                <span
                  className={cn(
                    'whitespace-nowrap transition-all duration-300',
                    collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
                  )}
                >
                  {item.label}
                </span>
              </button>
              {collapsed && <Tooltip label={item.label} />}
            </div>
          );
        })}

        {/* User mini card */}
        <div
          className={cn(
            'flex items-center gap-3 mt-2 transition-all duration-300',
            collapsed ? 'px-0 py-3 justify-center' : 'px-4 py-3'
          )}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
            <User size={14} className="text-primary" />
          </div>
          <div
            className={cn(
              'min-w-0 transition-all duration-300',
              collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
            )}
          >
            <p className="text-xs font-medium text-foreground truncate">ユーザー</p>
            <p className="text-[10px] text-muted-foreground truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Tooltip({ label }: { label: string }) {
  return (
    <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1.5 rounded-lg bg-foreground text-background text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50 shadow-lg">
      {label}
    </span>
  );
}

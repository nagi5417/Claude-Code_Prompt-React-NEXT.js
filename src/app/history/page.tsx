'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  MoreHorizontal,
  Pencil,
  Trash2,
  Calendar,
  BookOpen,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmotionBadge } from '@/components/EmotionBadge';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { mockEntries, emotionConfig, type Emotion, type DiaryEntry } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

type PeriodFilter = 'all' | 'week' | 'month';

interface FilterState {
  emotion: Emotion | 'all';
  period: PeriodFilter;
  tag: string | null;
}

const allTags = Array.from(new Set(mockEntries.flatMap((e) => e.tags)));

function isWithinPeriod(dateStr: string, period: PeriodFilter): boolean {
  if (period === 'all') return true;
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = diff / (1000 * 60 * 60 * 24);
  return period === 'week' ? days <= 7 : days <= 30;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
  const weekDay = weekDays[date.getDay()];
  return `${month}月${day}日（${weekDay}）`;
}

function isToday(dateStr: string): boolean {
  const d = new Date(dateStr);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function isYesterday(dateStr: string): boolean {
  const d = new Date(dateStr);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    d.getFullYear() === yesterday.getFullYear() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getDate() === yesterday.getDate()
  );
}

function getRelativeLabel(dateStr: string): string | null {
  if (isToday(dateStr)) return '今日';
  if (isYesterday(dateStr)) return '昨日';
  return null;
}

export default function HistoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    emotion: 'all',
    period: 'all',
    tag: null,
  });
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DiaryEntry | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    if (openMenuId) {
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
    }
  }, [openMenuId]);

  const filteredEntries = useMemo(() => {
    return mockEntries.filter((entry) => {
      const matchesEmotion = filters.emotion === 'all' || entry.emotion === filters.emotion;
      const matchesPeriod = isWithinPeriod(entry.date, filters.period);
      const matchesTag = !filters.tag || entry.tags.includes(filters.tag);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        entry.content.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));
      return matchesEmotion && matchesPeriod && matchesTag && matchesSearch;
    });
  }, [filters, searchQuery]);

  const activeFilterCount = [
    filters.emotion !== 'all',
    filters.period !== 'all',
    !!filters.tag,
  ].filter(Boolean).length;

  const handleDelete = (e: React.MouseEvent, entry: DiaryEntry) => {
    e.stopPropagation();
    setOpenMenuId(null);
    setDeleteTarget(entry);
  };

  const handleEdit = (e: React.MouseEvent, entry: DiaryEntry) => {
    e.stopPropagation();
    setOpenMenuId(null);
    router.push(`/write?edit=${entry.id}`);
  };

  if (loading) {
    return <HistorySkeleton />;
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* AppBar */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md">
        <div className="px-5 md:px-8 pt-6 md:pt-8 pb-4">
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-xl font-medium text-foreground">履歴</h1>
            <span className="text-xs text-muted-foreground">{mockEntries.length}件の記録</span>
          </div>

          {/* Search Bar */}
          <div className="relative mt-3">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="キーワードで検索"
              className={cn(
                'w-full h-11 pl-10 pr-10 rounded-xl text-sm bg-card border border-border/50',
                'outline-none transition-all duration-200',
                'placeholder:text-muted-foreground/40',
                'focus:border-primary/40 focus:ring-2 focus:ring-primary/10',
                'shadow-sm'
              )}
              style={{ fontSize: '16px' }}
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-muted/60 text-muted-foreground hover:bg-muted transition-colors"
                >
                  <X size={13} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Filter Chips */}
      <div className="w-full">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 px-5 md:px-8 pb-4 pt-1" style={{ minWidth: 'max-content' }}>
            <FilterChipGroup label="気分">
              <FilterChip
                active={filters.emotion === 'all'}
                onClick={() => setFilters((f) => ({ ...f, emotion: 'all' }))}
              >
                すべて
              </FilterChip>
              {(
                Object.entries(emotionConfig) as [Emotion, (typeof emotionConfig)[Emotion]][]
              ).map(([key, config]) => (
                <FilterChip
                  key={key}
                  active={filters.emotion === key}
                  onClick={() => setFilters((f) => ({ ...f, emotion: key }))}
                >
                  {config.emoji} {config.label}
                </FilterChip>
              ))}
            </FilterChipGroup>

            <div className="w-px bg-border/40 self-stretch my-1 shrink-0" />

            <FilterChipGroup label="期間">
              <FilterChip
                active={filters.period === 'all'}
                onClick={() => setFilters((f) => ({ ...f, period: 'all' }))}
              >
                すべて
              </FilterChip>
              <FilterChip
                active={filters.period === 'week'}
                onClick={() => setFilters((f) => ({ ...f, period: 'week' }))}
              >
                今週
              </FilterChip>
              <FilterChip
                active={filters.period === 'month'}
                onClick={() => setFilters((f) => ({ ...f, period: 'month' }))}
              >
                今月
              </FilterChip>
            </FilterChipGroup>

            <div className="w-px bg-border/40 self-stretch my-1 shrink-0" />

            <FilterChipGroup label="タグ">
              {allTags.map((tag) => (
                <FilterChip
                  key={tag}
                  active={filters.tag === tag}
                  onClick={() =>
                    setFilters((f) => ({ ...f, tag: f.tag === tag ? null : tag }))
                  }
                >
                  #{tag}
                </FilterChip>
              ))}
            </FilterChipGroup>
          </div>
        </div>

        <AnimatePresence>
          {activeFilterCount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden px-5 md:px-8"
            >
              <div className="flex items-center justify-between py-2 mb-2">
                <span className="text-xs text-muted-foreground">{filteredEntries.length}件の結果</span>
                <button
                  onClick={() => setFilters({ emotion: 'all', period: 'all', tag: null })}
                  className="text-xs text-primary hover:underline"
                >
                  フィルタをクリア
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card List */}
      <div className="flex-1 w-full px-5 md:px-8 pb-8">
        {filteredEntries.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6"
          >
            <EmptyState
              icon={searchQuery ? Search : BookOpen}
              title={searchQuery ? '検索結果が見つかりません' : 'まだ日記がありません'}
              description={
                searchQuery
                  ? '別のキーワードで試してみてください'
                  : '最初の日記を書いて、\n気持ちを記録してみましょう'
              }
              className="border-dashed py-12"
            />
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <DiaryCard
                  entry={entry}
                  isMenuOpen={openMenuId === entry.id}
                  onToggleMenu={(e) => {
                    e.stopPropagation();
                    setOpenMenuId((prev) => (prev === entry.id ? null : entry.id));
                  }}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  menuRef={openMenuId === entry.id ? menuRef : undefined}
                  onClick={() => router.push(`/detail/${entry.id}`)}
                />
              </motion.div>
            ))}

            <div className="text-center py-6">
              <span className="text-xs text-muted-foreground/50">
                ─ すべての記録を表示しました ─
              </span>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="この日記を削除しますか？"
        description={deleteTarget ? `${formatDate(deleteTarget.date)}の記録` : ''}
        confirmLabel="削除する"
        cancelLabel="キャンセル"
        variant="danger"
        onConfirm={() => {
          setDeleteTarget(null);
          toast.success('日記を削除しました');
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function FilterChipGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <span className="text-[10px] text-muted-foreground/60 mr-0.5 uppercase tracking-wider">
        {label}
      </span>
      {children}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'shrink-0 px-3 py-1.5 rounded-full text-xs transition-all duration-200',
        'active:scale-95',
        active
          ? 'bg-primary text-primary-foreground shadow-sm'
          : 'bg-secondary/60 text-muted-foreground hover:bg-secondary'
      )}
    >
      {children}
    </button>
  );
}

function DiaryCard({
  entry,
  isMenuOpen,
  onToggleMenu,
  onEdit,
  onDelete,
  menuRef,
  onClick,
}: {
  entry: DiaryEntry;
  isMenuOpen: boolean;
  onToggleMenu: (e: React.MouseEvent) => void;
  onEdit: (e: React.MouseEvent, entry: DiaryEntry) => void;
  onDelete: (e: React.MouseEvent, entry: DiaryEntry) => void;
  menuRef?: React.RefObject<HTMLDivElement | null>;
  onClick: () => void;
}) {
  const relative = getRelativeLabel(entry.date);

  return (
    <Card
      className={cn(
        'group relative border border-border/40 bg-card shadow-card gap-0',
        'hover:shadow-md hover:border-border/60',
        'transition-all duration-200 cursor-pointer',
        'active:scale-[0.99]'
      )}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar size={13} className="text-muted-foreground/50" />
            <span className="text-xs text-muted-foreground">{formatDate(entry.date)}</span>
            {relative && (
              <span className="text-[10px] text-primary bg-primary/8 px-1.5 py-0.5 rounded-full">
                {relative}
              </span>
            )}
          </div>

          <div className="relative" ref={menuRef}>
            <button
              onClick={onToggleMenu}
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-xl -mr-1.5 -mt-1',
                'text-muted-foreground/40 hover:text-muted-foreground',
                'hover:bg-secondary/60 transition-all',
                'opacity-0 group-hover:opacity-100',
                isMenuOpen && 'opacity-100 bg-secondary/60 text-muted-foreground'
              )}
            >
              <MoreHorizontal size={16} />
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-9 z-30 bg-card border border-border/60 rounded-xl shadow-modal overflow-hidden min-w-[120px]"
                >
                  <button
                    onClick={(e) => onEdit(e, entry)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-foreground/80 hover:bg-accent transition-colors"
                  >
                    <Pencil size={14} />
                    <span>編集</span>
                  </button>
                  <div className="h-px bg-border/40 mx-2" />
                  <button
                    onClick={(e) => onDelete(e, entry)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors"
                  >
                    <Trash2 size={14} />
                    <span>削除</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="text-sm text-foreground/85 leading-relaxed line-clamp-2 mb-4">
          {entry.content}
        </p>

        <div className="flex items-center justify-between">
          <EmotionBadge emotion={entry.emotion} size="sm" />
          <div className="flex flex-wrap gap-1.5 justify-end">
            {entry.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-muted-foreground/70 bg-secondary/50 px-2 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function HistorySkeleton() {
  return (
    <div className="max-w-lg mx-auto w-full px-5 pt-14 pb-8 space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-7 w-16 rounded-full shrink-0" />
        ))}
      </div>
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border/30 bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-6 w-6 rounded-lg" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <Skeleton className="h-6 w-16 rounded-full" />
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-12 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

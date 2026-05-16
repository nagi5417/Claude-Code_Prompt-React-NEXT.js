'use client';

import { useRouter } from 'next/navigation';
import {
  Search,
  Settings,
  PenLine,
  Calendar,
  ChevronRight,
  X,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { EmotionBadge } from '@/components/EmotionBadge';
import { mockEntries, type Emotion } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef, useMemo } from 'react';

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return mockEntries.filter(
      (entry) =>
        entry.content.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q)) ||
        entry.aiSummary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleCloseSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const todayEntry = mockEntries[0];
  const hasTodayEntry = !!todayEntry;
  const recentEntries = mockEntries.slice(1, 4);

  const todaySummary = hasTodayEntry
    ? {
        score: todayEntry.emotionScore,
        keywords: todayEntry.tags.slice(0, 3),
        derivedAdvice:
          todayEntry.aiSummary.length > 40
            ? todayEntry.aiSummary.substring(0, 40) + '...'
            : todayEntry.aiSummary,
      }
    : null;

  if (loading) {
    return <HomeSkeleton />;
  }

  return (
    <div className="flex flex-col min-h-full px-5 md:px-8 pb-8 space-y-6">
      {/* AppBar */}
      <header className="flex items-center justify-between py-4 sticky top-0 bg-background/80 backdrop-blur-md z-10 -mx-5 px-5 md:-mx-8 md:px-8">
        <div className="text-sm font-semibold tracking-wide text-foreground/80 md:hidden">
          MIND LOG
        </div>
        <h1 className="hidden md:block text-lg font-medium text-foreground">ホーム</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="検索"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => router.push('/profile/settings')}
            className="text-muted-foreground hover:text-foreground transition-colors md:hidden"
            aria-label="設定"
          >
            <Settings size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col"
          >
            <div className="px-5 pt-4 pb-3">
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60 pointer-events-none"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="日記を検索..."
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
                <button
                  onClick={handleCloseSearch}
                  className="text-sm text-primary shrink-0 py-2"
                >
                  キャンセル
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-8">
              {!searchQuery.trim() ? (
                <div className="flex flex-col items-center justify-center pt-20 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-3">
                    <Search className="text-primary/50" size={22} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    キーワードやタグで
                    <br />
                    過去の日記を検索できます
                  </p>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center pt-20 text-center">
                  <p className="text-sm text-muted-foreground mb-1">
                    「{searchQuery}」に一致する日記がありません
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    別のキーワードで試してみてください
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground mb-2">{searchResults.length}件の結果</p>
                  {searchResults.map((entry, index) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                    >
                      <Card
                        className="border border-border/40 shadow-sm hover:shadow-md transition-all cursor-pointer bg-card"
                        onClick={() => {
                          handleCloseSearch();
                          router.push(`/detail/${entry.id}`);
                        }}
                      >
                        <CardContent className="p-4 flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                              <Calendar size={12} />
                              {formatDate(entry.date)}
                            </span>
                            <EmotionBadge emotion={entry.emotion} size="sm" />
                          </div>
                          <p className="text-sm text-foreground/90 line-clamp-2 leading-relaxed">
                            {highlightMatch(entry.content, searchQuery)}
                          </p>
                          {entry.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {entry.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={cn(
                                    'text-[10px] px-2 py-0.5 rounded-full',
                                    tag.toLowerCase().includes(searchQuery.trim().toLowerCase())
                                      ? 'bg-primary/10 text-primary'
                                      : 'bg-secondary/50 text-muted-foreground/70'
                                  )}
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Today's Summary Card */}
      <section>
        {!hasTodayEntry ? (
          <EmptyTodayState />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="border-none shadow-card bg-card overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/60 to-primary/30" />
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-sm font-medium text-muted-foreground mb-1">
                      今日のサマリー
                    </h2>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-foreground">
                        {todaySummary?.score}
                      </span>
                      <span className="text-sm text-muted-foreground">/ 100</span>
                    </div>
                  </div>
                  <div className="text-4xl">
                    {todayEntry.emotionScore > 80
                      ? '🙂'
                      : todayEntry.emotionScore > 50
                        ? '😐'
                        : '😰'}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {todaySummary?.keywords.map((keyword, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="font-normal text-xs bg-accent text-accent-foreground hover:bg-accent/80 px-2.5 py-1 rounded-full"
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>

                <div className="bg-secondary/50 rounded-xl p-3 text-sm text-foreground/80 leading-relaxed">
                  {todaySummary?.derivedAdvice}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </section>

      {/* Write Diary Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Button
          size="lg"
          className="w-full h-14 text-base font-medium shadow-md hover:shadow-lg transition-all active:scale-[0.99] rounded-2xl"
          onClick={() => router.push('/write')}
        >
          <PenLine className="mr-2 w-5 h-5" />
          日記を書く
        </Button>
      </motion.div>

      {/* Recent Records */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-semibold text-foreground/80">最近の記録</h3>
          <button
            onClick={() => router.push('/history')}
            className="text-xs text-primary flex items-center gap-0.5 hover:underline"
          >
            すべて見る <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {recentEntries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm bg-secondary/20 rounded-xl">
              まだ記録がありません
            </div>
          ) : (
            recentEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
              >
                <Card
                  className="border border-border/40 shadow-sm hover:shadow-md transition-all cursor-pointer bg-card group"
                  onClick={() => router.push(`/detail/${entry.id}`)}
                >
                  <CardContent className="p-4 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                        <Calendar size={12} />
                        {formatDate(entry.date)}
                      </span>
                      <EmotionBadge emotion={entry.emotion} size="sm" />
                    </div>
                    <p className="text-sm text-foreground/90 line-clamp-2 leading-relaxed group-hover:text-primary transition-colors duration-300">
                      {entry.content}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </section>

      <div className="h-4" />
    </div>
  );
}

function EmptyTodayState() {
  return (
    <Card className="border-dashed border-2 border-muted bg-transparent shadow-none">
      <CardContent className="flex flex-col items-center justify-center py-8 text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-2">
          <PenLine className="text-primary/70" size={24} />
        </div>
        <h3 className="font-medium text-foreground">最初の日記を書こう</h3>
        <p className="text-sm text-muted-foreground">今日の気持ちを記録してみませんか？</p>
      </CardContent>
    </Card>
  );
}

function HomeSkeleton() {
  return (
    <div className="px-5 pt-4 space-y-6">
      <div className="flex justify-between items-center py-2">
        <Skeleton className="h-4 w-24" />
        <div className="flex gap-4">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
      </div>
      <div className="h-48 rounded-xl bg-muted/20 w-full animate-pulse" />
      <Skeleton className="h-14 w-full rounded-2xl" />
      <div className="space-y-3">
        <div className="flex justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-12" />
        </div>
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
  const weekDay = weekDays[date.getDay()];
  return `${month}/${day} (${weekDay})`;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim().toLowerCase();
  if (!q) return text;
  const index = text.toLowerCase().indexOf(q);
  if (index === -1) return text;
  const before = text.slice(0, index);
  const match = text.slice(index, index + q.length);
  const after = text.slice(index + q.length);
  return (
    <>
      {before}
      <mark className="bg-primary/15 text-foreground rounded-sm px-0.5">{match}</mark>
      {after}
    </>
  );
}

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Sparkles,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Heart,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { EmotionBadge } from '@/components/EmotionBadge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { mockEntries, emotionConfig } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { toast } from 'sonner';

const aiRecommendations: Record<string, string[]> = {
  '1': [
    '自然の中で過ごす時間を週に2〜3回取り入れてみましょう',
    '読書のような静かな活動は心の安定に効果的です',
  ],
  '2': [
    '同僚への感謝の気持ちを言葉にしてみましょう',
    '仕事の区切りに5分間の深呼吸を試してみてください',
    'タスクを小さく分けると焦りが軽減されます',
  ],
  '3': [
    '友人との交流を月に2回は計画してみましょう',
    '楽しかった体験を日記に詳しく書くと幸福感が長続きします',
  ],
  '4': [
    '1日の中で小さな達成感を得られる目標を1つ設定しましょう',
    'スクリーンタイムを減らして散歩に出かけてみてください',
    '「やったことリスト」を書くと充実感が増します',
  ],
  '5': [
    '感情を紙に書き出すと客観的に見つめられます',
    '怒りを感じたときは、6秒ルール（6秒待つ）を試してみてください',
  ],
  '6': [
    '大切な人に定期的に連絡を取る習慣をつけましょう',
    '寂しさを感じたら、自分に優しい言葉をかけてあげてください',
    '新しいコミュニティに参加してみるのも良いかもしれません',
  ],
  '7': [
    '新しい習慣は週2〜3回のペースで続けると定着しやすいです',
    '体を動かした後の気持ちよさを覚えておきましょう',
  ],
};

const emotionMemos: Record<string, string> = {
  '1': '心穏やかで安定した一日',
  '2': 'ストレスが高め、でもサポートあり',
  '3': 'ポジティブなエネルギーに満ちた日',
  '4': 'エネルギーが低め、充電が必要',
  '5': '怒りを感じたが、上手く対処できた',
  '6': '寂しさがあるが、繋がりも感じた',
  '7': '新しい挑戦で前向きな気持ち',
};

function formatDateFull(dateStr: string): string {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
  return `${month}/${day}（${weekDays[date.getDay()]}）`;
}

export default function DetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const [aiLoading, setAiLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const entryIndex = mockEntries.findIndex((e) => e.id === id);
  const entry = entryIndex !== -1 ? mockEntries[entryIndex] : null;

  const prevEntry = entryIndex < mockEntries.length - 1 ? mockEntries[entryIndex + 1] : null;
  const nextEntry = entryIndex > 0 ? mockEntries[entryIndex - 1] : null;

  useEffect(() => {
    setAiLoading(true);
    const timer = setTimeout(() => setAiLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [id]);

  if (!entry) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center text-3xl">
          🤔
        </div>
        <p className="text-muted-foreground">日記が見つかりませんでした</p>
        <Button onClick={() => router.push('/')} variant="outline" className="mt-2">
          ホームに戻る
        </Button>
      </div>
    );
  }

  const config = emotionConfig[entry.emotion];
  const recommendations = aiRecommendations[entry.id] ?? [
    '今日の気持ちを大切にしてください',
    '自分のペースで過ごしましょう',
  ];
  const memo = emotionMemos[entry.id] ?? '記録された日';

  return (
    <div className="flex flex-col min-h-full">
      {/* AppBar */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="flex items-center justify-between px-4 md:px-8 h-14">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-10 h-10 -ml-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary/60 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-1.5 text-foreground">
            <Calendar size={15} className="text-muted-foreground" />
            <span className="text-base font-medium">{formatDateFull(entry.date)}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => router.push(`/write?edit=${entry.id}`)}
              className="flex items-center justify-center w-10 h-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary/60 transition-colors"
            >
              <Pencil size={18} />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center justify-center w-10 h-10 -mr-2 rounded-xl text-muted-foreground/60 hover:text-destructive hover:bg-destructive/5 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 w-full px-5 md:px-8 py-6 space-y-5 pb-32">
        {/* Emotion Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="border-none shadow-card bg-card overflow-hidden relative gap-0">
            <div
              className="h-1 w-full"
              style={{ background: `linear-gradient(90deg, ${config.color}, ${config.color}66)` }}
            />
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                  style={{ backgroundColor: `${config.color}15` }}
                >
                  {config.emoji}
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <EmotionBadge emotion={entry.emotion} size="sm" />
                    <div className="flex items-baseline gap-1 ml-auto">
                      <span className="text-xl font-medium text-foreground">
                        {entry.emotionScore}
                      </span>
                      <span className="text-xs text-muted-foreground">/ 100</span>
                    </div>
                  </div>

                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${entry.emotionScore}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: config.color, opacity: 0.75 }}
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">{memo}</p>
                </div>
              </div>

              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/30">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] text-muted-foreground bg-secondary/60 px-2.5 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Body Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
        >
          <Card className="border border-border/40 shadow-card gap-0">
            <CardContent className="p-5">
              <p
                className="text-foreground/90 whitespace-pre-wrap"
                style={{ fontSize: '16px', lineHeight: '1.85', letterSpacing: '0.01em' }}
              >
                {entry.content}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Comment Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16 }}
        >
          <Card className="border border-primary/15 shadow-card bg-gradient-to-br from-primary/[0.04] to-transparent gap-0 overflow-hidden">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Sparkles size={14} className="text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">AIの振り返り</span>
              </div>

              {aiLoading ? (
                <AiSkeleton />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <p className="text-sm text-foreground/80 leading-relaxed">{entry.aiSummary}</p>

                  <div className="h-px bg-primary/10" />

                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5">
                      <Lightbulb size={13} className="text-primary/70" />
                      <span className="text-xs font-medium text-foreground/70">おすすめの行動</span>
                    </div>

                    <ul className="space-y-2.5">
                      {recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-medium shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-sm text-muted-foreground leading-relaxed">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-primary/8">
                    <Heart size={12} className="text-primary/50" />
                    <span className="text-xs text-muted-foreground/70">
                      無理せず、あなたのペースで大丈夫です
                    </span>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Prev / Next Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.24 }}
          className="grid grid-cols-2 gap-3 pt-2"
        >
          {prevEntry ? (
            <button
              onClick={() => router.push(`/detail/${prevEntry.id}`)}
              className={cn(
                'flex flex-col items-start gap-1.5 p-4 rounded-xl',
                'bg-card border border-border/40 shadow-sm',
                'hover:shadow-md hover:border-border/60 transition-all',
                'active:scale-[0.98] text-left'
              )}
            >
              <div className="flex items-center gap-1 text-muted-foreground">
                <ChevronLeft size={14} />
                <span className="text-[10px] uppercase tracking-wider">前の日</span>
              </div>
              <span className="text-xs font-medium text-foreground">
                {formatDateShort(prevEntry.date)}
              </span>
              <span className="text-[11px] text-muted-foreground/70 line-clamp-1">
                {emotionConfig[prevEntry.emotion].emoji} {emotionConfig[prevEntry.emotion].label}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextEntry ? (
            <button
              onClick={() => router.push(`/detail/${nextEntry.id}`)}
              className={cn(
                'flex flex-col items-end gap-1.5 p-4 rounded-xl',
                'bg-card border border-border/40 shadow-sm',
                'hover:shadow-md hover:border-border/60 transition-all',
                'active:scale-[0.98] text-right'
              )}
            >
              <div className="flex items-center gap-1 text-muted-foreground">
                <span className="text-[10px] uppercase tracking-wider">次の日</span>
                <ChevronRight size={14} />
              </div>
              <span className="text-xs font-medium text-foreground">
                {formatDateShort(nextEntry.date)}
              </span>
              <span className="text-[11px] text-muted-foreground/70 line-clamp-1">
                {emotionConfig[nextEntry.emotion].emoji} {emotionConfig[nextEntry.emotion].label}
              </span>
            </button>
          ) : (
            <div />
          )}
        </motion.div>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        title="この日記を削除しますか？"
        description={`${formatDateFull(entry.date)}の記録が完全に削除されます`}
        confirmLabel="削除する"
        cancelLabel="キャンセル"
        variant="danger"
        onConfirm={() => {
          setShowDeleteConfirm(false);
          toast.success('日記を削除しました', {
            description: `${formatDateFull(entry.date)}の記録`,
          });
          setTimeout(() => router.push('/history'), 300);
        }}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
}

function AiSkeleton() {
  return (
    <div className="space-y-4 py-1">
      <div className="flex items-center gap-2 text-xs text-primary/60">
        <span className="w-4 h-4 border-2 border-primary/20 border-t-primary/60 rounded-full animate-spin" />
        <span>分析中…</span>
      </div>
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-full bg-primary/5" />
        <Skeleton className="h-4 w-5/6 bg-primary/5" />
        <Skeleton className="h-4 w-4/6 bg-primary/5" />
      </div>
      <div className="h-px bg-primary/10" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-24 bg-primary/5" />
        <div className="space-y-2 pl-1">
          <Skeleton className="h-4 w-full bg-primary/5" />
          <Skeleton className="h-4 w-5/6 bg-primary/5" />
        </div>
      </div>
    </div>
  );
}

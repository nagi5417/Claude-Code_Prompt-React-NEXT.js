'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, Sparkles, Lightbulb, BarChart3, ArrowUp, ArrowDown, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { mockEntries, emotionConfig, type Emotion } from '@/data/mockData';
import { motion } from 'motion/react';

type PeriodKey = 'week' | 'month' | 'quarter';

interface ChartPoint {
  label: string;
  score: number;
  emotion: Emotion;
}

const weeklyData: ChartPoint[] = [
  { label: '2/19', score: 85, emotion: 'happy' },
  { label: '2/20', score: 40, emotion: 'sad' },
  { label: '2/21', score: 30, emotion: 'angry' },
  { label: '2/22', score: 50, emotion: 'neutral' },
  { label: '2/23', score: 91, emotion: 'happy' },
  { label: '2/24', score: 45, emotion: 'anxious' },
  { label: '2/25', score: 82, emotion: 'calm' },
];

const monthlyData: ChartPoint[] = [
  { label: '1/27', score: 60, emotion: 'neutral' },
  { label: '1/30', score: 72, emotion: 'calm' },
  { label: '2/2', score: 55, emotion: 'anxious' },
  { label: '2/5', score: 68, emotion: 'happy' },
  { label: '2/8', score: 43, emotion: 'sad' },
  { label: '2/11', score: 78, emotion: 'happy' },
  { label: '2/14', score: 65, emotion: 'calm' },
  { label: '2/17', score: 52, emotion: 'anxious' },
  { label: '2/19', score: 85, emotion: 'happy' },
  { label: '2/20', score: 40, emotion: 'sad' },
  { label: '2/21', score: 30, emotion: 'angry' },
  { label: '2/22', score: 50, emotion: 'neutral' },
  { label: '2/23', score: 91, emotion: 'happy' },
  { label: '2/24', score: 45, emotion: 'anxious' },
  { label: '2/25', score: 82, emotion: 'calm' },
];

const quarterlyData: ChartPoint[] = [
  { label: '12月上', score: 58, emotion: 'neutral' },
  { label: '12月中', score: 63, emotion: 'calm' },
  { label: '12月下', score: 70, emotion: 'happy' },
  { label: '1月上', score: 52, emotion: 'anxious' },
  { label: '1月中', score: 48, emotion: 'sad' },
  { label: '1月下', score: 65, emotion: 'calm' },
  { label: '2月上', score: 72, emotion: 'happy' },
  { label: '2月中', score: 55, emotion: 'anxious' },
  { label: '2月下', score: 75, emotion: 'calm' },
];

const chartDataMap: Record<PeriodKey, ChartPoint[]> = {
  week: weeklyData,
  month: monthlyData,
  quarter: quarterlyData,
};

const periodLabels: Record<PeriodKey, string> = {
  week: '週間',
  month: '月間',
  quarter: '3ヶ月',
};

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartPoint }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  const config = emotionConfig[data.emotion];
  return (
    <div className="bg-card border border-border/60 shadow-modal rounded-xl px-3.5 py-2.5 min-w-[100px]">
      <p className="text-[11px] text-muted-foreground mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="text-base">{config.emoji}</span>
        <span className="text-sm font-medium text-foreground">{data.score}</span>
        <span className="text-[11px] text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

function ActiveDot(props: { cx?: number; cy?: number }) {
  const { cx, cy } = props;
  return (
    <g>
      <circle cx={cx} cy={cy} r={6} fill="#7B6FB5" fillOpacity={0.2} />
      <circle cx={cx} cy={cy} r={3.5} fill="#fff" stroke="#7B6FB5" strokeWidth={2} />
    </g>
  );
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [period, setPeriod] = useState<PeriodKey>('week');
  const [loading, setLoading] = useState(true);
  const hasData = mockEntries.length > 0;

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, [period]);

  const data = chartDataMap[period];

  const stats = useMemo(() => {
    const scores = data.map((d) => d.score);
    const avg = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
    const max = Math.max(...scores);
    const min = Math.min(...scores);

    const emotionCounts: Record<string, number> = {};
    data.forEach((d) => {
      emotionCounts[d.emotion] = (emotionCounts[d.emotion] || 0) + 1;
    });
    const topEmotion = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0][0] as Emotion;

    return { avg, max, min, topEmotion };
  }, [data]);

  if (!hasData) {
    return (
      <div className="px-5 md:px-8 pt-6 md:pt-8 pb-24">
        <div>
          <h1 className="text-foreground text-xl font-medium">分析</h1>
          <p className="text-xs text-muted-foreground mt-1">あなたの心の動きを可視化します</p>
        </div>
        <div className="mt-12">
          <EmptyState
            icon={BarChart3}
            title="データがありません"
            description="日記を記録すると、感情の傾向がグラフで確認できます"
            action={
              <Button onClick={() => router.push('/write')} className="mt-1">
                日記を書く
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 md:px-8 pt-6 md:pt-8 pb-8 space-y-6">
      {/* AppBar */}
      <div>
        <h1 className="text-foreground text-xl font-medium">分析</h1>
        <p className="text-xs text-muted-foreground mt-1">あなたの心の動きを可視化します</p>
      </div>

      {/* Period Tabs */}
      <div className="flex gap-2 p-1 bg-secondary/50 rounded-xl">
        {(['week', 'month', 'quarter'] as PeriodKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setPeriod(key)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              period === key
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {periodLabels[key]}
          </button>
        ))}
      </div>

      {/* Chart Card */}
      <motion.div
        key={period}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-5 pb-2 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">感情スコアの推移</p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-xl font-medium text-foreground">{stats.avg}</span>
                  <span className="text-xs text-muted-foreground">平均</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-emotion-calm bg-emotion-calm/10 px-2 py-1 rounded-full">
                <TrendingUp size={12} />
                <span>安定傾向</span>
              </div>
            </div>

            {loading ? (
              <ChartSkeleton />
            ) : (
              <div className="h-[200px] w-full -ml-2">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 4 }}>
                    <defs>
                      <linearGradient id={`grad-${period}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7B6FB5" stopOpacity={0.18} />
                        <stop offset="100%" stopColor="#7B6FB5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(0,0,0,0.04)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10, fill: '#999' }}
                      axisLine={false}
                      tickLine={false}
                      tickMargin={8}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#999' }}
                      axisLine={false}
                      tickLine={false}
                      domain={[0, 100]}
                      ticks={[0, 25, 50, 75, 100]}
                    />
                    <RechartsTooltip
                      content={<CustomTooltip />}
                      cursor={{ stroke: '#7B6FB5', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#7B6FB5"
                      strokeWidth={2.5}
                      fill={`url(#grad-${period})`}
                      dot={{ r: 2.5, fill: '#7B6FB5', stroke: '#fff', strokeWidth: 1.5 }}
                      activeDot={<ActiveDot />}
                      animationDuration={600}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.08 }}
        className="grid grid-cols-3 gap-3"
      >
        <SummaryCard loading={loading}>
          <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
            <BarChart3 size={15} className="text-primary" />
          </div>
          <span className="text-xl font-medium text-foreground">{stats.avg}</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">平均スコア</span>
        </SummaryCard>

        <SummaryCard loading={loading}>
          <div className="w-8 h-8 rounded-xl bg-emotion-calm/10 flex items-center justify-center mb-2">
            <div className="flex flex-col items-center">
              <ArrowUp size={10} className="text-emotion-calm -mb-0.5" />
              <ArrowDown size={10} className="text-emotion-angry -mt-0.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium text-emotion-calm">{stats.max}</span>
            <span className="text-[10px] text-muted-foreground">/</span>
            <span className="text-sm font-medium text-emotion-angry">{stats.min}</span>
          </div>
          <span className="text-[10px] text-muted-foreground mt-0.5">最高 / 最低</span>
        </SummaryCard>

        <SummaryCard loading={loading}>
          <div className="w-8 h-8 rounded-xl bg-secondary/80 flex items-center justify-center mb-2 text-base">
            {emotionConfig[stats.topEmotion].emoji}
          </div>
          <span className="text-sm font-medium text-foreground">
            {emotionConfig[stats.topEmotion].label}
          </span>
          <span className="text-[10px] text-muted-foreground mt-0.5">多い感情</span>
        </SummaryCard>
      </motion.div>

      {/* Insight Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.16 }}
      >
        <Card className="border border-primary/12 shadow-card bg-gradient-to-br from-primary/[0.04] to-transparent gap-0 overflow-hidden">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles size={14} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">AIインサイト</span>
            </div>

            {loading ? (
              <InsightSkeleton />
            ) : (
              <div className="space-y-4">
                <div className="space-y-3">
                  <InsightRow
                    color="#2A9D8F"
                    title="ポジティブな傾向"
                    text="友人との交流がある日は感情スコアが平均20%高くなっています。社交的な活動を意識的に取り入れましょう。"
                  />
                  <InsightRow
                    color="#958CC6"
                    title="注意ポイント"
                    text="週の中盤にストレスが高まる傾向があります。水曜日にリフレッシュタイムを設けることをおすすめします。"
                  />
                </div>

                <div className="h-px bg-primary/10" />

                <div className="space-y-3">
                  <div className="flex items-center gap-1.5">
                    <Lightbulb size={13} className="text-primary/70" />
                    <span className="text-xs font-medium text-foreground/70">おすすめの行動</span>
                  </div>

                  <ul className="space-y-2.5">
                    {[
                      '毎日15分の散歩を日課に取り入れてみましょう',
                      '寝る前に「良かったこと3つ」を書く習慣がおすすめです',
                      '週に1回は友人や家族と過ごす時間を作りましょう',
                    ].map((rec, i) => (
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
                    7日間連続で記録中 — この調子で続けましょう
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function SummaryCard({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  if (loading) {
    return (
      <Card className="border border-border/40 shadow-card gap-0">
        <CardContent className="p-4 flex flex-col items-center">
          <Skeleton className="w-8 h-8 rounded-xl mb-2" />
          <Skeleton className="w-10 h-5 mb-1" />
          <Skeleton className="w-14 h-3" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-border/40 shadow-card gap-0">
      <CardContent className="p-4 flex flex-col items-center text-center">{children}</CardContent>
    </Card>
  );
}

function InsightRow({ color, title, text }: { color: string; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <div className="w-1 shrink-0 rounded-full mt-0.5" style={{ backgroundColor: color }} />
      <div>
        <p className="text-xs font-medium text-foreground mb-0.5">{title}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function ChartSkeleton() {
  return (
    <div className="h-[200px] w-full flex flex-col justify-end gap-2 py-4">
      <div className="flex items-center gap-2 text-xs text-primary/60 mb-2">
        <span className="w-4 h-4 border-2 border-primary/20 border-t-primary/60 rounded-full animate-spin" />
        <span>データを読み込み中…</span>
      </div>
      <div className="flex items-end gap-2 flex-1">
        {[40, 65, 30, 55, 80, 45, 70, 50, 60].map((h, i) => (
          <Skeleton key={i} className="flex-1 rounded-sm bg-primary/5" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function InsightSkeleton() {
  return (
    <div className="space-y-4 py-1">
      <div className="flex items-center gap-2 text-xs text-primary/60">
        <span className="w-4 h-4 border-2 border-primary/20 border-t-primary/60 rounded-full animate-spin" />
        <span>分析中…</span>
      </div>
      <div className="space-y-3">
        <div className="flex gap-3">
          <Skeleton className="w-1 h-12 bg-primary/8" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-20 bg-primary/5" />
            <Skeleton className="h-3 w-full bg-primary/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

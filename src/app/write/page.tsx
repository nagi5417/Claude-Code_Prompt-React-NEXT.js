'use client';

import { Suspense, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ArrowLeft,
  Check,
  Moon,
  Dumbbell,
  UtensilsCrossed,
  Droplets,
  AlertCircle,
  Pencil,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEntries, emotionConfig, type Emotion } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface EmotionChip {
  key: Emotion;
  label: string;
  emoji: string;
}

const emotionChips: EmotionChip[] = [
  { key: 'happy', label: '嬉しい', emoji: '😊' },
  { key: 'calm', label: '落ち着き', emoji: '😌' },
  { key: 'anxious', label: '不安', emoji: '😰' },
  { key: 'angry', label: '怒り', emoji: '😠' },
  { key: 'sad', label: '悲しい', emoji: '😢' },
  { key: 'neutral', label: '疲れ', emoji: '😮‍💨' },
];

interface LifeLogItem {
  key: string;
  label: string;
  icon: React.ElementType;
  options: string[];
}

const lifeLogItems: LifeLogItem[] = [
  {
    key: 'sleep',
    label: '睡眠',
    icon: Moon,
    options: ['よく眠れた', '普通', 'あまり眠れなかった'],
  },
  { key: 'exercise', label: '運動', icon: Dumbbell, options: ['した', 'しなかった'] },
  { key: 'meal', label: '食事', icon: UtensilsCrossed, options: ['3食', '2食', '1食以下'] },
  { key: 'water', label: '水分', icon: Droplets, options: ['十分', '少なめ'] },
];

const DRAFT_KEY = 'mindlog_write_draft';

interface DraftData {
  content: string;
  selectedEmotions: Emotion[];
  lifeLogs: Record<string, string>;
  savedAt: string;
}

function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export default function WritePage() {
  return (
    <Suspense fallback={<WritePageSkeleton />}>
      <WritePageInner />
    </Suspense>
  );
}

function WritePageSkeleton() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="flex items-center justify-between px-4 md:px-8 h-14">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-9 w-16 rounded-xl" />
        </div>
      </header>
      <div className="flex-1 px-5 md:px-8 py-6 space-y-6">
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}

function WritePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const editId = useMemo(() => searchParams.get('edit'), [searchParams]);
  const editEntry = useMemo(
    () => (editId ? mockEntries.find((e) => e.id === editId) ?? null : null),
    [editId]
  );
  const isEditMode = editEntry !== null;

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [content, setContent] = useState('');
  const [selectedEmotions, setSelectedEmotions] = useState<Emotion[]>([]);
  const [lifeLogs, setLifeLogs] = useState<Record<string, string>>({});
  const [showError, setShowError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (initialized) return;

    if (isEditMode && editEntry) {
      setContent(editEntry.content);
      setSelectedEmotions([editEntry.emotion]);
      setLifeLogs({});
      setInitialized(true);
    } else {
      try {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (saved) {
          const draft: DraftData = JSON.parse(saved);
          const savedDate = new Date(draft.savedAt).toDateString();
          const today = new Date().toDateString();
          if (savedDate === today) {
            setContent(draft.content);
            setSelectedEmotions(draft.selectedEmotions);
            setLifeLogs(draft.lifeLogs);
            setHasDraft(true);
          } else {
            localStorage.removeItem(DRAFT_KEY);
          }
        }
      } catch {
        // ignore parse errors
      }
      setInitialized(true);
    }
  }, [isEditMode, editEntry, initialized]);

  useEffect(() => {
    const timer = setTimeout(() => textareaRef.current?.focus(), 400);
    return () => clearTimeout(timer);
  }, []);

  const dateStr =
    isEditMode && editEntry
      ? formatDateLabel(editEntry.date)
      : `${new Date().getMonth() + 1}月${new Date().getDate()}日`;

  const toggleEmotion = useCallback((emotion: Emotion) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion) ? prev.filter((e) => e !== emotion) : [...prev, emotion]
    );
    setShowError(false);
  }, []);

  const setLifeLog = useCallback((key: string, value: string) => {
    setLifeLogs((prev) => (prev[key] === value ? { ...prev, [key]: '' } : { ...prev, [key]: value }));
  }, []);

  const saveDraft = useCallback(() => {
    const draft: DraftData = {
      content,
      selectedEmotions,
      lifeLogs,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    setHasDraft(true);
    toast('下書きを保存しました', {
      description: '次回開いたときに復元されます',
      duration: 2000,
    });
  }, [content, selectedEmotions, lifeLogs]);

  const handleSave = useCallback(() => {
    if (!content.trim()) {
      setShowError(true);
      textareaRef.current?.focus();
      return;
    }

    setIsSaving(true);

    setTimeout(() => {
      localStorage.removeItem(DRAFT_KEY);
      setIsSaving(false);

      if (isEditMode) {
        toast.success('日記を更新しました', {
          description: `${dateStr}の記録を変更しました`,
          duration: 2500,
        });
        setTimeout(() => router.push(`/detail/${editId}`), 600);
      } else {
        toast.success('保存したよ', {
          description: '今日の記録が保存されました',
          duration: 2500,
        });
        setTimeout(() => router.push('/'), 600);
      }
    }, 500);
  }, [content, router, isEditMode, editId, dateStr]);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setShowError(false);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.max(200, el.scrollHeight) + 'px';
  };

  const canSave = content.trim().length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* AppBar */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="flex items-center justify-between px-4 md:px-8 h-14">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-10 h-10 -ml-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-secondary/60 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex items-center gap-1.5">
            {isEditMode && <Pencil size={14} className="text-primary" />}
            <h1 className="text-base font-medium text-foreground">
              {isEditMode ? `${dateStr}の日記を編集` : `${dateStr}の日記`}
            </h1>
          </div>

          <Button
            size="sm"
            disabled={isSaving}
            onClick={handleSave}
            className="h-9 px-4 text-sm font-medium rounded-xl"
          >
            {isSaving ? (
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {isEditMode ? '更新中' : '保存中'}
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <Check size={16} />
                {isEditMode ? '更新' : '保存'}
              </span>
            )}
          </Button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 w-full px-5 md:px-8 py-6 space-y-6 pb-32">
        {/* Edit mode indicator */}
        <AnimatePresence>
          {isEditMode && editEntry && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2 px-3 py-2.5 bg-primary/5 border border-primary/15 rounded-xl text-xs text-primary">
                <Pencil size={13} className="shrink-0" />
                <span className="flex-1">
                  {formatDateLabel(editEntry.date)}の日記を編集中 ・
                  {emotionConfig[editEntry.emotion].emoji} {emotionConfig[editEntry.emotion].label}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Draft indicator */}
        <AnimatePresence>
          {!isEditMode && hasDraft && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2 px-3 py-2 bg-accent rounded-xl text-xs text-primary">
                <span className="flex-1">下書きから復元しました</span>
                <button
                  onClick={() => {
                    setContent('');
                    setSelectedEmotions([]);
                    setLifeLogs({});
                    setHasDraft(false);
                    localStorage.removeItem(DRAFT_KEY);
                  }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  クリア
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Textarea */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card
            className={cn(
              'border shadow-card transition-all duration-200 gap-0',
              showError ? 'border-destructive/50 shadow-destructive/10' : 'border-border/50'
            )}
          >
            <CardContent className="p-4">
              <textarea
                ref={textareaRef}
                value={content}
                onChange={handleTextareaChange}
                placeholder={isEditMode ? '日記の内容を編集...' : '今日はどんな一日だった？'}
                className={cn(
                  'w-full min-h-[200px] bg-transparent resize-none outline-none',
                  'text-base leading-relaxed text-foreground',
                  'placeholder:text-muted-foreground/40'
                )}
                style={{ fontSize: '16px' }}
              />
              <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-2">
                <span className="text-xs text-muted-foreground">{content.length} 文字</span>
                {!isEditMode && content.length > 0 && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={saveDraft}
                    className="text-xs text-primary/70 hover:text-primary transition-colors px-2 py-1 rounded-lg hover:bg-primary/5"
                  >
                    下書き保存
                  </motion.button>
                )}
              </div>
            </CardContent>
          </Card>

          <AnimatePresence>
            {showError && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-center gap-1.5 mt-2 px-1 text-xs text-destructive"
              >
                <AlertCircle size={13} />
                <span>日記の内容を入力してください</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Emotion Chips */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-medium text-foreground/80">
              {isEditMode ? '気持ちを変更' : '今の気持ち'}
            </h3>
            <span className="text-xs text-muted-foreground">複数選択OK</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {emotionChips.map((chip) => {
              const isSelected = selectedEmotions.includes(chip.key);
              return (
                <button
                  key={chip.key}
                  onClick={() => toggleEmotion(chip.key)}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm transition-all duration-200',
                    'border-2 active:scale-95',
                    isSelected
                      ? 'border-primary bg-primary/10 text-foreground shadow-sm'
                      : 'border-transparent bg-secondary/70 text-muted-foreground hover:bg-secondary'
                  )}
                >
                  <span className="text-base">{chip.emoji}</span>
                  <span>{chip.label}</span>
                  {isSelected && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-0.5">
                      <Check size={14} className="text-primary" />
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* Life Log */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-medium text-foreground/80">今日のログ</h3>
            <span className="text-xs text-muted-foreground">任意</span>
          </div>

          <div className="space-y-3">
            {lifeLogItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.key} className="flex items-center gap-3">
                  <div className="flex items-center gap-2 min-w-[72px] text-muted-foreground">
                    <Icon size={16} strokeWidth={1.5} />
                    <span className="text-xs">{item.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 flex-1">
                    {item.options.map((option) => {
                      const isActive = lifeLogs[item.key] === option;
                      return (
                        <button
                          key={option}
                          onClick={() => setLifeLog(item.key, option)}
                          className={cn(
                            'text-xs px-3 py-1.5 rounded-full transition-all duration-200 active:scale-95',
                            isActive
                              ? 'bg-primary/10 text-primary border border-primary/30'
                              : 'bg-secondary/50 text-muted-foreground border border-transparent hover:bg-secondary'
                          )}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Bottom Save Area */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.24 }}
          className="space-y-3 pt-2"
        >
          <Button
            className="w-full h-12 text-base font-medium shadow-sm rounded-2xl"
            size="lg"
            disabled={isSaving}
            onClick={handleSave}
          >
            {isSaving
              ? isEditMode
                ? '更新中...'
                : '保存中...'
              : isEditMode
                ? '変更を保存する'
                : '記録する'}
          </Button>

          {!isEditMode && canSave && (
            <Button
              variant="ghost"
              className="w-full h-10 text-sm text-muted-foreground hover:text-foreground"
              onClick={saveDraft}
            >
              下書きとして保存
            </Button>
          )}

          {isEditMode && (
            <Button
              variant="ghost"
              className="w-full h-10 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => router.back()}
            >
              編集をキャンセル
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}

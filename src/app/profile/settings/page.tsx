'use client';

import { useRef, type ElementType } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Moon,
  Sun,
  Type,
  Bell,
  BellOff,
  Clock,
  BookOpen,
  Mail,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Info,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { useSettingsStore, type FontSize } from '@/hooks/useSettingsStore';

export default function GeneralSettingsPage() {
  const router = useRouter();

  const darkMode = useSettingsStore((s) => s.darkMode);
  const setDarkMode = useSettingsStore((s) => s.setDarkMode);
  const fontSize = useSettingsStore((s) => s.fontSize);
  const setFontSize = useSettingsStore((s) => s.setFontSize);
  const notifications = useSettingsStore((s) => s.notifications);
  const setNotifications = useSettingsStore((s) => s.setNotifications);
  const hour = useSettingsStore((s) => s.notifyHour);
  const minute = useSettingsStore((s) => s.notifyMinute);
  const setHour = useSettingsStore((s) => s.setNotifyHour);
  const setMinute = useSettingsStore((s) => s.setNotifyMinute);

  const handleNotificationToggle = (v: boolean) => {
    setNotifications(v);
    toast.success(v ? 'リマインダーをONにしました' : 'リマインダーをOFFにしました', {
      description: v
        ? `毎日 ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} に通知します`
        : undefined,
    });
  };

  return (
    <div className="flex flex-col min-h-full px-5 md:px-8 pt-6 md:pt-8 pb-28 space-y-6">
      {/* AppBar */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors shrink-0"
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <h1 className="text-lg font-medium text-foreground">設定</h1>
      </div>

      {/* Display Settings */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">表示</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            {/* Dark Mode */}
            <div className="flex items-center gap-4 px-5 py-4">
              <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                {darkMode ? (
                  <Moon size={16} className="text-primary" />
                ) : (
                  <Sun size={16} className="text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">ダークモード</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">目に優しい暗い配色に切替</p>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>

            <Divider />

            {/* Font Size */}
            <div className="px-5 py-4 space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                  <Type size={16} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">フォントサイズ</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">テキストの表示サイズ</p>
                </div>
              </div>
              <FontSizeSegment value={fontSize} onChange={setFontSize} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">通知</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-center gap-4 px-5 py-4">
              <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                {notifications ? (
                  <Bell size={16} className="text-primary" />
                ) : (
                  <BellOff size={16} className="text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">リマインダー通知</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">毎日決まった時間にお知らせ</p>
              </div>
              <Switch checked={notifications} onCheckedChange={handleNotificationToggle} />
            </div>

            {notifications && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Divider />
                <div className="flex items-center gap-4 px-5 py-4">
                  <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">通知時間</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">毎日この時間に通知します</p>
                  </div>
                  <TimePicker
                    hour={hour}
                    minute={minute}
                    onHourChange={setHour}
                    onMinuteChange={setMinute}
                  />
                </div>

                <div className="px-5 pb-4">
                  <p className="text-[10px] text-muted-foreground/60 mb-2 uppercase tracking-wider">
                    プリセット
                  </p>
                  <div className="flex gap-2">
                    {[
                      { label: '朝', emoji: '🌅', h: 7, m: 0 },
                      { label: '昼', emoji: '☀️', h: 12, m: 0 },
                      { label: '夕方', emoji: '🌇', h: 18, m: 0 },
                      { label: '夜', emoji: '🌙', h: 21, m: 0 },
                    ].map((preset) => {
                      const isActive = hour === preset.h && minute === preset.m;
                      return (
                        <button
                          key={preset.label}
                          onClick={() => {
                            setHour(preset.h);
                            setMinute(preset.m);
                            toast.success(`${preset.label}の通知に変更しました`, {
                              description: `毎日 ${String(preset.h).padStart(2, '0')}:${String(preset.m).padStart(2, '0')} に通知します`,
                            });
                          }}
                          className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs transition-all duration-200 active:scale-95 ${
                            isActive
                              ? 'bg-primary/10 text-primary border border-primary/30'
                              : 'bg-secondary/50 text-muted-foreground border border-transparent hover:bg-secondary'
                          }`}
                        >
                          <span className="text-sm">{preset.emoji}</span>
                          <span className="font-medium">{preset.label}</span>
                          <span className="text-[10px] opacity-60">
                            {String(preset.h).padStart(2, '0')}:00
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">サポート</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <LinkRow
              icon={BookOpen}
              label="利用ガイド"
              description="基本的な使い方を確認"
              onClick={() =>
                toast('利用ガイド', { description: '利用ガイドページを表示します' })
              }
            />
            <Divider />
            <LinkRow
              icon={Mail}
              label="お問い合わせ"
              description="ご意見やご質問はこちら"
              onClick={() =>
                toast('お問い合わせ', { description: 'メールアプリが起動します' })
              }
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Version */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.18 }}
        className="px-1"
      >
        <div className="flex items-start gap-2">
          <Info size={12} className="text-muted-foreground/40 mt-0.5 shrink-0" />
          <p className="text-[11px] text-muted-foreground/50 leading-relaxed">
            kokoro diary v0.1.0 — 設定は自動的に保存されます。
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-border/40 mx-5" />;
}

const fontOptions: { value: FontSize; label: string; preview: string }[] = [
  { value: 'small', label: '小', preview: 'Aa' },
  { value: 'medium', label: '中', preview: 'Aa' },
  { value: 'large', label: '大', preview: 'Aa' },
];

function FontSizeSegment({
  value,
  onChange,
}: {
  value: FontSize;
  onChange: (v: FontSize) => void;
}) {
  return (
    <div className="flex bg-secondary/50 p-1 rounded-xl gap-1">
      {fontOptions.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`relative flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-lg transition-all ${
              active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground/70'
            }`}
          >
            <span
              className={`font-medium transition-all ${
                opt.value === 'small' ? 'text-xs' : opt.value === 'large' ? 'text-base' : 'text-sm'
              }`}
            >
              {opt.preview}
            </span>
            <span className="text-[10px]">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function TimePicker({
  hour,
  minute,
  onHourChange,
  onMinuteChange,
}: {
  hour: number;
  minute: number;
  onHourChange: (h: number) => void;
  onMinuteChange: (m: number) => void;
}) {
  const incrementHour = () => onHourChange(hour >= 23 ? 0 : hour + 1);
  const decrementHour = () => onHourChange(hour <= 0 ? 23 : hour - 1);
  const incrementMinute = () => onMinuteChange(minute >= 55 ? 0 : minute + 5);
  const decrementMinute = () => onMinuteChange(minute <= 0 ? 55 : minute - 5);

  return (
    <div className="flex items-center gap-1">
      <TimeUnit value={hour} pad={2} onIncrement={incrementHour} onDecrement={decrementHour} />
      <span className="text-sm font-medium text-foreground/60 px-0.5">:</span>
      <TimeUnit value={minute} pad={2} onIncrement={incrementMinute} onDecrement={decrementMinute} />
    </div>
  );
}

function TimeUnit({
  value,
  pad,
  onIncrement,
  onDecrement,
}: {
  value: number;
  pad: number;
  onIncrement: () => void;
  onDecrement: () => void;
}) {
  const holdRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startHold = (fn: () => void) => {
    fn();
    holdRef.current = setInterval(fn, 150);
  };
  const stopHold = () => {
    if (holdRef.current) {
      clearInterval(holdRef.current);
      holdRef.current = null;
    }
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onMouseDown={() => startHold(onIncrement)}
        onMouseUp={stopHold}
        onMouseLeave={stopHold}
        onTouchStart={() => startHold(onIncrement)}
        onTouchEnd={stopHold}
        className="w-9 h-6 flex items-center justify-center text-muted-foreground/50 hover:text-primary transition-colors rounded-lg"
      >
        <ChevronUp size={14} />
      </button>
      <div className="w-9 h-9 flex items-center justify-center bg-secondary/60 rounded-lg">
        <span className="text-sm font-medium text-foreground tabular-nums">
          {String(value).padStart(pad, '0')}
        </span>
      </div>
      <button
        onMouseDown={() => startHold(onDecrement)}
        onMouseUp={stopHold}
        onMouseLeave={stopHold}
        onTouchStart={() => startHold(onDecrement)}
        onTouchEnd={stopHold}
        className="w-9 h-6 flex items-center justify-center text-muted-foreground/50 hover:text-primary transition-colors rounded-lg"
      >
        <ChevronDown size={14} />
      </button>
    </div>
  );
}

function LinkRow({
  icon: Icon,
  label,
  description,
  onClick,
}: {
  icon: ElementType;
  label: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-accent/40 active:bg-accent/60 rounded-none"
    >
      <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
        <Icon size={16} className="text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">{description}</p>
      </div>
      <ChevronRight size={16} className="text-muted-foreground/40 shrink-0" />
    </button>
  );
}

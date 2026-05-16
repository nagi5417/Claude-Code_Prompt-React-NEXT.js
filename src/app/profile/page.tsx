'use client';

import {
  User,
  Flame,
  CalendarDays,
  TrendingUp,
  ChevronRight,
  Shield,
  Download,
  LogOut,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { mockEntries } from '@/data/mockData';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const userData = {
  name: 'ユーザー',
  initial: 'U',
  streakDays: 7,
  totalEntries: mockEntries.length,
  joinedDate: '2026年1月',
};

const recentAvg = Math.round(
  mockEntries.slice(0, 7).reduce((s, e) => s + e.emotionScore, 0) /
    Math.min(7, mockEntries.length)
);

export default function ProfilePage() {
  const router = useRouter();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  return (
    <div className="px-5 md:px-8 pt-6 md:pt-8 pb-8 space-y-6">
      {/* AppBar */}
      <div>
        <h1 className="text-xl font-medium text-foreground">プロフィール</h1>
        <p className="text-xs text-muted-foreground mt-1">あなたの記録と設定</p>
      </div>

      {/* User Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                <User size={28} className="text-primary" />
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-base font-medium text-foreground truncate">{userData.name}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {userData.joinedDate}から利用中
                </p>

                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex items-center gap-1 bg-emotion-happy/10 text-emotion-happy px-2.5 py-1 rounded-full">
                    <Flame size={12} />
                    <span className="text-xs font-medium">{userData.streakDays}日連続</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06 }}
        className="grid grid-cols-2 gap-3"
      >
        <StatCard
          icon={CalendarDays}
          iconBg="bg-primary/10"
          iconColor="text-primary"
          value={`${userData.totalEntries}日`}
          label="記録日数"
        />
        <StatCard
          icon={TrendingUp}
          iconBg="bg-emotion-calm/10"
          iconColor="text-emotion-calm"
          value={`${recentAvg}`}
          label="直近7日平均"
          unit="/ 100"
        />
      </motion.div>

      {/* Settings Menu */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="space-y-3"
      >
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <MenuItem
              icon={SlidersHorizontal}
              label="全般設定"
              description="表示・通知・アプリ情報"
              onClick={() => router.push('/profile/settings')}
            />
            <div className="h-px bg-border/40 mx-5" />
            <MenuItem
              icon={Settings}
              label="アカウント"
              description="名前・メールの変更"
              onClick={() => router.push('/profile/account')}
            />
            <div className="h-px bg-border/40 mx-5" />
            <MenuItem
              icon={Shield}
              label="プライバシー"
              description="データの管理・削除"
              onClick={() => router.push('/profile/privacy')}
            />
            <div className="h-px bg-border/40 mx-5" />
            <MenuItem
              icon={Download}
              label="データエクスポート"
              description="日記データをダウンロード"
              onClick={() => router.push('/profile/data')}
            />
          </CardContent>
        </Card>

        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <button
              onClick={() => setShowLogoutDialog(true)}
              className="w-full flex items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-destructive/5 active:bg-destructive/8 rounded-none"
            >
              <div className="w-8 h-8 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                <LogOut size={15} className="text-destructive" />
              </div>
              <p className="text-sm font-medium text-destructive">ログアウト</p>
            </button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="text-center pt-2 pb-4 space-y-1"
      >
        <p className="text-[11px] text-muted-foreground/50">kokoro diary v0.1.0</p>
        <p className="text-[10px] text-muted-foreground/40">あなたの心に寄り添う、静かな記録アプリ</p>
      </motion.div>

      <ConfirmDialog
        open={showLogoutDialog}
        title="ログアウトしますか？"
        description="この操作は取り消せません"
        confirmLabel="確認"
        cancelLabel="キャンセル"
        onConfirm={() => {
          setShowLogoutDialog(false);
          toast.success('ログアウトしました');
        }}
        onCancel={() => setShowLogoutDialog(false)}
      />
    </div>
  );
}

function StatCard({
  icon: Icon,
  iconBg,
  iconColor,
  value,
  label,
  unit,
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  value: string;
  label: string;
  unit?: string;
}) {
  return (
    <Card className="border border-border/40 shadow-card gap-0">
      <CardContent className="p-4 flex flex-col items-center text-center">
        <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center mb-2.5`}>
          <Icon size={16} className={iconColor} />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-medium text-foreground">{value}</span>
          {unit && <span className="text-[10px] text-muted-foreground">{unit}</span>}
        </div>
        <span className="text-[11px] text-muted-foreground mt-1">{label}</span>
      </CardContent>
    </Card>
  );
}

function MenuItem({
  icon: Icon,
  label,
  description,
  onClick,
}: {
  icon: React.ElementType;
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

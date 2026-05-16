'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Shield, Lock, Trash2, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function PrivacySettingsPage() {
  const router = useRouter();
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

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
        <h1 className="text-lg font-medium text-foreground">プライバシー</h1>
      </div>

      {/* Data Privacy */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">データプライバシー</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="flex items-center gap-4 px-5 py-4">
              <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                <Shield size={16} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">利用状況の送信</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  アプリ改善のための匿名データを送信
                </p>
              </div>
              <Switch
                checked={analyticsEnabled}
                onCheckedChange={(v) => {
                  setAnalyticsEnabled(v);
                  toast.success(v ? '利用状況の送信をONにしました' : '利用状況の送信をOFFにしました');
                }}
              />
            </div>

            <div className="h-px bg-border/40 mx-5" />

            <div className="flex items-center gap-4 px-5 py-4">
              <div className="w-9 h-9 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                <Lock size={16} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">日記の暗号化</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  すべての日記はエンドツーエンドで暗号化
                </p>
              </div>
              <span className="text-xs text-emotion-calm font-medium">有効</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Privacy Policy */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">法的情報</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <button
              onClick={() =>
                toast('プライバシーポリシー', { description: 'ブラウザで開きます' })
              }
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-accent/40 transition-colors"
            >
              <p className="text-sm font-medium text-foreground">プライバシーポリシー</p>
              <span className="text-xs text-primary">表示</span>
            </button>
            <div className="h-px bg-border/40 mx-5" />
            <button
              onClick={() => toast('利用規約', { description: 'ブラウザで開きます' })}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-accent/40 transition-colors"
            >
              <p className="text-sm font-medium text-foreground">利用規約</p>
              <span className="text-xs text-primary">表示</span>
            </button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
      >
        <div className="flex items-center gap-1.5 px-1 mb-2">
          <AlertTriangle size={12} className="text-destructive/70" />
          <p className="text-xs text-destructive/70">危険な操作</p>
        </div>
        <Card className="border border-destructive/20 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-destructive/5 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                <Trash2 size={16} className="text-destructive" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-destructive">アカウントを削除</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  すべてのデータが完全に削除されます
                </p>
              </div>
            </button>
          </CardContent>
        </Card>
      </motion.div>

      <ConfirmDialog
        open={showDeleteDialog}
        title="アカウントを削除しますか？"
        description="すべての日記データが完全に削除され、元に戻すことはできません"
        confirmLabel="削除する"
        cancelLabel="キャンセル"
        variant="danger"
        onConfirm={() => {
          setShowDeleteDialog(false);
          toast.error('アカウントの削除はバックエンド実装後に対応します');
        }}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Mail, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function AccountSettingsPage() {
  const router = useRouter();
  const [name, setName] = useState('ユーザー');
  const [email, setEmail] = useState('user@example.com');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success('アカウント情報を更新しました');
    }, 800);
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
        <h1 className="text-lg font-medium text-foreground">アカウント</h1>
      </div>

      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
          <User size={36} className="text-primary" />
        </div>
        <button className="text-sm text-primary hover:underline">アイコンを変更</button>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">プロフィール情報</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            {/* Name */}
            <div className="px-5 py-4 space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <User size={14} />
                <label className="text-xs font-medium">表示名</label>
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={cn(
                  'w-full h-10 px-3 rounded-xl text-sm bg-secondary/50 border border-transparent',
                  'outline-none transition-all duration-200',
                  'focus:border-primary/40 focus:ring-2 focus:ring-primary/10 focus:bg-card'
                )}
              />
            </div>

            <div className="h-px bg-border/40 mx-5" />

            {/* Email */}
            <div className="px-5 py-4 space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail size={14} />
                <label className="text-xs font-medium">メールアドレス</label>
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={cn(
                  'w-full h-10 px-3 rounded-xl text-sm bg-secondary/50 border border-transparent',
                  'outline-none transition-all duration-200',
                  'focus:border-primary/40 focus:ring-2 focus:ring-primary/10 focus:bg-card'
                )}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Password Change */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
      >
        <p className="text-xs text-muted-foreground px-1 mb-2">セキュリティ</p>
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-0">
            <button
              onClick={() => toast('パスワード変更', { description: '変更メールを送信します' })}
              className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors hover:bg-accent/40"
            >
              <div>
                <p className="text-sm font-medium text-foreground">パスワードを変更</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">確認メールを送信します</p>
              </div>
              <span className="text-xs text-primary">変更</span>
            </button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.18 }}
      >
        <Button
          className="w-full h-12 text-base font-medium rounded-2xl"
          disabled={isSaving}
          onClick={handleSave}
        >
          {isSaving ? (
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              保存中...
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Check size={16} />
              変更を保存
            </span>
          )}
        </Button>
      </motion.div>
    </div>
  );
}

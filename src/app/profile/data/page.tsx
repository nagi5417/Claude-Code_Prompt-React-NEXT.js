'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, FileText, FileJson, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEntries } from '@/data/mockData';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function DataExportPage() {
  const router = useRouter();
  const [exporting, setExporting] = useState(false);

  const handleExportJSON = () => {
    setExporting(true);
    setTimeout(() => {
      const data = JSON.stringify(mockEntries, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mindlog_diary_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExporting(false);
      toast.success('JSONでエクスポートしました');
    }, 800);
  };

  const handleExportCSV = () => {
    setExporting(true);
    setTimeout(() => {
      const headers = ['日付', '感情', 'スコア', '内容', 'タグ'];
      const rows = mockEntries.map((e) => [
        e.date,
        e.emotion,
        e.emotionScore,
        `"${e.content.replace(/"/g, '""')}"`,
        e.tags.join('|'),
      ]);
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mindlog_diary_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setExporting(false);
      toast.success('CSVでエクスポートしました');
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
        <h1 className="text-lg font-medium text-foreground">データエクスポート</h1>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Calendar size={22} className="text-primary" />
              </div>
              <div>
                <p className="text-base font-medium text-foreground">{mockEntries.length}件の日記</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {mockEntries[mockEntries.length - 1]?.date} 〜 {mockEntries[0]?.date}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Export Options */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06 }}
        className="space-y-3"
      >
        <p className="text-xs text-muted-foreground px-1">エクスポート形式</p>

        <Card className="border border-border/40 shadow-card gap-0 overflow-hidden">
          <CardContent className="p-5 space-y-4">
            {/* JSON Export */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                <FileJson size={18} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">JSON形式</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  完全なデータ（AI分析含む）
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                disabled={exporting}
                onClick={handleExportJSON}
                className="shrink-0"
              >
                <Download size={14} className="mr-1.5" />
                保存
              </Button>
            </div>

            <div className="h-px bg-border/40" />

            {/* CSV Export */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/80 flex items-center justify-center shrink-0">
                <FileText size={18} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">CSV形式</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  スプレッドシートで開ける
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                disabled={exporting}
                onClick={handleExportCSV}
                className="shrink-0"
              >
                <Download size={14} className="mr-1.5" />
                保存
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="px-1"
      >
        <p className="text-[11px] text-muted-foreground/60 leading-relaxed">
          エクスポートされたデータにはすべての日記の内容が含まれます。安全な場所に保管してください。
        </p>
      </motion.div>
    </div>
  );
}

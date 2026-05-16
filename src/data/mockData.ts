import type { Emotion, DiaryEntry } from '@/types/diary';

export type { Emotion, DiaryEntry };

export const emotionConfig: Record<Emotion, { label: string; emoji: string; color: string }> = {
  happy: { label: '嬉しい', emoji: '😊', color: 'var(--emotion-happy)' },
  sad: { label: '悲しい', emoji: '😢', color: 'var(--emotion-sad)' },
  angry: { label: '怒り', emoji: '😠', color: 'var(--emotion-angry)' },
  calm: { label: '穏やか', emoji: '😌', color: 'var(--emotion-calm)' },
  anxious: { label: '不安', emoji: '😰', color: 'var(--emotion-anxious)' },
  neutral: { label: '普通', emoji: '😐', color: 'var(--emotion-neutral)' },
};

export const mockEntries: DiaryEntry[] = [
  {
    id: '1',
    date: '2026-02-25',
    content:
      '今日は朝から散歩に出かけた。公園の梅がきれいに咲いていて、春の訪れを感じた。午後はカフェで読書をして過ごした。心が穏やかな一日だった。',
    emotion: 'calm',
    emotionScore: 82,
    aiSummary:
      '自然との触れ合いがリラックス効果をもたらしています。日常にゆとりの時間を設けることで、心の安定を保てています。',
    tags: ['散歩', '読書', 'リラックス'],
  },
  {
    id: '2',
    date: '2026-02-24',
    content:
      'プロジェクトの締め切りが近づいて少し焦りを感じている。でも同僚が助けてくれて、なんとか進められた。チームワークに感謝。',
    emotion: 'anxious',
    emotionScore: 45,
    aiSummary:
      '仕事のプレッシャーがストレスの原因になっていますが、人間関係のサポートが心の支えになっています。',
    tags: ['仕事', 'チームワーク', 'ストレス'],
  },
  {
    id: '3',
    date: '2026-02-23',
    content:
      '友人と久しぶりにランチ。たくさん笑って楽しい時間を過ごせた。新しいイタリアンレストランがとても美味しかった！',
    emotion: 'happy',
    emotionScore: 91,
    aiSummary:
      '社交的な活動がポジティブな感情を生み出しています。友人との交流を定期的に行うことをおすすめします。',
    tags: ['友人', '食事', '楽しい'],
  },
  {
    id: '4',
    date: '2026-02-22',
    content:
      '一日中家にいて、特に何もしなかった。SNSを見ていたら時間が過ぎてしまい、少し罪悪感がある。',
    emotion: 'neutral',
    emotionScore: 50,
    aiSummary:
      '休息は大切ですが、目的のないスクリーンタイムは充実感を下げる傾向があります。小さな目標を設定してみましょう。',
    tags: ['休日', 'SNS'],
  },
  {
    id: '5',
    date: '2026-02-21',
    content:
      '上司に理不尽なことを言われて悔しかった。でも深呼吸して冷静に対応できた自分を褒めたい。',
    emotion: 'angry',
    emotionScore: 30,
    aiSummary:
      '怒りの感情を適切にコントロールできています。感情的にならず対処できたことは大きな成長です。',
    tags: ['仕事', '感情コントロール'],
  },
  {
    id: '6',
    date: '2026-02-20',
    content: '引っ越した友人のことを思い出して少し寂しくなった。でもビデオ通話をして元気をもらった。',
    emotion: 'sad',
    emotionScore: 40,
    aiSummary:
      '寂しさを感じることは自然な感情です。テクノロジーを活用して繋がりを維持できているのは良い対処法です。',
    tags: ['友人', '寂しさ', 'ビデオ通話'],
  },
  {
    id: '7',
    date: '2026-02-19',
    content: 'ヨガのクラスに初めて参加した。体がほぐれて気持ちもスッキリ。これからも続けたい。',
    emotion: 'happy',
    emotionScore: 85,
    aiSummary:
      '新しい活動への挑戦がポジティブな体験を生んでいます。身体的な活動は精神的な健康にも効果的です。',
    tags: ['ヨガ', '運動', '新しい体験'],
  },
];

export const weeklyEmotionData = [
  { day: '月', happy: 30, calm: 40, anxious: 10, sad: 10, angry: 5, neutral: 5 },
  { day: '火', happy: 45, calm: 25, anxious: 15, sad: 5, angry: 5, neutral: 5 },
  { day: '水', happy: 20, calm: 15, anxious: 35, sad: 15, angry: 10, neutral: 5 },
  { day: '木', happy: 10, calm: 20, anxious: 10, sad: 5, angry: 5, neutral: 50 },
  { day: '金', happy: 10, calm: 10, anxious: 15, sad: 5, angry: 50, neutral: 10 },
  { day: '土', happy: 15, calm: 20, anxious: 10, sad: 40, angry: 5, neutral: 10 },
  { day: '日', happy: 25, calm: 50, anxious: 5, sad: 5, angry: 5, neutral: 10 },
];

export const monthlyTrend = [
  { week: '1週', score: 65 },
  { week: '2週', score: 58 },
  { week: '3週', score: 72 },
  { week: '4週', score: 68 },
];

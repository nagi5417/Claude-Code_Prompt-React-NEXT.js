export type Emotion = 'happy' | 'sad' | 'angry' | 'calm' | 'anxious' | 'neutral';

export interface DiaryEntry {
  id: string;
  date: string;
  content: string;
  emotion: Emotion;
  emotionScore: number;
  aiSummary: string;
  tags: string[];
}

export interface DiaryEntryCreateInput {
  date: string;
  content: string;
  emotion: Emotion;
  emotionScore: number;
  aiSummary?: string;
  tags: string[];
}

export interface DiaryEntryUpdateInput {
  content?: string;
  emotion?: Emotion;
  emotionScore?: number;
  aiSummary?: string;
  tags?: string[];
}

export interface DiaryListResponse {
  entries: DiaryEntry[];
  total: number;
}

export interface DiaryQueryParams {
  emotion?: Emotion | 'all';
  period?: 'all' | 'week' | 'month';
  tag?: string;
  q?: string;
  page?: number;
  limit?: number;
}

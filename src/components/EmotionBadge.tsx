import { type Emotion, emotionConfig } from '@/data/mockData';

interface EmotionBadgeProps {
  emotion: Emotion;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const bgColorMap: Record<Emotion, string> = {
  happy: 'bg-emotion-happy/15 text-emotion-happy',
  sad: 'bg-emotion-sad/15 text-emotion-sad',
  angry: 'bg-emotion-angry/15 text-emotion-angry',
  calm: 'bg-emotion-calm/15 text-emotion-calm',
  anxious: 'bg-emotion-anxious/15 text-emotion-anxious',
  neutral: 'bg-emotion-neutral/15 text-emotion-neutral',
};

const sizeMap = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
  lg: 'px-4 py-1.5',
};

export function EmotionBadge({ emotion, size = 'md', showLabel = true }: EmotionBadgeProps) {
  const config = emotionConfig[emotion];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full ${bgColorMap[emotion]} ${sizeMap[size]}`}
    >
      <span>{config.emoji}</span>
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

interface EmotionPickerProps {
  selected: Emotion | null;
  onSelect: (emotion: Emotion) => void;
}

export function EmotionPicker({ selected, onSelect }: EmotionPickerProps) {
  const emotions = Object.entries(emotionConfig) as [Emotion, (typeof emotionConfig)[Emotion]][];
  return (
    <div className="grid grid-cols-3 gap-3">
      {emotions.map(([key, config]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200 ${
            selected === key
              ? 'border-primary bg-accent shadow-sm scale-[1.02]'
              : 'border-transparent bg-card hover:bg-accent/60'
          }`}
        >
          <span className="text-2xl">{config.emoji}</span>
          <span className="text-xs text-muted-foreground">{config.label}</span>
        </button>
      ))}
    </div>
  );
}

import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 text-center bg-card border border-border/40 rounded-xl',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-accent/60 flex items-center justify-center mb-4">
        <Icon size={24} className="text-primary/60" />
      </div>
      <h3 className="text-base font-medium text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed max-w-[240px]">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

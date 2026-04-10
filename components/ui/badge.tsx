import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  tone?: 'default' | 'success' | 'danger' | 'warning';
}

export function Badge({ children, tone = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
        tone === 'success' && 'bg-emerald-100 text-emerald-700',
        tone === 'danger' && 'bg-rose-100 text-rose-700',
        tone === 'warning' && 'bg-amber-100 text-amber-700',
        tone === 'default' && 'bg-slate-100 text-slate-700'
      )}
    >
      {children}
    </span>
  );
}

import { cn } from '@/src/lib/utils';

interface AmbientGlowProps {
  className?: string;
  variant?: 'hero' | 'section';
}

export function AmbientGlow({ className, variant = 'hero' }: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 overflow-hidden select-none',
        variant === 'hero' ? '-top-24 h-[520px]' : '-top-16 h-[320px]',
        className
      )}
    >
      <div
        className="mx-auto h-full max-w-5xl opacity-55"
        style={{
          background:
            variant === 'hero'
              ? 'radial-gradient(ellipse 62% 52% at 50% 18%, rgba(139, 92, 246, 0.16) 0%, rgba(99, 102, 241, 0.08) 42%, transparent 74%)'
              : 'radial-gradient(ellipse 55% 48% at 50% 35%, rgba(139, 92, 246, 0.10) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}

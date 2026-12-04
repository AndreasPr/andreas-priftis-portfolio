import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useMotionCapabilities } from '@/src/lib/motion';
import { cn } from '@/src/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { allowPointerEffects } = useMotionCapabilities();

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!allowPointerEffects || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={allowPointerEffects ? handleMouseMove : undefined}
      className={cn('group relative overflow-hidden surface-card', className)}
    >
      {allowPointerEffects ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139, 92, 246, 0.11), rgba(255, 255, 255, 0.03) 40%, transparent 72%)',
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

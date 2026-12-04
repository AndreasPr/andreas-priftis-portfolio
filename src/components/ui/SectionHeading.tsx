import type { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  italicWord,
  description,
  align = 'left',
  as = 'h2',
  action,
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const HeadingTag = as;

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center mx-auto max-w-2xl' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'max-w-2xl' : 'max-w-2xl')}>
        <p className="font-mono text-xs tracking-wide text-[#8B5CF6]">
          {kicker}
        </p>
        <HeadingTag
          className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]"
          style={{ textWrap: 'balance' }}
        >
          {title}{' '}
          {italicWord ? (
            <span className="font-editorial text-[1.12em] font-normal text-[#F5F5F7]/95">
              {italicWord}
            </span>
          ) : null}
        </HeadingTag>
        {description ? (
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

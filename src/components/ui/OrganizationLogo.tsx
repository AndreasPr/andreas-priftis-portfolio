import { useState, type ReactElement } from 'react';
import { Building2, Globe, GraduationCap, Landmark } from 'lucide-react';
import { resolveBrandAsset } from '../../data/brand-assets';

export type OrganizationLogoVariant = 'card' | 'inline' | 'compact';

export interface OrganizationLogoProps {
  name: string;
  label?: string;
  variant?: OrganizationLogoVariant;
  className?: string;
  surfaceMode?: 'dark' | 'light';
}

const variantMetrics: Record<
  OrganizationLogoVariant,
  { container: string; imgSize: number; text: string; icon: string }
> = {
  card: {
    container: 'h-11 w-11 rounded-xl',
    imgSize: 30,
    text: 'text-[11px] font-semibold tracking-wider',
    icon: 'h-5 w-5',
  },
  inline: {
    container: 'h-7 w-7 rounded-lg',
    imgSize: 20,
    text: 'text-[9px] font-semibold tracking-wider',
    icon: 'h-4 w-4',
  },
  compact: {
    container: 'h-5 w-5 rounded-md',
    imgSize: 15,
    text: 'text-[8px] font-semibold tracking-wider',
    icon: 'h-3.5 w-3.5',
  },
};

export function OrganizationLogo({
  name,
  label,
  variant = 'inline',
  className = '',
  surfaceMode = 'dark',
}: OrganizationLogoProps): ReactElement {
  const [failed, setFailed] = useState(false);
  const entry = resolveBrandAsset(name);
  const displayLabel = label ?? entry?.displayName ?? name;
  const metrics = variantMetrics[variant];

  const src =
    surfaceMode === 'light' && entry?.lightThemeSrc
      ? entry.lightThemeSrc
      : entry?.localPath ?? null;

  if (entry && entry.status === 'verified' && src && !failed) {
    const isDarkSurface = surfaceMode === 'dark';
    const containerBg = entry.needsLightPlate
      ? 'bg-[#F5F5F7] border-black/10'
      : isDarkSurface
        ? 'bg-[#121216] border-white/[0.1]'
        : 'bg-white border-zinc-200';

    const isWideWordmark =
      entry.id === 'ieee-embs' || entry.id === 'aiesec' || entry.id === 'aws';

    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border ${
          isWideWordmark && variant === 'card' ? 'h-11 px-2.5 rounded-xl' : metrics.container
        } ${containerBg} ${className}`}
        title={displayLabel}
      >
        <img
          src={src}
          alt={entry.alt}
          width={isWideWordmark ? metrics.imgSize * 2.2 : metrics.imgSize}
          height={metrics.imgSize}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`block object-contain select-none ${
            entry.id === 'uchicago' ? 'rounded-[5px]' : ''
          }`}
          style={{
            maxWidth: isWideWordmark ? metrics.imgSize * 2.4 : metrics.imgSize,
            maxHeight: metrics.imgSize,
          }}
        />
      </span>
    );
  }

  const fallbackBg =
    surfaceMode === 'light'
      ? 'bg-zinc-100 border-zinc-300 text-zinc-700'
      : 'bg-[#141418] border-white/[0.1] text-[#D4D4D8]';

  if (entry?.fallback === 'monogram' && entry.monogramText) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center border font-mono ${metrics.container} ${fallbackBg} ${className}`}
        title={displayLabel}
        role="img"
        aria-label={`${displayLabel} emblem`}
      >
        <span className={metrics.text}>{entry.monogramText}</span>
      </span>
    );
  }

  const lower = name.toLowerCase();
  const Icon = lower.includes('university') || lower.includes('school')
    ? GraduationCap
    : lower.includes('ziphost') || lower.includes('web')
      ? Globe
      : lower.includes('foundation') || lower.includes('iky')
        ? Landmark
        : Building2;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border ${metrics.container} ${fallbackBg} ${className}`}
      title={displayLabel}
      role="img"
      aria-label={`${displayLabel} icon`}
    >
      <Icon className={metrics.icon} aria-hidden="true" />
    </span>
  );
}

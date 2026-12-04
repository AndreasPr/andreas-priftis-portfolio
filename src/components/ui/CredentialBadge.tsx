import { useState, type ReactElement } from 'react';
import { Award } from 'lucide-react';
import { resolveBrandAsset } from '../../data/brand-assets';

export type CredentialBadgeSize = 'sm' | 'md' | 'lg' | 'xl';

export interface CredentialBadgeProps {
  credentialIdOrName: string;
  label?: string;
  size?: CredentialBadgeSize;
  className?: string;
}

const sizeClasses: Record<CredentialBadgeSize, { box: string; px: number; fallbackIcon: string }> = {
  sm: { box: 'h-8 w-8', px: 32, fallbackIcon: 'h-4 w-4' },
  md: { box: 'h-12 w-12', px: 48, fallbackIcon: 'h-5 w-5' },
  lg: { box: 'h-20 w-20', px: 80, fallbackIcon: 'h-7 w-7' },
  xl: { box: 'h-24 w-24 sm:h-28 sm:w-28', px: 112, fallbackIcon: 'h-8 w-8' },
};

/**
 * Renders verified Credly / AWS official credential PNG badges cleanly at responsive sizes.
 * Falls back to a neutral Award emblem if an asset fails to load or is unverified.
 */
export function CredentialBadge({
  credentialIdOrName,
  label,
  size = 'lg',
  className = '',
}: CredentialBadgeProps): ReactElement {
  const [failed, setFailed] = useState(false);
  const entry = resolveBrandAsset(credentialIdOrName);
  const displayLabel = label ?? entry?.displayName ?? credentialIdOrName;
  const metrics = sizeClasses[size];

  if (entry && entry.status === 'verified' && entry.localPath && !failed) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center ${metrics.box} ${className}`}
        title={displayLabel}
      >
        <img
          src={entry.localPath}
          alt={entry.alt}
          width={metrics.px}
          height={metrics.px}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)] select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#121216] text-[#A1A1AA] ${metrics.box} ${className}`}
      title={displayLabel}
      role="img"
      aria-label={`${displayLabel} badge`}
    >
      <Award className={metrics.fallbackIcon} aria-hidden="true" />
    </div>
  );
}

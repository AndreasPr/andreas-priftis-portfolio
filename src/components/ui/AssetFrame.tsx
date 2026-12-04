import { useState } from 'react';
import type { ManagedAsset } from '@/src/data/types';
import { cn } from '@/src/lib/utils';

interface AssetFrameProps {
  asset: ManagedAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showDevPlaceholder?: boolean;
}

export function AssetFrame({
  asset,
  className,
  imgClassName,
  priority = false,
  showDevPlaceholder = false,
}: AssetFrameProps) {
  const [failed, setFailed] = useState(false);

  // Hide unfinished dev-placeholder assets from the public production experience
  if (asset.status === 'dev-placeholder') {
    if (!import.meta.env.DEV || !showDevPlaceholder) {
      return null;
    }

    return (
      <div
        className={cn(
          'rounded-xl border border-dashed border-[#8B5CF6]/35 bg-[#111114] p-5 text-left',
          className
        )}
        data-asset-status="dev-placeholder"
      >
        <p className="font-mono text-xs text-[#8B5CF6]">Development Asset Slot</p>
        <p className="mt-1 text-sm font-medium text-[#F5F5F7]">{asset.label}</p>
        {asset.devNote ? (
          <p className="mt-1 text-xs text-[#A1A1AA]">{asset.devNote}</p>
        ) : null}
      </div>
    );
  }

  if (!asset.src || failed) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#111114] text-center p-6',
          className
        )}
      >
        <span className="font-mono text-xs text-[#A1A1AA]">{asset.label}</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('object-cover', imgClassName, className)}
    />
  );
}

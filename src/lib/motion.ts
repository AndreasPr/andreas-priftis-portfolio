import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isLowPowerOrMobile: boolean;
  allowDecorativeMotion: boolean;
  allowPointerEffects: boolean;
}

export function useMotionCapabilities(): MotionCapabilities {
  const reduced = Boolean(useReducedMotion());
  const [envState, setEnvState] = useState({
    isMobileOrCoarse: false,
    isLowPower: false,
  });

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const narrowQuery = window.matchMedia('(max-width: 767px)');

    const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 8;
    const memory =
      'deviceMemory' in navigator && typeof (navigator as { deviceMemory?: number }).deviceMemory === 'number'
        ? (navigator as { deviceMemory: number }).deviceMemory
        : 8;

    const isLowPower = cores <= 4 || memory <= 4;

    const update = () => {
      setEnvState({
        isMobileOrCoarse: coarseQuery.matches || narrowQuery.matches,
        isLowPower,
      });
    };

    update();
    coarseQuery.addEventListener('change', update);
    narrowQuery.addEventListener('change', update);
    return () => {
      coarseQuery.removeEventListener('change', update);
      narrowQuery.removeEventListener('change', update);
    };
  }, []);

  const isLowPowerOrMobile = envState.isMobileOrCoarse || envState.isLowPower;

  return {
    prefersReducedMotion: reduced,
    isLowPowerOrMobile,
    allowDecorativeMotion: !reduced && !isLowPowerOrMobile,
    allowPointerEffects: !reduced && !isLowPowerOrMobile,
  };
}

import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 14, className }: RevealProps) {
  const prefersReduced = useReducedMotion();
  const [canObserve, setCanObserve] = useState(true);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setCanObserve(false);
    }
  }, []);

  // Progressive enhancement: never hide content if reduced motion is preferred
  // or if IntersectionObserver is unavailable.
  if (prefersReduced || !canObserve) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

import { cn } from '@/src/lib/utils';

interface MonogramAPProps {
  className?: string;
  size?: number;
}

export function MonogramAP({ className, size = 28 }: MonogramAPProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="#111114"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      <path
        d="M8.5 25.5L14.2 10.5H16.6L21.5 25.5M10.8 20.4H18.4"
        stroke="#F5F5F7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 25.5V10.5H25.2C27.5 10.5 29 11.9 29 14.1C29 16.3 27.5 17.7 25.2 17.7H21"
        stroke="#8B5CF6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

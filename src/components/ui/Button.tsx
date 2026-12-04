import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#F5F5F7] text-[#08080A] hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_24px_-6px_rgba(139,92,246,0.45)]',
  secondary:
    'bg-[#18181D] text-[#F5F5F7] border border-white/[0.1] hover:border-white/[0.2] hover:bg-[#1E1E25]',
  ghost:
    'bg-transparent text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs font-medium',
  md: 'h-10 px-5 text-sm font-medium',
  lg: 'h-11 px-6 text-sm font-medium',
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 ease-out cursor-pointer disabled:opacity-50 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

type ButtonProps = SharedStyleProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends SharedStyleProps {
  to: string;
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

type ExternalButtonLinkProps = SharedStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function ExternalButtonLink({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}: ExternalButtonLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </a>
  );
}

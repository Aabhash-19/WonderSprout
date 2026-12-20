import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "sunshine" | "ghost";
type Size = "md" | "lg" | "sm";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--wonder-plum)] text-white hover:bg-[var(--wonder-plum-dark)] shadow-sm border border-transparent",
  secondary:
    "bg-[var(--wonder-forest)] text-white hover:bg-[var(--wonder-forest-dark)] shadow-sm border border-transparent",
  outline:
    "bg-white/80 text-[var(--wonder-plum)] border border-[var(--wonder-plum)]/35 hover:bg-[var(--wonder-plum-soft)] hover:border-[var(--wonder-plum)]",
  sunshine:
    "bg-[var(--wonder-sunshine)] text-[var(--wonder-ink)] hover:bg-[#eab022] shadow-sm border border-transparent",
  ghost:
    "bg-transparent text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)] border border-transparent",
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[46px] px-5 py-2.5 text-[0.95rem]",
  lg: "min-h-[52px] px-7 py-3.5 text-base",
};

export const buttonBaseClass =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:translate-y-0 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-55 cursor-pointer select-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${buttonBaseClass} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  onClick,
  ariaLabel,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${buttonBaseClass} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

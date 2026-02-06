import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  text: string;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const variantStyle = {
  primary:
    "bg-black text-white hover:bg-neutral-900 focus-visible:ring-neutral-900",
  secondary:
    "bg-neutral-900 text-white hover:bg-black focus-visible:ring-neutral-900",
  ghost:
    "bg-transparent text-neutral-900 hover:bg-neutral-100 border border-neutral-200 focus-visible:ring-neutral-900",
};

const sizeStyle = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
};

const baseStyle =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  size = "md",
  text,
  icon,
  fullWidth,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${baseStyle} ${variantStyle[variant]} ${sizeStyle[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{text}</span>
    </button>
  );
}

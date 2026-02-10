import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  iconLeft?: ReactNode;
  error?: string;
  labelClassName?: string;
}

export function Input({ label, iconLeft, error, labelClassName, className = "", ...rest }: InputProps) {
  return (
    <div className="w-full space-y-1">
      {label && (
        <label className={`block text-sm font-medium text-neutral-800 ${labelClassName ?? ""}`}>
          {label}
        </label>
      )}
      <div className="relative">
        {iconLeft && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
            {iconLeft}
          </div>
        )}
        <input
          className={
            `w-full rounded-xl border border-neutral-200 bg-white/80 px-3 py-2 text-sm text-neutral-900 shadow-sm outline-none transition 
            placeholder:text-neutral-400 
            focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 
            hover:border-neutral-300
            disabled:cursor-not-allowed disabled:bg-neutral-100 ` +
            (iconLeft ? "pl-9 " : "") +
            className
          }
          {...rest}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}


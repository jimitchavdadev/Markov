import type { FC, HTMLAttributes } from "react";
import type { BadgeVariant } from "./types";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: "bg-emerald-950/80 text-emerald-400 border-emerald-800/60",
  warning: "bg-amber-950/80 text-amber-400 border-amber-800/60",
  error: "bg-rose-950/80 text-rose-400 border-rose-800/60",
  neutral: "bg-slate-800/80 text-slate-300 border-slate-700/60",
  info: "bg-cyan-950/80 text-cyan-400 border-cyan-800/60",
  primary: "bg-blue-950/80 text-blue-400 border-blue-800/60",
};

export const Badge: FC<BadgeProps> = ({ variant = "neutral", className = "", children, ...props }) => {
  const v = variantClasses[variant];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${v} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

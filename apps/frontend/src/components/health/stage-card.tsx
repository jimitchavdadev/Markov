import type { ReactNode } from "react";

interface StageCardProps {
  stageNumber: string;
  badgeText: string;
  badgeClass: string;
  icon: string;
  iconColor: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function StageCard({
  stageNumber,
  badgeText,
  badgeClass,
  icon,
  iconColor,
  title,
  description,
  children,
}: StageCardProps) {
  return (
    <div className="flex-1 bg-surface-container rounded-lg p-space-md flex flex-col justify-between relative overflow-hidden border border-surface-container/60">
      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className={`font-label-caps text-label-caps uppercase tracking-widest font-semibold ${iconColor}`}>
            {stageNumber}
          </span>
          <span className={`px-space-xs py-0.5 rounded font-code-compact text-code-compact border whitespace-nowrap shrink-0 ${badgeClass}`}>
            {badgeText}
          </span>
        </div>
        <div className="flex items-center gap-space-xs text-on-surface mb-2">
          <span className={`material-symbols-outlined text-[18px] ${iconColor}`}>{icon}</span>
          <span className="font-headline-sm text-headline-sm font-semibold">{title}</span>
        </div>
        <p className="font-body-muted text-body-muted text-on-surface-variant mb-space-md text-xs leading-relaxed">
          {description}
        </p>
      </div>
      <div className="bg-surface-container-lowest p-space-sm rounded font-code-compact text-code-compact space-y-1 border border-surface-container/40">
        {children}
      </div>
    </div>
  );
}

export function StageArrow({ icon = "arrow_forward", color = "text-primary" }: { icon?: string; color?: string }) {
  return (
    <div className="hidden lg:flex items-center justify-center text-outline">
      <div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center border border-surface-container">
        <span className={`material-symbols-outlined text-[15px] ${color}`}>{icon}</span>
      </div>
    </div>
  );
}

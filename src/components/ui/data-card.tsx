import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        "rounded-xl border border-border bg-card/80 backdrop-blur-sm transition-all duration-200",
        "hover:border-white/[0.12] hover:bg-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, action, children }: { title: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-3">
      <div className="text-[14px] font-semibold tracking-tight">{title}</div>
      <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
        {children}
        {action}
      </div>
    </div>
  );
}

export function PageHeader({
  title, subtitle, actions,
}: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6 mb-6">
      <div>
        <h1 className="text-[28px] md:text-[32px] font-semibold tracking-tight leading-tight">{title}</h1>
        {subtitle && <p className="text-[13.5px] text-muted-foreground mt-1.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function Badge({
  tone = "neutral", children, className,
}: { tone?: "neutral" | "success" | "danger" | "warning" | "info" | "brand"; children: ReactNode; className?: string }) {
  const map: Record<string, string> = {
    neutral: "bg-white/[0.06] text-muted-foreground",
    success: "bg-success/15 text-[oklch(0.84_0.18_148)]",
    danger: "bg-destructive/15 text-[oklch(0.78_0.18_27)]",
    warning: "bg-warning/15 text-[oklch(0.86_0.16_75)]",
    info: "bg-info/15 text-[oklch(0.78_0.15_254)]",
    brand: "bg-primary/15 text-[oklch(0.82_0.15_290)]",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium", map[tone], className)}>
      {children}
    </span>
  );
}
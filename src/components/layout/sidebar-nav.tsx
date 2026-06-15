import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  Activity,
  Bell,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  FileCheck2,
  AlertTriangle,
  Scale,
  Network,
  BarChart3,
  Brain,
  ShieldCheck,
  Wallet,
  Gauge,
  Plug,
  Cpu,
  Route as RouteIcon,
  MessageSquareCode,
  FileLock2,
  Users,
  KeyRound,
  ScrollText,
  Building2,
  Receipt,
  ChevronDown,
  Sparkles,
  HeartPulse,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentType, SVGProps } from "react";

type Item = {
  label: string;
  to: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: number;
};
type Section = { label: string; items: Item[] };

const NAV: Section[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", to: "/", icon: LayoutGrid },
      { label: "Activity", to: "/activity", icon: Activity },
      { label: "Notifications", to: "/notifications", icon: Bell, badge: 8 },
    ],
  },
  {
    label: "Code Intelligence",
    items: [
      { label: "Projects", to: "/projects", icon: FolderGit2 },
      { label: "Repositories", to: "/repositories", icon: GitBranch },
      { label: "Pull Requests", to: "/pull-requests", icon: GitPullRequest },
      { label: "Reviews", to: "/reviews", icon: FileCheck2 },
      { label: "Findings Explorer", to: "/findings", icon: AlertTriangle },
      { label: "Rules", to: "/rules", icon: Scale },
      { label: "Knowledge Graph", to: "/knowledge-graph", icon: Network },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Engineering Analytics", to: "/analytics/engineering", icon: BarChart3 },
      { label: "AI Analytics", to: "/analytics/ai", icon: Brain },
      { label: "Security Analytics", to: "/analytics/security", icon: ShieldCheck },
      { label: "Cost Analytics", to: "/analytics/cost", icon: Wallet },
      { label: "Productivity Analytics", to: "/analytics/productivity", icon: Gauge },
    ],
  },
  {
    label: "AI Platform",
    items: [
      { label: "Providers", to: "/providers", icon: Plug },
      { label: "Models", to: "/models", icon: Cpu },
      { label: "Routing", to: "/routing", icon: RouteIcon },
      { label: "Prompt Profiles", to: "/prompt-profiles", icon: MessageSquareCode },
      { label: "AI Policies", to: "/policies", icon: FileLock2 },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Team Management", to: "/team", icon: Users },
      { label: "Roles & Permissions", to: "/roles", icon: KeyRound },
      { label: "Audit Logs", to: "/audit", icon: ScrollText },
      { label: "Organization Settings", to: "/org", icon: Building2 },
      { label: "Billing & Usage", to: "/billing", icon: Receipt },
      { label: "API Health", to: "/endpoint-health", icon: HeartPulse },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Profile", to: "/profile", icon: Users },
      { label: "Settings", to: "/settings", icon: KeyRound },
    ],
  },
];

export function SidebarNav() {
  const { location } = useRouterState();
  const path = location.pathname;
  return (
    <aside className="w-[280px] shrink-0 border-r border-border bg-sidebar flex flex-col h-screen sticky top-0">
      <div className="h-[72px] flex items-center gap-2 px-5 border-b border-border">
        <div className="size-8 rounded-lg bg-gradient-to-br from-primary via-primary/80 to-info flex items-center justify-center shadow-[0_0_24px_-6px_var(--brand)]">
          <Sparkles className="size-4 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-[15px] font-semibold tracking-tight">Opzenix</div>
          <div className="text-[11px] text-muted-foreground -mt-0.5">
            AI-Powered Engineering Intelligence Platform
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4 space-y-5">
        {NAV.map((sec) => (
          <div key={sec.label}>
            <div className="px-2 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/70">
              {sec.label}
            </div>
            <ul className="space-y-0.5">
              {sec.items.map((it) => {
                const Icon = it.icon;
                const active = it.to === "/" ? path === "/" : path.startsWith(it.to);
                return (
                  <li key={it.to}>
                    <Link
                      to={it.to}
                      className={cn(
                        "group flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-all duration-150",
                        active
                          ? "bg-gradient-to-r from-primary/15 to-primary/[0.04] text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/[0.03]",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0",
                          active
                            ? "text-primary"
                            : "text-muted-foreground group-hover:text-foreground",
                        )}
                      />
                      <span className="flex-1 truncate">{it.label}</span>
                      {it.badge ? (
                        <span className="ml-auto rounded-md bg-primary/20 text-primary px-1.5 py-0.5 text-[10px] font-semibold">
                          {it.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-border p-3 space-y-2">
        <Link
          to="/org"
          className="w-full flex items-center gap-2.5 rounded-md bg-white/[0.03] hover:bg-white/[0.06] transition px-2.5 py-2 text-left"
        >
          <div className="size-8 rounded-md bg-gradient-to-br from-info to-primary flex items-center justify-center text-[11px] font-bold">
            OP
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-medium truncate">Opzenix</div>
            <div className="text-[10.5px] text-muted-foreground">
              AI-Powered Engineering Intelligence Platform
            </div>
          </div>
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </Link>
        <Link
          to="/profile"
          className="w-full flex items-center gap-2.5 rounded-md hover:bg-white/[0.04] transition px-2.5 py-2 text-left"
        >
          <div className="size-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-[11px] font-bold relative">
            AB
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-success ring-2 ring-sidebar" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-medium truncate">Abhishek</div>
            <div className="text-[10.5px] text-muted-foreground">Administrator</div>
          </div>
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </Link>
      </div>
    </aside>
  );
}

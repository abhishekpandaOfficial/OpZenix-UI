import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader } from "@/components/ui/data-card";
import { CheckCircle2, GitPullRequest, GitBranch, UserPlus, Sparkles, AlertTriangle, FileCheck2 } from "lucide-react";

export const Route = createFileRoute("/_app/activity")({
  head: () => ({ meta: [{ title: "Activity · Opzenix" }] }),
  component: () => {
    const items = [
      { icon: CheckCircle2, color: "text-success", title: "Review RVW-2481 completed on opzenix/backend", t: "2 minutes ago", actor: "AI Reviewer · Gemini" },
      { icon: GitPullRequest, color: "text-info", title: "Pull Request #3367 opened in opzenix/frontend", t: "15 minutes ago", actor: "sarah.j" },
      { icon: FileCheck2, color: "text-primary", title: "Review RVW-2480 completed with 8 findings", t: "32 minutes ago", actor: "AI Reviewer · Meta" },
      { icon: AlertTriangle, color: "text-warning", title: "3 new critical findings in opzenix/ai-engine", t: "1 hour ago", actor: "Security Scanner" },
      { icon: GitBranch, color: "text-primary", title: "Repository opzenix/ai-engine added", t: "1 hour ago", actor: "Sarah Johnson" },
      { icon: UserPlus, color: "text-muted-foreground", title: "User Alex Smith invited as Reviewer", t: "2 hours ago", actor: "Abhishek" },
      { icon: Sparkles, color: "text-warning", title: "Provider Gemini updated · new model Gemini 2.5 Pro", t: "3 hours ago", actor: "System" },
      { icon: CheckCircle2, color: "text-success", title: "Daily security policy enforcement complete", t: "5 hours ago", actor: "System" },
      { icon: GitPullRequest, color: "text-info", title: "Pull Request #3361 merged to main", t: "6 hours ago", actor: "leo.k" },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Activity" subtitle="A real-time timeline of everything happening across your workspace." />
        <Card>
          <CardHeader title="Today" />
          <ol className="px-5 pb-5 relative">
            <div className="absolute left-[31px] top-2 bottom-2 w-px bg-border" />
            {items.map((a, i) => {
              const Icon = a.icon;
              return (
                <li key={i} className="flex gap-4 py-3 relative">
                  <div className={`size-8 rounded-md bg-card border border-border flex items-center justify-center ${a.color} z-10`}>
                    <Icon className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-[13px] font-medium">{a.title}</div>
                      <div className="text-[11px] text-muted-foreground shrink-0">{a.t}</div>
                    </div>
                    <div className="text-[11.5px] text-muted-foreground">{a.actor}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>
      </div>
    );
  },
});

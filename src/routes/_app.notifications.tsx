import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/ui/data-card";
import { Bell, AlertTriangle, CheckCircle2, GitPullRequest, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications · Opzenix" }] }),
  component: () => {
    const items = [
      { icon: AlertTriangle, tone: "warning", title: "3 critical findings in opzenix/ai-engine", body: "Severity: critical · Detected by Security Rules v2", t: "2m", unread: true },
      { icon: GitPullRequest, tone: "info", title: "PR #3367 needs your review", body: "opzenix/frontend · opened by sarah.j", t: "12m", unread: true },
      { icon: CheckCircle2, tone: "success", title: "Review RVW-2481 completed", body: "12 findings · cost $0.42 · Gemini 2.5 Pro", t: "18m", unread: true },
      { icon: Sparkles, tone: "brand", title: "Gemini 2.5 Pro is now available", body: "Switch default model in Routing settings", t: "1h", unread: false },
      { icon: Bell, tone: "neutral", title: "Weekly digest is ready", body: "View your Monday – Sunday engineering report", t: "1d", unread: false },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Notifications" subtitle="Catch up on reviews, findings and platform updates." actions={
          <>
            <button className="h-10 px-3 rounded-lg border border-border bg-card text-[13px]">Mark all as read</button>
            <button className="h-10 px-3 rounded-lg border border-border bg-card text-[13px]">Preferences</button>
          </>
        } />
        <div className="flex gap-2 text-[12.5px]">
          {["All", "Unread", "Mentions", "Reviews", "Findings", "System"].map((t, i) => (
            <button key={t} className={`px-3 py-1.5 rounded-md border border-border ${i===0?"bg-white/[0.06] text-foreground":"bg-card text-muted-foreground hover:text-foreground"}`}>{t}</button>
          ))}
        </div>
        <Card>
          <ul className="divide-y divide-border">
            {items.map((n, i) => {
              const Icon = n.icon;
              return (
                <li key={i} className="flex gap-4 px-5 py-4 hover:bg-white/[0.03] transition cursor-pointer">
                  <div className={`size-9 rounded-md bg-white/[0.04] flex items-center justify-center text-${n.tone === "warning" ? "warning" : n.tone === "info" ? "info" : n.tone === "success" ? "success" : "primary"}`}>
                    <Icon className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-[13px] font-medium flex items-center gap-2">
                        {n.title}{n.unread && <span className="size-1.5 rounded-full bg-primary" />}
                      </div>
                      <div className="text-[11px] text-muted-foreground shrink-0">{n.t}</div>
                    </div>
                    <div className="text-[12px] text-muted-foreground">{n.body}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    );
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { GripVertical, ArrowRight, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/routing")({
  head: () => ({ meta: [{ title: "Routing · Opzenix" }] }),
  component: () => {
    const rules = [
      { name: "Critical security reviews", when: "rule_category = security AND severity ≥ high", to: "claude-4.5-sonnet", fallback: "gemini-2.5-pro" },
      { name: "Frontend pull requests", when: "repo MATCHES opzenix/frontend*", to: "gemini-2.0-flash", fallback: "gpt-5" },
      { name: "Large diffs (>2k lines)", when: "diff_size > 2000", to: "gemini-2.5-pro", fallback: "claude-4.5-sonnet" },
      { name: "Default", when: "*", to: "gemini-2.0-flash", fallback: "gpt-5" },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Routing" subtitle="Define how reviews are routed to providers and models." actions={
          <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium flex items-center gap-2"><Plus className="size-4"/>New Rule</button>
        }/>
        <Card>
          <CardHeader title="Routing rules" action={<span className="text-[11.5px] text-muted-foreground">Evaluated top to bottom</span>} />
          <ul>
            {rules.map((r,i)=>(
              <li key={i} className="px-5 py-4 border-t border-border flex items-center gap-4 hover:bg-white/[0.03]">
                <GripVertical className="size-4 text-muted-foreground" />
                <div className="flex-1">
                  <div className="text-[13px] font-medium">{r.name}</div>
                  <div className="text-[11.5px] font-mono text-muted-foreground mt-0.5">when {r.when}</div>
                </div>
                <div className="flex items-center gap-2 text-[12px]">
                  <Badge tone="brand">{r.to}</Badge>
                  <ArrowRight className="size-3.5 text-muted-foreground" />
                  <Badge>{r.fallback}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    );
  },
});

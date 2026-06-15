import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/ui/data-card";
import { Plus, MessageSquareCode } from "lucide-react";

export const Route = createFileRoute("/_app/prompt-profiles")({
  head: () => ({ meta: [{ title: "Prompt Profiles · Opzenix" }] }),
  component: () => {
    const profiles = [
      { n: "Security-first review", desc: "OWASP-aligned review focused on injection, auth and secrets.", used: 1248, last: "2m ago", tags: ["security","strict"] },
      { n: "Performance pass", desc: "Find N+1 queries, hot loops and async footguns.", used: 642, last: "1h ago", tags: ["perf"] },
      { n: "Architecture critique", desc: "Layer violations, module boundaries, coupling.", used: 318, last: "3h ago", tags: ["arch"] },
      { n: "Style & docs", desc: "Naming, comments and public API documentation.", used: 198, last: "6h ago", tags: ["style"] },
      { n: "PR summary", desc: "Generate a concise, reviewer-friendly summary.", used: 142, last: "1d ago", tags: ["summary"] },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Prompt Profiles" subtitle="Reusable system prompts and review playbooks." actions={
          <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium flex items-center gap-2"><Plus className="size-4"/>New Profile</button>
        }/>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {profiles.map(p=>(
            <Card key={p.n} className="p-5 cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="size-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center"><MessageSquareCode className="size-5"/></div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-semibold">{p.n}</div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{p.desc}</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map(t=><Badge key={t}>{t}</Badge>)}</div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-[11.5px] text-muted-foreground">
                <span>{p.used.toLocaleString()} runs</span><span>Updated {p.last}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  },
});

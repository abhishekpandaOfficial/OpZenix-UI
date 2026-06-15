import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";

export const Route = createFileRoute("/_app/policies")({
  head: () => ({ meta: [{ title: "AI Policies · Opzenix" }] }),
  component: () => {
    const policies = [
      { n: "No customer data to external providers", body: "Block prompts containing PII patterns from leaving the workspace.", on: true, tone: "danger" as const },
      { n: "Max cost per review", body: "Hard cap of $1.50 per review across all providers.", on: true, tone: "warning" as const },
      { n: "Allowed providers", body: "Only Gemini, OpenAI and Anthropic may be used for production reviews.", on: true, tone: "brand" as const },
      { n: "Production model pin", body: "main branches must use a pinned model version (no -latest).", on: true, tone: "info" as const },
      { n: "Token budget · monthly", body: "Workspace soft limit at 150M tokens, hard limit at 200M.", on: false, tone: "neutral" as const },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="AI Policies" subtitle="Guardrails enforced across every review your workspace runs." />
        <Card>
          <CardHeader title="Active policies" />
          <ul className="divide-y divide-border">
            {policies.map(p=>(
              <li key={p.n} className="px-5 py-4 flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2"><div className="text-[13px] font-semibold">{p.n}</div><Badge tone={p.tone}>policy</Badge></div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{p.body}</div>
                </div>
                <label className="inline-flex items-center cursor-pointer">
                  <span className={`h-5 w-9 rounded-full ${p.on?"bg-primary":"bg-white/10"} relative transition`}>
                    <span className={`absolute top-0.5 ${p.on?"left-4.5":"left-0.5"} size-4 rounded-full bg-white transition-all`} />
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    );
  },
});

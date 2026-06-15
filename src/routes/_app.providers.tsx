import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/ui/data-card";
import { CheckCircle2, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/providers")({
  head: () => ({ meta: [{ title: "Providers · Opzenix" }] }),
  component: () => {
    const providers = [
      { n: "Google Gemini", desc: "gemini-2.5-pro · gemini-2.0-flash", color: "from-blue-500 to-violet-500", l: "G", on: true, usage: 62, cost: "$2,640" },
      { n: "OpenAI", desc: "gpt-5 · gpt-4o · o3-mini", color: "from-emerald-500 to-teal-600", l: "O", on: true, usage: 18, cost: "$980" },
      { n: "Anthropic", desc: "claude-4.5-sonnet · claude-haiku", color: "from-orange-500 to-amber-600", l: "A", on: true, usage: 12, cost: "$520" },
      { n: "Meta", desc: "llama-3.3-70b · llama-3.3-8b", color: "from-sky-500 to-indigo-600", l: "M", on: true, usage: 5, cost: "$98" },
      { n: "Mistral", desc: "mistral-large · codestral", color: "from-rose-500 to-pink-600", l: "M", on: false, usage: 3, cost: "$56" },
      { n: "Azure OpenAI", desc: "Self-hosted deployment", color: "from-cyan-500 to-blue-600", l: "Az", on: false, usage: 0, cost: "$0" },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Providers" subtitle="Manage AI providers, credentials and quotas." actions={
          <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium flex items-center gap-2"><Plus className="size-4" />Add Provider</button>
        } />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {providers.map(p => (
            <Card key={p.n} className="p-5">
              <div className="flex items-start gap-3">
                <div className={`size-11 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center text-[14px] font-bold`}>{p.l}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[14px] font-semibold">{p.n} {p.on && <CheckCircle2 className="size-4 text-success" />}</div>
                  <div className="text-[11.5px] text-muted-foreground truncate">{p.desc}</div>
                </div>
                <Badge tone={p.on?"success":"neutral"}>{p.on?"Connected":"Disabled"}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/[0.03] p-3"><div className="text-[10.5px] text-muted-foreground uppercase tracking-wider">Usage</div><div className="text-[18px] font-semibold">{p.usage}%</div></div>
                <div className="rounded-lg bg-white/[0.03] p-3"><div className="text-[10.5px] text-muted-foreground uppercase tracking-wider">Cost · 30d</div><div className="text-[18px] font-semibold">{p.cost}</div></div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 h-8 rounded-md border border-border bg-white/[0.03] text-[12px] hover:bg-white/[0.06]">Configure</button>
                <button className="flex-1 h-8 rounded-md bg-primary/15 text-primary text-[12px] hover:bg-primary/25">Test</button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";

export const Route = createFileRoute("/_app/audit")({
  head: () => ({ meta: [{ title: "Audit Logs · Opzenix" }] }),
  component: () => {
    const rows = [
      ["2025-06-12 09:32:14","abhishek","provider.update","Updated Gemini provider key","203.0.113.42"],
      ["2025-06-12 09:18:02","sarah.j","review.run","Triggered review on PR #3367","203.0.113.18"],
      ["2025-06-12 08:42:54","abhishek","member.invite","Invited alex.smith@opzenix.com","203.0.113.42"],
      ["2025-06-12 07:11:09","system","policy.enforce","Enforced PII-block on RVW-2478","—"],
      ["2025-06-11 22:04:18","leo.k","rule.update","Enabled rule perf/n-plus-one","198.51.100.7"],
      ["2025-06-11 18:50:31","mira.p","repo.connect","Connected opzenix/integrations","198.51.100.21"],
    ].map(([t,actor,event,desc,ip]:any)=>[
      <span className="font-mono text-[11.5px] text-muted-foreground">{t}</span>,
      <span className="font-medium">{actor}</span>,
      <Badge>{event}</Badge>,
      <span>{desc}</span>,
      <span className="font-mono text-[11.5px] text-muted-foreground">{ip}</span>,
    ]);
    return <ListPage title="Audit Logs" subtitle="Tamper-evident log of every workspace action." primaryAction="Export CSV"
      columns={["Timestamp","Actor","Event","Description","IP"]} rows={rows} />;
  },
});

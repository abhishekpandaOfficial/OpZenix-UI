import { createFileRoute } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";

export const Route = createFileRoute("/_app/rules")({
  head: () => ({ meta: [{ title: "Rules · Opzenix" }] }),
  component: () => {
    const rows = [
      ["sec-rules/sqli","Detect unsafe SQL string concatenation","Security","Critical",true,142],
      ["sec-rules/secrets","Detect hard-coded API keys and tokens","Security","Critical",true,28],
      ["perf/n-plus-one","Detect N+1 query patterns","Performance","High",true,89],
      ["maint/complexity","Functions exceeding cyclomatic complexity 20","Maintainability","Medium",true,212],
      ["arch/layer-violation","Modules importing across architectural layers","Architecture","Medium",false,40],
      ["maint/dead-code","Unused exports and unreachable branches","Maintainability","Low",true,318],
    ].map(([id,desc,cat,sev,on,hits]:any)=>[
      <span className="font-mono text-[12px] text-primary">{id}</span>,
      <span>{desc}</span>,
      <Badge tone={cat==="Security"?"danger":cat==="Performance"?"warning":cat==="Architecture"?"info":"brand"}>{cat}</Badge>,
      <Badge tone={sev==="Critical"?"danger":sev==="High"?"warning":sev==="Medium"?"info":"brand"}>{sev}</Badge>,
      <label className="inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked={on} className="peer sr-only" /><span className={`h-5 w-9 rounded-full ${on?"bg-primary":"bg-white/10"} relative transition`}><span className={`absolute top-0.5 ${on?"left-4.5":"left-0.5"} size-4 rounded-full bg-white transition-all`} /></span></label>,
      <span className="font-mono">{hits}</span>,
    ]);
    return <ListPage title="Rules" subtitle="Configure detection rules for AI reviews across categories." primaryAction="New Rule"
      columns={["Rule","Description","Category","Severity","Enabled","Hits (30d)"]} rows={rows} />;
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { ListPage, ProviderChip, Badge } from "@/components/page-template";

export const Route = createFileRoute("/_app/models")({
  head: () => ({ meta: [{ title: "Models · Opzenix" }] }),
  component: () => {
    const rows = [
      ["gemini-2.5-pro","Gemini","Reasoning","2M",true,"$2.50","94%"],
      ["gemini-2.0-flash","Gemini","Fast","1M",true,"$0.30","91%"],
      ["gpt-5","OpenAI","Reasoning","400k",true,"$5.00","93%"],
      ["o3-mini","OpenAI","Fast","200k",true,"$0.80","89%"],
      ["claude-4.5-sonnet","Anthropic","Balanced","1M",true,"$3.20","95%"],
      ["llama-3.3-70b","Meta","Open","128k",false,"$0.10","82%"],
      ["codestral-latest","Mistral","Code","256k",false,"$0.40","86%"],
    ].map(([m,p,kind,ctx,enabled,price,sr]:any)=>[
      <span className="font-mono text-[12px] font-medium">{m}</span>,
      <ProviderChip name={p as string} />,
      <Badge tone={kind==="Reasoning"?"brand":kind==="Fast"?"info":kind==="Code"?"warning":"neutral"}>{kind}</Badge>,
      <span className="font-mono">{ctx}</span>,
      <Badge tone={enabled?"success":"neutral"}>{enabled?"Enabled":"Disabled"}</Badge>,
      <span className="font-mono">{price}<span className="text-muted-foreground text-[11px]">/1M tok</span></span>,
      <span className="font-mono">{sr}</span>,
    ]);
    return <ListPage title="Models" subtitle="Catalog of every model available to your routing policies." primaryAction="Add Model"
      columns={["Model","Provider","Type","Context","Status","Price","Success rate"]} rows={rows} />;
  },
});

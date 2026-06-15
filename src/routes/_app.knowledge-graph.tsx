import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { Network } from "lucide-react";

export const Route = createFileRoute("/_app/knowledge-graph")({
  head: () => ({ meta: [{ title: "Knowledge Graph · Opzenix" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader title="Knowledge Graph" subtitle="Explore how services, modules and APIs connect across your code." />
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <Card className="xl:col-span-3 relative overflow-hidden min-h-[520px]">
          <svg viewBox="0 0 800 520" className="absolute inset-0 w-full h-full">
            <defs>
              <radialGradient id="bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(124,92,255,0.18)" />
                <stop offset="100%" stopColor="rgba(124,92,255,0)" />
              </radialGradient>
            </defs>
            <rect width="800" height="520" fill="url(#bg)" />
            {[
              ["api-gateway","auth-service"],["api-gateway","review-service"],["review-service","ai-engine"],
              ["ai-engine","gemini"],["ai-engine","openai"],["ai-engine","anthropic"],
              ["review-service","findings-db"],["frontend","api-gateway"],["worker","review-service"],
              ["findings-db","analytics"],["analytics","frontend"],
            ].map(([a,b],i)=>{
              const pos:Record<string,[number,number]> = {
                "frontend":[120,120],"api-gateway":[320,160],"auth-service":[520,80],
                "review-service":[440,280],"ai-engine":[600,340],"worker":[180,360],
                "findings-db":[300,430],"analytics":[560,470],"gemini":[740,300],
                "openai":[760,400],"anthropic":[720,200],
              };
              const [x1,y1]=pos[a],[x2,y2]=pos[b];
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(124,92,255,0.35)" strokeWidth="1.2" />;
            })}
            {[
              ["frontend",120,120,"#3B82F6"],["api-gateway",320,160,"#7C5CFF"],["auth-service",520,80,"#22C55E"],
              ["review-service",440,280,"#7C5CFF"],["ai-engine",600,340,"#F59E0B"],["worker",180,360,"#3B82F6"],
              ["findings-db",300,430,"#EF4444"],["analytics",560,470,"#22C55E"],
              ["gemini",740,300,"#7C5CFF"],["openai",760,400,"#22C55E"],["anthropic",720,200,"#F59E0B"],
            ].map(([n,x,y,c]:any,i)=>(
              <g key={i}>
                <circle cx={x} cy={y} r="22" fill="#0B1020" stroke={c} strokeWidth="1.5" />
                <circle cx={x} cy={y} r="6" fill={c} />
                <text x={x} y={y+38} fill="rgba(255,255,255,0.8)" fontSize="11" textAnchor="middle" fontFamily="Inter">{n}</text>
              </g>
            ))}
          </svg>
          <div className="absolute top-4 left-4 flex items-center gap-2 text-[12px] text-muted-foreground">
            <Network className="size-4" /> 11 nodes · 11 edges · 5 services
          </div>
        </Card>
        <Card className="p-5 space-y-3">
          <div className="text-[14px] font-semibold">Selected node</div>
          <div className="rounded-lg bg-white/[0.04] p-3">
            <div className="text-[13px] font-medium">review-service</div>
            <div className="text-[11.5px] text-muted-foreground">Go · 38 modules · owned by Platform</div>
          </div>
          <div className="space-y-2 text-[12px]">
            <Row k="Health" v={<Badge tone="success">A+</Badge>} />
            <Row k="Dependencies" v="6" />
            <Row k="Dependents" v="3" />
            <Row k="Open findings" v="12" />
            <Row k="Last review" v="2 minutes ago" />
          </div>
        </Card>
      </div>
    </div>
  ),
});

function Row({k,v}:{k:string;v:any}) {
  return <div className="flex items-center justify-between"><span className="text-muted-foreground">{k}</span><span className="font-medium">{v}</span></div>;
}

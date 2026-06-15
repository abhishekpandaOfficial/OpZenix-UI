import { createFileRoute } from "@tanstack/react-router";
import { ChartsPage } from "@/components/page-template";

export const Route = createFileRoute("/_app/analytics/cost")({
  head: () => ({ meta: [{ title: "Cost Analytics · Opzenix" }] }),
  component: () => {
    const d = (n:number,a=200,b=120,c=0)=>Array.from({length:n},(_,i)=>({d:`Day ${i+1}`,v:Math.round(a+Math.sin(i/2+c)*b+Math.random()*60),v2:Math.round(a*0.6+Math.cos(i/2+c)*b*0.7+Math.random()*40)}));
    const pie = [{d:"Gemini",v:2640},{d:"OpenAI",v:980},{d:"Anthropic",v:520},{d:"Other",v:154}];
    return <ChartsPage title="Cost Analytics" subtitle="Spend patterns, provider breakdown and forecasted costs." charts={[
      { title: "Daily Spend", type: "area", data: d(30,260,80,0), span: 2 },
      { title: "Monthly Spend", type: "bar", data: d(14,180,90,1) },
      { title: "Cost Forecast", type: "line", data: d(30,140,70,2) },
      { title: "Provider Cost Breakdown", type: "pie", data: pie },
      { title: "Cost per Review", type: "area", data: d(30,420,160,3) },
    ]} />;
  },
});

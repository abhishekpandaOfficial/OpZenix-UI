import { createFileRoute } from "@tanstack/react-router";
import { ChartsPage } from "@/components/page-template";

export const Route = createFileRoute("/_app/analytics/ai")({
  head: () => ({ meta: [{ title: "AI Analytics · Opzenix" }] }),
  component: () => {
    const d = (n:number,a=200,b=120,c=0)=>Array.from({length:n},(_,i)=>({d:`Day ${i+1}`,v:Math.round(a+Math.sin(i/2+c)*b+Math.random()*60),v2:Math.round(a*0.6+Math.cos(i/2+c)*b*0.7+Math.random()*40)}));
    const pie = [{d:"Gemini",v:62},{d:"OpenAI",v:18},{d:"Anthropic",v:12},{d:"Meta",v:5},{d:"Mistral",v:3}];
    return <ChartsPage title="AI Analytics" subtitle="Provider usage, model mix, tokens, latency and success rate." charts={[
      { title: "Token Consumption", type: "area", data: d(30,260,80,0), span: 2 },
      { title: "Latency by Provider", type: "bar", data: d(14,180,90,1) },
      { title: "Success Rate", type: "line", data: d(30,140,70,2) },
      { title: "Provider Usage", type: "pie", data: pie },
      { title: "Model Mix Over Time", type: "area", data: d(30,420,160,3) },
    ]} />;
  },
});

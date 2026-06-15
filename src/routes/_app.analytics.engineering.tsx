import { createFileRoute } from "@tanstack/react-router";
import { ChartsPage } from "@/components/page-template";

export const Route = createFileRoute("/_app/analytics/engineering")({
  head: () => ({ meta: [{ title: "Engineering Analytics · Opzenix" }] }),
  component: () => {
    const d = (n:number,a=200,b=120,c=0)=>Array.from({length:n},(_,i)=>({d:`Day ${i+1}`,v:Math.round(a+Math.sin(i/2+c)*b+Math.random()*60),v2:Math.round(a*0.6+Math.cos(i/2+c)*b*0.7+Math.random()*40)}));
    const pie = [{d:"Frontend",v:412},{d:"Backend",v:842},{d:"AI Engine",v:519},{d:"Integrations",v:198},{d:"Docs",v:96}];
    return <ChartsPage title="Engineering Analytics" subtitle="Reviews trend, PR throughput, repository growth and developer activity." charts={[
      { title: "Reviews Trend", type: "area", data: d(30,260,80,0), span: 2 },
      { title: "PR Throughput", type: "bar", data: d(14,180,90,1) },
      { title: "Repository Growth", type: "line", data: d(30,140,70,2) },
      { title: "Reviews by Project", type: "pie", data: pie },
      { title: "Developer Activity", type: "area", data: d(30,420,160,3) },
    ]} />;
  },
});

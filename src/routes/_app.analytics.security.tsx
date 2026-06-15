import { createFileRoute } from "@tanstack/react-router";
import { ChartsPage } from "@/components/page-template";

export const Route = createFileRoute("/_app/analytics/security")({
  head: () => ({ meta: [{ title: "Security Analytics · Opzenix" }] }),
  component: () => {
    const d = (n:number,a=200,b=120,c=0)=>Array.from({length:n},(_,i)=>({d:`Day ${i+1}`,v:Math.round(a+Math.sin(i/2+c)*b+Math.random()*60),v2:Math.round(a*0.6+Math.cos(i/2+c)*b*0.7+Math.random()*40)}));
    const pie = [{d:"Critical",v:18},{d:"High",v:46},{d:"Medium",v:128},{d:"Low",v:240}];
    return <ChartsPage title="Security Analytics" subtitle="Critical findings, exposure surface and remediation velocity." charts={[
      { title: "Critical Findings Over Time", type: "area", data: d(30,260,80,0), span: 2 },
      { title: "Findings by Severity", type: "bar", data: d(14,180,90,1) },
      { title: "Mean Time to Resolve", type: "line", data: d(30,140,70,2) },
      { title: "Severity Distribution", type: "pie", data: pie },
      { title: "Open vs Resolved", type: "area", data: d(30,420,160,3) },
    ]} />;
  },
});

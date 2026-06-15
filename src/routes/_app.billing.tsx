import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { Download, CreditCard, Sparkles } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_app/billing")({
  head: () => ({ meta: [{ title: "Billing & Usage · Opzenix" }] }),
  component: () => {
    const spend = Array.from({length:30},(_,i)=>({d:`Jun ${i+1}`, v: 80 + Math.round(Math.sin(i/3)*40 + Math.random()*60)}));
    const invoices = [
      ["INV-001942","Jun 1, 2025","$4,293.50","Paid"],
      ["INV-001876","May 1, 2025","$3,820.00","Paid"],
      ["INV-001801","Apr 1, 2025","$3,418.00","Paid"],
      ["INV-001735","Mar 1, 2025","$2,990.00","Paid"],
    ];
    return (
      <div className="space-y-6">
        <PageHeader title="Billing & Usage" subtitle="Subscription, invoices and AI spend across your workspace." actions={
          <>
            <button className="h-10 px-3 rounded-lg border border-border bg-card text-[13px] flex items-center gap-2"><CreditCard className="size-4 text-muted-foreground"/>Payment method</button>
            <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium flex items-center gap-2"><Sparkles className="size-4"/>Upgrade plan</button>
          </>
        }/>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { l: "Current plan", v: "Enterprise", sub: "$2,500 / month" },
            { l: "Month-to-date spend", v: "$4,293.50", sub: "12% under budget" },
            { l: "Tokens used", v: "128.7M", sub: "of 200M" },
            { l: "Next invoice", v: "Jul 1, 2025", sub: "Auto-charge" },
          ].map(s=>(
            <Card key={s.l} className="p-5"><div className="text-[12px] text-muted-foreground">{s.l}</div><div className="text-[26px] font-semibold mt-1">{s.v}</div><div className="text-[11.5px] text-muted-foreground mt-1">{s.sub}</div></Card>
          ))}
        </div>
        <Card>
          <CardHeader title="Daily AI spend" action={<select className="bg-white/[0.04] border border-border rounded-md text-[12px] px-2 py-1"><option>Last 30 days</option></select>} />
          <div className="h-[280px] px-2 pb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spend} margin={{top:10,right:20,left:-10,bottom:0}}>
                <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--brand)" stopOpacity={0.4}/><stop offset="100%" stopColor="var(--brand)" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false}/>
                <XAxis dataKey="d" stroke="rgba(148,163,184,0.7)" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis stroke="rgba(148,163,184,0.7)" tick={{fontSize:11}} axisLine={false} tickLine={false} width={36}/>
                <Tooltip contentStyle={{background:"#0B1020",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:12}}/>
                <Area type="monotone" dataKey="v" stroke="var(--brand)" strokeWidth={2} fill="url(#bg)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title="Invoices" />
          <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead><tr className="text-muted-foreground text-[11px] uppercase tracking-wider bg-white/[0.02]"><th className="text-left font-medium px-5 py-2.5">Invoice</th><th className="text-left font-medium px-5 py-2.5">Date</th><th className="text-left font-medium px-5 py-2.5">Amount</th><th className="text-left font-medium px-5 py-2.5">Status</th><th className="px-5 py-2.5"></th></tr></thead>
              <tbody>
                {invoices.map(([id,d,a,s])=>(
                  <tr key={id} className="border-t border-border hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-mono">{id}</td>
                    <td className="px-5 py-3">{d}</td>
                    <td className="px-5 py-3 font-mono font-semibold">{a}</td>
                    <td className="px-5 py-3"><Badge tone="success">{s}</Badge></td>
                    <td className="px-5 py-3 text-right"><button className="text-primary text-[12px] hover:underline inline-flex items-center gap-1"><Download className="size-3.5"/>PDF</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    );
  },
});

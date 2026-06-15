import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { Check, X } from "lucide-react";

export const Route = createFileRoute("/_app/roles")({
  head: () => ({ meta: [{ title: "Roles & Permissions · Opzenix" }] }),
  component: () => {
    const perms = [
      ["View reviews",[true,true,true,true]],
      ["Run reviews",[true,true,true,false]],
      ["Manage rules",[true,true,false,false]],
      ["Manage providers",[true,false,false,false]],
      ["Manage billing",[true,false,false,false]],
      ["Invite members",[true,true,false,false]],
      ["Edit policies",[true,true,false,false]],
    ];
    const roles = ["Administrator","Maintainer","Reviewer","Viewer"];
    return (
      <div className="space-y-6">
        <PageHeader title="Roles & Permissions" subtitle="Granular access control for workspace resources." />
        <Card>
          <CardHeader title="Role matrix" />
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-muted-foreground text-[11px] uppercase tracking-wider bg-white/[0.02]">
                  <th className="text-left font-medium px-5 py-2.5">Permission</th>
                  {roles.map(r=><th key={r} className="text-center font-medium px-3 py-2.5">{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {perms.map(([p,grid]:any,i)=>(
                  <tr key={i} className="border-t border-border">
                    <td className="px-5 py-3 font-medium">{p}</td>
                    {(grid as boolean[]).map((g,j)=><td key={j} className="px-3 py-3 text-center">{g?<Check className="size-4 inline text-success"/>:<X className="size-4 inline text-muted-foreground/40"/>}</td>)}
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

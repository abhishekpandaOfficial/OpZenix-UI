import { createFileRoute } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";
import { MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/_app/team")({
  head: () => ({ meta: [{ title: "Team Management · Opzenix" }] }),
  component: () => {
    const team = [
      ["Abhishek","abhishek@opzenix.com","Administrator","Active","2m ago","from-violet-500 to-fuchsia-500"],
      ["Sarah Johnson","sarah.j@opzenix.com","Maintainer","Active","15m ago","from-emerald-500 to-teal-600"],
      ["Leo Kim","leo.k@opzenix.com","Reviewer","Active","1h ago","from-amber-500 to-orange-500"],
      ["Mira Patel","mira.p@opzenix.com","Reviewer","Active","3h ago","from-rose-500 to-pink-600"],
      ["Alex Smith","alex.smith@opzenix.com","Reviewer","Invited","—","from-sky-500 to-indigo-600"],
      ["Tomás Rivera","tomas.r@opzenix.com","Viewer","Active","2d ago","from-cyan-500 to-blue-600"],
    ];
    const rows = team.map(([n,e,r,s,la,c]:any)=>[
      <span className="inline-flex items-center gap-2.5"><span className={`size-8 rounded-full bg-gradient-to-br ${c} flex items-center justify-center text-[11px] font-bold`}>{n.split(" ").map((x:string)=>x[0]).join("")}</span><span className="font-medium">{n}</span></span>,
      <span className="text-muted-foreground">{e}</span>,
      <Badge tone={r==="Administrator"?"brand":r==="Maintainer"?"info":r==="Reviewer"?"success":"neutral"}>{r}</Badge>,
      <Badge tone={s==="Active"?"success":"warning"}>{s}</Badge>,
      <span className="text-muted-foreground">{la}</span>,
      <button className="size-7 rounded-md hover:bg-white/[0.06] flex items-center justify-center"><MoreHorizontal className="size-4 text-muted-foreground"/></button>,
    ]);
    return <ListPage title="Team Management" subtitle="Members of your Opzenix workspace and their access." primaryAction="Invite Member"
      columns={["Member","Email","Role","Status","Last active","Actions"]} rows={rows} />;
  },
});

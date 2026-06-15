import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader } from "@/components/ui/data-card";

export const Route = createFileRoute("/_app/org")({
  head: () => ({ meta: [{ title: "Organization Settings · Opzenix" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader title="Organization Settings" subtitle="Workspace identity, defaults and integrations." actions={
        <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium">Save changes</button>
      }/>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader title="Identity" />
          <div className="px-5 pb-5 space-y-4">
            <Field label="Workspace name" value="Opzenix"/>
            <Field label="Workspace slug" value="opzenix" mono/>
            <Field label="Primary contact" value="abhishek@opzenix.com"/>
            <Field label="Timezone" value="America / Los Angeles"/>
          </div>
        </Card>
        <Card>
          <CardHeader title="Brand" />
          <div className="px-5 pb-5 space-y-3 text-[12.5px]">
            <div className="rounded-lg border border-border bg-white/[0.03] p-4 flex items-center gap-3">
              <div className="size-12 rounded-lg bg-gradient-to-br from-primary to-info flex items-center justify-center font-bold">OP</div>
              <div>
                <div className="font-medium">Opzenix</div>
                <div className="text-muted-foreground text-[11.5px]">AI-Powered Engineering Intelligence Platform</div>
              </div>
            </div>
            <button className="w-full h-9 rounded-md border border-border bg-white/[0.03] text-[12px] hover:bg-white/[0.06]">Upload logo</button>
          </div>
        </Card>
      </div>
      <Card>
        <CardHeader title="Defaults" />
        <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Default provider" value="Gemini"/>
          <Field label="Default model" value="gemini-2.0-flash" mono/>
          <Field label="Max cost per review" value="$1.50" mono/>
        </div>
      </Card>
    </div>
  ),
});

function Field({label,value,mono}:{label:string;value:string;mono?:boolean}) {
  return (
    <div>
      <div className="text-[11.5px] text-muted-foreground mb-1.5">{label}</div>
      <input defaultValue={value} className={`w-full h-10 rounded-md bg-white/[0.03] border border-border focus:border-primary/40 focus:outline-none px-3 text-[13px] ${mono?"font-mono":""}`}/>
    </div>
  );
}

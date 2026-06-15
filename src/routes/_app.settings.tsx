import { createFileRoute } from "@tanstack/react-router";
import { Card, CardHeader } from "@/components/ui/data-card";
import { Bell, Lock, Palette, Database, Shield, Key } from "lucide-react";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings · Opzenix" }] }),
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-[30px] font-semibold tracking-tight">Settings</h1>
        <p className="text-[13.5px] text-muted-foreground mt-1">
          Configure your workspace and account preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="space-y-2">
            {[
              { icon: Bell, label: "Notifications", id: "notifications" },
              { icon: Palette, label: "Appearance", id: "appearance" },
              { icon: Database, label: "Data & Privacy", id: "data" },
              { icon: Lock, label: "Security", id: "security" },
              { icon: Key, label: "API Keys", id: "api" },
              { icon: Shield, label: "Webhooks", id: "webhooks" },
            ].map(({ icon: Icon, label, id }) => (
              <button
                key={id}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg border border-border bg-white/[0.03] hover:bg-white/[0.06] transition text-left text-[13px] font-medium group"
              >
                <Icon className="size-4 text-muted-foreground group-hover:text-foreground" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Notifications Settings */}
          <Card>
            <CardHeader title="Notifications" />
            <div className="px-5 pb-5 space-y-4">
              {[
                { label: "Reviews Completed", desc: "Get notified when reviews finish" },
                { label: "New Findings", desc: "Alert on new security findings" },
                { label: "Team Invitations", desc: "Notifications when added to a team" },
                { label: "Cost Alerts", desc: "Weekly spending summaries" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                  <div>
                    <div className="text-[13px] font-medium">{item.label}</div>
                    <div className="text-[11px] text-muted-foreground">{item.desc}</div>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              ))}
            </div>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader title="Appearance" />
            <div className="px-5 pb-5 space-y-4">
              <div>
                <label className="text-[13px] font-medium">Theme</label>
                <div className="flex gap-2 mt-2">
                  {["Light", "Dark", "Auto"].map((theme) => (
                    <button
                      key={theme}
                      className={`px-4 py-2 rounded-lg border text-[12px] font-medium transition ${
                        theme === "Dark"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[13px] font-medium">Accent Color</label>
                <div className="flex gap-2 mt-2">
                  {[
                    { name: "Blue", color: "bg-blue-500" },
                    { name: "Purple", color: "bg-purple-500" },
                    { name: "Green", color: "bg-emerald-500" },
                  ].map((accent) => (
                    <button
                      key={accent.name}
                      className={`size-8 rounded-full ${accent.color} border-2 ${
                        accent.name === "Blue" ? "border-foreground" : "border-transparent"
                      }`}
                      title={accent.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader title="Security" />
            <div className="px-5 pb-5 space-y-3">
              <div className="p-3 rounded-lg bg-white/[0.02] flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-medium">Two-Factor Authentication</div>
                  <div className="text-[11px] text-muted-foreground\">Enabled</div>
                </div>
                <button className="text-[12px] text-primary hover:underline\">Change</button>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-medium\">Session Timeout</div>
                  <div className="text-[11px] text-muted-foreground\">30 minutes</div>
                </div>
                <button className="text-[12px] text-primary hover:underline\">Edit</button>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] flex items-center justify-between\">
                <div>
                  <div className="text-[13px] font-medium\">Active Sessions</div>
                  <div className="text-[11px] text-muted-foreground\">1 session</div>
                </div>
                <button className="text-[12px] text-primary hover:underline\">Manage</button>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-danger/30 bg-danger/5">
            <CardHeader title="Danger Zone" />
            <div className="px-5 pb-5 space-y-3">
              <button className="w-full h-10 px-4 rounded-lg border border-danger text-danger text-[13px] font-medium hover:bg-danger/10 transition">
                Sign Out of All Sessions
              </button>
              <button className="w-full h-10 px-4 rounded-lg border border-danger text-danger text-[13px] font-medium hover:bg-danger/10 transition">
                Delete Account
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  ),
});

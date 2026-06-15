import { createFileRoute } from "@tanstack/react-router";
import { Card, CardHeader } from "@/components/ui/data-card";
import { Mail, Calendar, Shield, Zap, Lock, Bell } from "lucide-react";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile · Opzenix" }] }),
  component: () => (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[30px] font-semibold tracking-tight">My Profile</h1>
          <p className="text-[13.5px] text-muted-foreground mt-1">
            Manage your account information and preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Profile Card */}
        <Card className="lg:col-span-2">
          <CardHeader title="Account Information" />
          <div className="px-5 pb-5 space-y-6">
            {/* Avatar and Basic Info */}
            <div className="flex items-start gap-6">
              <div className="size-24 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-[32px] font-bold text-white">
                AB
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Full Name</div>
                  <div className="text-[13px] font-medium">Abhishek Panda</div>
                </div>
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Email</div>
                  <div className="text-[13px] font-medium">abhishek@opzenix.com</div>
                </div>
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Role</div>
                  <div className="text-[13px] font-medium">Administrator</div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6 space-y-4">
              <h3 className="text-[14px] font-semibold">Account Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Member Since</div>
                  <div className="text-[13px] font-medium">June 12, 2025</div>
                </div>
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Last Active</div>
                  <div className="text-[13px] font-medium">2m ago</div>
                </div>
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Status</div>
                  <div className="text-[13px] font-medium flex items-center gap-2">
                    <span className="size-2 rounded-full bg-success" />
                    Active
                  </div>
                </div>
                <div>
                  <div className="text-[11.5px] text-muted-foreground mb-1.5">Workspace</div>
                  <div className="text-[13px] font-medium">Opzenix</div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <button className="h-10 px-4 rounded-lg bg-primary text-white text-[13px] font-medium hover:bg-primary/90 transition">
                Edit Profile
              </button>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader title="Permissions" />
            <div className="px-5 pb-5 space-y-3">
              <div className="flex items-center gap-3">
                <Shield className="size-5 text-primary" />
                <div>
                  <div className="text-[12.5px] font-medium">Admin Access</div>
                  <div className="text-[10.5px] text-muted-foreground">Full permissions</div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Activity" />
            <div className="px-5 pb-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] text-muted-foreground">Reviews Created</span>
                <span className="text-[13px] font-semibold">2,481</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] text-muted-foreground">Findings Found</span>
                <span className="text-[13px] font-semibold">8,204</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Preferences Section */}
      <Card>
        <CardHeader title="Preferences" />
        <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="size-4 text-muted-foreground" />
              <div>
                <div className="text-[12.5px] font-medium">Email Notifications</div>
                <div className="text-[10.5px] text-muted-foreground">Enabled</div>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="size-4 text-muted-foreground" />
              <div>
                <div className="text-[12.5px] font-medium\">Two-Factor Auth</div>
                <div className="text-[10.5px] text-muted-foreground\">Enabled</div>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock className="size-4 text-muted-foreground" />
              <div>
                <div className="text-[12.5px] font-medium">Session Security</div>
                <div className="text-[10.5px] text-muted-foreground">Active</div>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </Card>
    </div>
  ),
});

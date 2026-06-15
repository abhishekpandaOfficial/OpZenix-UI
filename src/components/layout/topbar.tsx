import { useState } from "react";
import {
  Bell,
  HelpCircle,
  Search,
  ChevronDown,
  Building2,
  LogOut,
  LayoutGrid,
  Settings2,
  BellRing,
  ShieldCheck,
  Receipt,
  ScrollText,
  Users,
  UserCircle2,
  BriefcaseBusiness,
  LifeBuoy,
  FolderGit2,
} from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDashboardTopRepositories } from "@/hooks/useDashboard";
import { repositorySlug } from "@/lib/repository-links";

export function Topbar() {
  const navigate = useNavigate();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const repositories = useDashboardTopRepositories();

  return (
    <header className="h-18 sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="h-full px-8 flex items-center gap-4 justify-between">
        <div className="flex-1 max-w-xl">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              placeholder="Search projects, reviews, findings…"
              className="w-full h-10 rounded-lg bg-white/3 hover:bg-white/5 focus:bg-white/6 border border-border focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 pl-9 pr-16 text-[13px] placeholder:text-muted-foreground transition"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10.5px] font-mono text-muted-foreground border border-border rounded px-1.5 py-0.5 bg-white/3">
              ⌘K
            </kbd>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-10 px-3 rounded-lg flex items-center gap-2 border border-border bg-white/2 hover:bg-white/5 transition text-[13px]">
                <Building2 className="size-4 text-muted-foreground" />
                <span className="font-medium">Opzenix</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-2 border-border/70 bg-popover">
              <DropdownMenuLabel className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
                Organization
              </DropdownMenuLabel>
              <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                <Link to="/projects" className="flex w-full items-start gap-3">
                  <Building2 className="mt-0.5 size-4 text-muted-foreground" />
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium">Opzenix</div>
                    <div className="text-[11px] text-muted-foreground">
                      View projects and repository workspaces
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuLabel className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
                Projects
              </DropdownMenuLabel>
              {(repositories.data ?? []).slice(0, 6).map((repository) => (
                <DropdownMenuItem
                  key={repository.repositoryId}
                  asChild
                  className="px-3 py-2.5 rounded-lg cursor-pointer"
                >
                  <Link
                    to="/repositories/$repositorySlug"
                    params={{ repositorySlug: repositorySlug(repository.name) }}
                    className="flex w-full items-start gap-3"
                  >
                    <FolderGit2 className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium truncate">{repository.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {repository.pullRequests} PRs · {repository.branches} branches
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
              ))}
              {(repositories.data ?? []).length === 0 && (
                <div className="px-3 py-3 text-[12px] text-muted-foreground">
                  {repositories.isLoading ? "Loading projects..." : "No projects returned."}
                </div>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <button className="size-10 rounded-lg border border-border bg-white/2 hover:bg-white/5 transition flex items-center justify-center relative">
            <Bell className="size-4 text-muted-foreground" />
            <span className="absolute top-2 right-2 size-2 rounded-full bg-danger ring-2 ring-background" />
          </button>
          <button className="size-10 rounded-lg border border-border bg-white/2 hover:bg-white/5 transition flex items-center justify-center">
            <HelpCircle className="size-4 text-muted-foreground" />
          </button>
        </div>
        <div className="ml-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-border bg-white/3 hover:bg-white/6 transition h-10 shadow-sm shadow-black/5">
                <div className="text-right leading-tight hidden sm:block">
                  <div className="text-[12.5px] font-medium">Abhishek</div>
                  <div className="text-[10.5px] text-muted-foreground">Administrator</div>
                </div>
                <div className="size-8 rounded-full bg-linear-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-[11px] font-bold relative">
                  AB
                  <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-success ring-2 ring-background" />
                </div>
                <ChevronDown className="size-3.5 text-muted-foreground hidden sm:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-80 p-0 overflow-hidden border-border/70 bg-popover"
            >
              <div className="p-4 border-b border-border/70 bg-linear-to-br from-white/6 to-transparent">
                <div className="flex items-start gap-3">
                  <div className="size-12 rounded-xl bg-linear-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-emerald-900/20 relative">
                    AB
                    <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-success ring-2 ring-popover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold leading-tight">Abhishek Panda</div>
                    <div className="text-[12px] text-muted-foreground mt-0.5 truncate">
                      abhishek@opzenix.com
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-success font-medium">
                        <span className="size-1.5 rounded-full bg-success" />
                        Online
                      </span>
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-primary font-medium">
                        Administrator
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-2">
                <DropdownMenuLabel className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
                  Account
                </DropdownMenuLabel>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/profile" className="flex w-full items-start gap-3">
                    <UserCircle2 className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Profile</div>
                      <div className="text-[11px] text-muted-foreground">
                        View account details and preferences
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/settings" className="flex w-full items-start gap-3">
                    <Settings2 className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Settings</div>
                      <div className="text-[11px] text-muted-foreground">
                        Workspace, security, and personal preferences
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/notifications" className="flex w-full items-start gap-3">
                    <BellRing className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Notifications</div>
                      <div className="text-[11px] text-muted-foreground">
                        Review alerts, mentions, and updates
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="my-2" />

                <DropdownMenuLabel className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
                  Workspace
                </DropdownMenuLabel>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/org" className="flex w-full items-start gap-3">
                    <BriefcaseBusiness className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Organization</div>
                      <div className="text-[11px] text-muted-foreground">
                        Identity, brand, and workspace defaults
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/team" className="flex w-full items-start gap-3">
                    <Users className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Team Management</div>
                      <div className="text-[11px] text-muted-foreground">
                        Members, invitations, and roles
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/billing" className="flex w-full items-start gap-3">
                    <Receipt className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Billing & Usage</div>
                      <div className="text-[11px] text-muted-foreground">
                        Plans, usage, and invoices
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/audit" className="flex w-full items-start gap-3">
                    <ScrollText className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Audit Logs</div>
                      <div className="text-[11px] text-muted-foreground">
                        Recent activity and access history
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="my-2" />

                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/roles" className="flex w-full items-start gap-3">
                    <ShieldCheck className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Roles & Permissions</div>
                      <div className="text-[11px] text-muted-foreground">
                        Access control and governance
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/reviews" className="flex w-full items-start gap-3">
                    <LayoutGrid className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Review Workspace</div>
                      <div className="text-[11px] text-muted-foreground">
                        Jump into active review activity
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="px-3 py-2.5 rounded-lg cursor-pointer">
                  <Link to="/" className="flex w-full items-start gap-3">
                    <LifeBuoy className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium">Help Center</div>
                      <div className="text-[11px] text-muted-foreground">
                        Documentation, support, and guides
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="my-2" />

                <DropdownMenuItem
                  onSelect={(event) => {
                    event.preventDefault();
                    setLogoutOpen(true);
                  }}
                  className="px-3 py-2.5 rounded-lg cursor-pointer text-danger focus:text-danger"
                >
                  <LogOut className="size-4" />
                  <span className="text-[13px] font-medium">Log out</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign out of Opzenix?</DialogTitle>
            <DialogDescription>
              You will end your session on this device and return to the overview.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <button
              type="button"
              className="h-10 px-4 rounded-lg border border-border bg-white/3 text-[13px] font-medium hover:bg-white/6 transition"
              onClick={() => setLogoutOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="h-10 px-4 rounded-lg bg-danger text-white text-[13px] font-medium hover:bg-danger/90 transition"
              onClick={() => {
                setLogoutOpen(false);
                navigate({ to: "/" });
              }}
            >
              Sign out
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}

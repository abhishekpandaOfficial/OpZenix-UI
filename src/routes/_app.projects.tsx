import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/ui/data-card";
import { GitBranch, GitPullRequest, FolderGit2, FileCode2 } from "lucide-react";
import { useDashboardOverview, useDashboardTopRepositories } from "@/hooks/useDashboard";
import { repositorySlug } from "@/lib/repository-links";

export const Route = createFileRoute("/_app/projects")({
  head: () => ({ meta: [{ title: "Projects · Opzenix" }] }),
  component: ProjectsRoute,
});

function ProjectsRoute() {
  const overview = useDashboardOverview();
  const repositories = useDashboardTopRepositories();
  const projects = repositories.data ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        subtitle="Select an organization project, then drill into repositories, branches, reviews, findings, pull requests, and commits."
        actions={
          <Link
            to="/repositories"
            className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium flex items-center gap-2 shadow-[0_0_24px_-8px_var(--brand)]"
          >
            <FolderGit2 className="size-4" />
            Repository Workspaces
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Metric label="Repositories" value={overview.data?.repositories} tone="brand" />
        <Metric label="Pull Requests" value={overview.data?.pullRequests} tone="info" />
        <Metric label="Reviews" value={overview.data?.reviews} tone="success" />
        <Metric label="Findings" value={overview.data?.findings} tone="warning" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <Link
            key={project.repositoryId}
            to="/repositories/$repositorySlug"
            params={{ repositorySlug: repositorySlug(project.name) }}
            className="block"
          >
            <Card className="p-5 cursor-pointer h-full hover:translate-y-[-1px]">
              <div className="flex items-start gap-3">
                <div
                  className={`size-10 rounded-lg bg-gradient-to-br ${projectColors[index % projectColors.length]} flex items-center justify-center`}
                >
                  <FolderGit2 className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-semibold truncate">{project.name}</div>
                  <div className="text-[12px] text-muted-foreground truncate">
                    Repository workspace
                  </div>
                </div>
                <Badge tone={project.pullRequests > 0 ? "success" : "neutral"}>
                  {project.pullRequests} PRs
                </Badge>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-[18px] font-semibold">{project.branches}</div>
                  <div className="text-[11px] text-muted-foreground">Branches</div>
                </div>
                <div>
                  <div className="text-[18px] font-semibold">{project.commits}</div>
                  <div className="text-[11px] text-muted-foreground">Commits</div>
                </div>
                <div>
                  <div className="text-[18px] font-semibold">{project.pullRequests}</div>
                  <div className="text-[11px] text-muted-foreground">Pull requests</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-3 text-[11.5px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="size-3.5" />
                  Branch explorer
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitPullRequest className="size-3.5" />
                  Review workspace
                </span>
                <span className="ml-auto inline-flex items-center gap-1 text-info">
                  <FileCode2 className="size-3.5" />
                  Open
                </span>
              </div>
            </Card>
          </Link>
        ))}
        {projects.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground sm:col-span-2 xl:col-span-3">
            {repositories.isLoading
              ? "Loading projects from dashboard endpoints..."
              : "No projects returned by /api/dashboard/top-repositories."}
          </Card>
        )}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value?: number;
  tone: "brand" | "info" | "success" | "warning";
}) {
  return (
    <Card className="p-4">
      <div className="text-[12px] text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-center justify-between">
        <div className="text-[26px] font-semibold">{value ?? "..."}</div>
        <Badge tone={tone}>Live</Badge>
      </div>
    </Card>
  );
}

const projectColors = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-emerald-500 to-teal-500",
  "from-indigo-500 to-blue-500",
];

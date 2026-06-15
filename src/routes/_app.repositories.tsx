import { createFileRoute, Link } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";
import { GitBranch, MoreHorizontal } from "lucide-react";
import { useDashboardTopRepositories } from "@/hooks/useDashboard";
import { useRepositories } from "@/hooks/useRepositories";
import { apiContext } from "@/lib/api-context";
import { repositorySlug } from "@/lib/repository-links";

export const Route = createFileRoute("/_app/repositories")({
  head: () => ({ meta: [{ title: "Repositories · Opzenix" }] }),
  component: RepositoriesRoute,
});

function RepositoriesRoute() {
  const scopedRepositories = useRepositories(apiContext.organizationId);
  const topRepositories = useDashboardTopRepositories();
  const scopedRows = scopedRepositories.data ?? [];
  const dashboardRows = topRepositories.data ?? [];
  const isLoading = apiContext.organizationId
    ? scopedRepositories.isLoading
    : topRepositories.isLoading;
  const isError = apiContext.organizationId ? scopedRepositories.isError : topRepositories.isError;
  const error = apiContext.organizationId ? scopedRepositories.error : topRepositories.error;

  if (isLoading) {
    return (
      <ListPage
        title="Repositories"
        subtitle="Loading live repositories from the backend..."
        primaryAction="Connect Repository"
        columns={columns}
        rows={[]}
        filters={false}
      />
    );
  }

  if (isError) {
    return (
      <ListPage
        title="Repositories"
        subtitle={error instanceof Error ? error.message : "Failed to load repositories."}
        primaryAction="Connect Repository"
        columns={columns}
        rows={[]}
        filters={false}
      />
    );
  }

  const rows =
    scopedRows.length > 0
      ? scopedRows.map((repo) => [
          <RepositoryLink key={repo.id} name={repo.name} />,
          <BranchCell value={repo.branch ?? "main"} />,
          <span className="font-mono">{repo.reviewsCount ?? 0}</span>,
          <span className="font-mono">{repo.findingsCount ?? 0}</span>,
          <Badge
            tone={
              (repo.health ?? 0) >= 90
                ? "success"
                : (repo.health ?? 0) >= 80
                  ? "brand"
                  : (repo.health ?? 0) >= 70
                    ? "warning"
                    : "danger"
            }
          >
            {repo.health ?? "—"}
          </Badge>,
          <span className="text-muted-foreground">{repo.lastSyncAt ?? "—"}</span>,
          <ActionButton name={repo.name} />,
        ])
      : dashboardRows.map((repo) => [
          <RepositoryLink key={repo.repositoryId} name={repo.name} />,
          <BranchCell value={`${repo.branches} branches`} />,
          <span className="font-mono">—</span>,
          <span className="font-mono">—</span>,
          <Badge tone={repo.pullRequests > 0 ? "success" : "neutral"}>
            {repo.pullRequests} PRs
          </Badge>,
          <span className="text-muted-foreground">{repo.commits} commits</span>,
          <ActionButton name={repo.name} />,
        ]);

  return (
    <ListPage
      title="Repositories"
      subtitle={
        scopedRows.length > 0
          ? "All synced repositories across your connected providers."
          : "Repositories from the live dashboard top-repositories endpoint."
      }
      primaryAction="Connect Repository"
      columns={columns}
      rows={rows}
    />
  );
}

const columns = ["Repository", "Branch", "Reviews", "Findings", "Health", "Last Sync", "Actions"];

function RepositoryLink({ name }: { name: string }) {
  return (
    <Link
      to="/repositories/$repositorySlug"
      params={{ repositorySlug: repositorySlug(name) }}
      className="flex items-center gap-2.5 hover:text-primary"
    >
      <div className="size-7 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-[10px] font-bold">
        {(name.split("/")[1] ?? name).slice(0, 2).toUpperCase()}
      </div>
      <span className="font-medium">{name}</span>
    </Link>
  );
}

function BranchCell({ value }: { value: string }) {
  return (
    <span className="font-mono text-[12px] flex items-center gap-1">
      <GitBranch className="size-3 text-muted-foreground" />
      {value}
    </span>
  );
}

function ActionButton({ name }: { name: string }) {
  return (
    <Link
      to="/repositories/$repositorySlug"
      params={{ repositorySlug: repositorySlug(name) }}
      className="size-7 rounded-md hover:bg-white/[0.06] flex items-center justify-center"
      title={`Open ${name}`}
    >
      <MoreHorizontal className="size-4 text-muted-foreground" />
    </Link>
  );
}

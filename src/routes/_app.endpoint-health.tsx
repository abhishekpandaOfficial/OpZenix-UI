import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useMemo } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/page-template";
import { Card, CardHeader, PageHeader } from "@/components/ui/data-card";
import { apiBaseUrl } from "@/api/client";
import { getDashboardTopRepositories } from "@/api/dashboard";
import { getReviews } from "@/api/reviews";

export const Route = createFileRoute("/_app/endpoint-health")({
  head: () => ({ meta: [{ title: "API Health · Opzenix" }] }),
  component: ApiHealthRoute,
});

function ApiHealthRoute() {
  const repositories = useQuery({
    queryKey: ["api-health", "repositories"],
    queryFn: getDashboardTopRepositories,
  });
  const reviews = useQuery({
    queryKey: ["api-health", "reviews"],
    queryFn: getReviews,
  });

  const samples = useMemo(() => {
    const repository = repositories.data?.[0];
    const review =
      reviews.data?.find((item) => item.findingsCount && item.findingsCount > 0) ??
      reviews.data?.[0];
    return {
      organizationId: "",
      repositoryId: repository?.repositoryId ?? "",
      branchId: "",
      pullRequestId: review?.pullRequestId ?? "",
      reviewId: review?.id ?? "",
      userId: "",
      owner: "",
      repository: repository?.name ?? "",
      branch: "main",
    };
  }, [repositories.data, reviews.data]);

  const endpoints = useMemo(() => buildEndpoints(samples), [samples]);
  const checks = useQueries({
    queries: endpoints.map((endpoint) => ({
      queryKey: ["api-health", endpoint.method, endpoint.path],
      queryFn: () => probeEndpoint(endpoint),
      staleTime: 30_000,
      retry: false,
      enabled: endpoint.probe !== "skip",
    })),
  });

  const rows = endpoints.map((endpoint, index) => {
    const check = checks[index];
    const status: HealthStatus =
      endpoint.probe === "skip"
        ? "pending"
        : check.isLoading
          ? "checking"
          : check.data?.ok
            ? "healthy"
            : "failing";
    return { endpoint, check, status };
  });

  const implemented = rows.filter((row) => row.endpoint.frontend).length;
  const healthy = rows.filter((row) => row.status === "healthy").length;
  const pending = rows.filter((row) => row.status === "pending").length;
  const failing = rows.filter((row) => row.status === "failing").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="API Health"
        subtitle="Frontend implementation coverage and live backend reachability for every Opzenix endpoint."
        actions={
          <a
            href={`${apiBaseUrl}/dashboard/overview`}
            target="_blank"
            rel="noreferrer"
            className="h-10 px-3.5 rounded-lg bg-primary hover:bg-primary/90 transition text-[13px] font-medium inline-flex items-center gap-2"
          >
            <Database className="size-4" />
            Open API
          </a>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <HealthMetric
          label="Implemented"
          value={`${implemented}/${rows.length}`}
          tone="success"
          icon={CheckCircle2}
        />
        <HealthMetric label="Healthy" value={healthy} tone="brand" icon={ShieldCheck} />
        <HealthMetric label="Pending/Unsafe" value={pending} tone="warning" icon={Clock} />
        <HealthMetric label="Failing" value={failing} tone="danger" icon={XCircle} />
      </div>

      <Card>
        <CardHeader title="Endpoint Coverage" />
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-[12.5px]">
            <thead>
              <tr className="text-muted-foreground text-[11px] uppercase tracking-wider bg-white/[0.02]">
                <th className="text-left font-medium px-5 py-2.5">Status</th>
                <th className="text-left font-medium px-5 py-2.5">Module</th>
                <th className="text-left font-medium px-5 py-2.5">Method</th>
                <th className="text-left font-medium px-5 py-2.5">Endpoint</th>
                <th className="text-left font-medium px-5 py-2.5">Frontend</th>
                <th className="text-left font-medium px-5 py-2.5">Backend Health</th>
                <th className="text-left font-medium px-5 py-2.5">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ endpoint, check, status }) => (
                <tr
                  key={`${endpoint.method}-${endpoint.path}`}
                  className="border-t border-border hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-3.5">
                    <StatusPill status={status} />
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">{endpoint.module}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-[11px] rounded-md bg-white/[0.06] px-1.5 py-0.5">
                      {endpoint.method}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[11.5px] text-info">
                    {endpoint.displayPath}
                  </td>
                  <td className="px-5 py-3.5">
                    {endpoint.frontend ? (
                      <Badge tone="success">Implemented</Badge>
                    ) : (
                      <Badge tone="warning">Pending</Badge>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">
                    {endpoint.probe === "skip"
                      ? "Not probed"
                      : check.isLoading
                        ? "Checking..."
                        : check.data
                          ? `${check.data.status} ${check.data.statusText}`
                          : "No response"}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground max-w-[360px]">
                    {endpoint.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

type EndpointSpec = {
  module: string;
  method: "GET" | "POST" | "OPTIONS";
  displayPath: string;
  path: string;
  frontend: boolean;
  probe: "fetch" | "options" | "skip";
  note: string;
};

type HealthStatus = "healthy" | "failing" | "pending" | "checking";

type Samples = {
  organizationId: string;
  repositoryId: string;
  branchId: string;
  pullRequestId: string;
  reviewId: string;
  userId: string;
  owner: string;
  repository: string;
  branch: string;
};

function buildEndpoints(s: Samples): EndpointSpec[] {
  return [
    endpoint(
      "Memberships & Organizations",
      "POST",
      "/api/memberships",
      "/memberships",
      "options",
      "Create membership wrapper is implemented; OPTIONS is used to avoid creating data.",
    ),
    endpoint(
      "Memberships & Organizations",
      "POST",
      "/api/organizations",
      "/organizations",
      "options",
      "Create organization wrapper is implemented; collection GET is not exposed by backend.",
    ),
    endpoint(
      "Repositories",
      "POST",
      "/api/repositories",
      "/repositories",
      "options",
      "Create repository wrapper is implemented; OPTIONS is used to avoid creating data.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/{id}",
      `/repositories/${s.repositoryId}`,
      "fetch",
      "Repository detail drives the repository workspace.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/organization/{organizationId}",
      `/repositories/organization/${s.organizationId}`,
      "fetch",
      "Scoped org listing is implemented; requires a valid organization id.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/github/{owner}/{repository}",
      `/repositories/github/${s.owner}/${s.repository}`,
      "fetch",
      "GitHub metadata lookup is implemented.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/github/{owner}/{repository}/branches",
      `/repositories/github/${s.owner}/${s.repository}/branches`,
      "fetch",
      "Branch tab uses this endpoint.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/github/{owner}/{repository}/commits/{branch}",
      `/repositories/github/${s.owner}/${s.repository}/commits/${s.branch}`,
      "fetch",
      "Commits tab uses this endpoint.",
    ),
    endpoint(
      "Repositories",
      "GET",
      "/api/repositories/github/{owner}/{repository}/pullrequests",
      `/repositories/github/${s.owner}/${s.repository}/pullrequests`,
      "fetch",
      "Pull requests tab uses this endpoint.",
    ),
    endpoint(
      "Repositories",
      "POST",
      "/api/repositories/{repositoryId}/sync-branches",
      `/repositories/${s.repositoryId}/sync-branches`,
      "options",
      "Sync action is implemented; OPTIONS is used to avoid mutating state from health checks.",
    ),
    endpoint(
      "Repositories",
      "POST",
      "/api/repositories/{repositoryId}/branches/{branchId}/sync-commits",
      `/repositories/${s.repositoryId}/branches/${s.branchId}/sync-commits`,
      "options",
      "Sync commit action is implemented; exact branch id must come from backend persistence.",
    ),
    endpoint(
      "Repositories",
      "POST",
      "/api/repositories/{repositoryId}/sync-pullrequests",
      `/repositories/${s.repositoryId}/sync-pullrequests`,
      "options",
      "Sync pull requests action is implemented.",
    ),
    endpoint(
      "Repositories",
      "POST",
      "/api/repositories/pullrequests/{pullRequestId}/sync-files",
      `/repositories/pullrequests/${s.pullRequestId}/sync-files`,
      "options",
      "Sync files action is implemented.",
    ),
    endpoint(
      "Reviews",
      "GET",
      "/api/reviews",
      "/reviews",
      "fetch",
      "Reviews list page uses this endpoint.",
    ),
    endpoint(
      "Reviews",
      "GET",
      "/api/reviews/{reviewId}",
      `/reviews/${s.reviewId}`,
      "fetch",
      "Review detail page uses this endpoint.",
    ),
    endpoint(
      "Reviews",
      "POST",
      "/api/reviews/{reviewId}/generate",
      `/reviews/${s.reviewId}/generate`,
      "options",
      "Generate review action is implemented; OPTIONS is used for health.",
    ),
    endpoint(
      "Reviews",
      "GET",
      "/api/reviews/{reviewId}/findings",
      `/reviews/${s.reviewId}/findings`,
      "fetch",
      "Review detail findings use this endpoint.",
    ),
    endpoint(
      "Reviews",
      "GET",
      "/api/reviews/{reviewId}/summary",
      `/reviews/${s.reviewId}/summary`,
      "fetch",
      "Summary endpoint is wrapped and tracked.",
    ),
    endpoint(
      "Users",
      "POST",
      "/api/users",
      "/users",
      "options",
      "Create user wrapper is implemented; collection GET is not exposed by backend.",
    ),
    endpoint(
      "Users",
      "GET",
      "/api/users/{id}",
      `/users/${s.userId}`,
      "skip",
      "Wrapper implemented; needs a real user id from auth/user context.",
    ),
    endpoint(
      "Findings",
      "GET",
      "/api/findings",
      "/findings",
      "fetch",
      "Findings explorer uses this endpoint.",
    ),
    endpoint(
      "Dashboard",
      "GET",
      "/api/dashboard/overview",
      "/dashboard/overview",
      "fetch",
      "Dashboard KPI cards use this endpoint.",
    ),
    endpoint(
      "Dashboard",
      "GET",
      "/api/dashboard/recent-reviews",
      "/dashboard/recent-reviews",
      "fetch",
      "Dashboard recent review contract is implemented.",
    ),
    endpoint(
      "Dashboard",
      "GET",
      "/api/dashboard/top-repositories",
      "/dashboard/top-repositories",
      "fetch",
      "Projects and repository switcher use this endpoint.",
    ),
    endpoint(
      "Dashboard",
      "GET",
      "/api/dashboard/activity",
      "/dashboard/activity",
      "fetch",
      "Dashboard activity feed uses this endpoint.",
    ),
    endpoint(
      "Analytics",
      "GET",
      "/api/analytics/findings",
      "/analytics/findings",
      "fetch",
      "Analytics wrapper implemented.",
    ),
    endpoint(
      "Analytics",
      "GET",
      "/api/analytics/providers",
      "/analytics/providers",
      "fetch",
      "Provider usage chart uses this endpoint.",
    ),
    endpoint(
      "Analytics",
      "GET",
      "/api/analytics/reviews-over-time",
      "/analytics/reviews-over-time",
      "fetch",
      "Dashboard review chart uses this endpoint.",
    ),
  ];
}

function endpoint(
  module: string,
  method: EndpointSpec["method"],
  displayPath: string,
  path: string,
  probe: EndpointSpec["probe"],
  note: string,
): EndpointSpec {
  return { module, method, displayPath, path, probe, note, frontend: true };
}

async function probeEndpoint(endpoint: EndpointSpec) {
  const response = await fetch(`${apiBaseUrl}${endpoint.path}`, {
    method: endpoint.probe === "options" ? "OPTIONS" : endpoint.method,
    credentials: "include",
  });

  return {
    ok: response.ok || response.status === 204,
    status: response.status,
    statusText: response.statusText || (response.ok ? "OK" : "Failed"),
  };
}

function HealthMetric({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  tone: "brand" | "success" | "warning" | "danger";
  icon: typeof Activity;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] text-muted-foreground">{label}</div>
          <div className="text-[26px] font-semibold mt-1">{value}</div>
        </div>
        <Badge tone={tone}>
          <Icon className="size-3" />
          Live
        </Badge>
      </div>
    </Card>
  );
}

function StatusPill({ status }: { status: HealthStatus }) {
  if (status === "healthy") {
    return (
      <Badge tone="success">
        <CheckCircle2 className="size-3" />
        Healthy
      </Badge>
    );
  }
  if (status === "failing") {
    return (
      <Badge tone="danger">
        <XCircle className="size-3" />
        Failing
      </Badge>
    );
  }
  if (status === "checking") {
    return (
      <Badge tone="info">
        <Activity className="size-3" />
        Checking
      </Badge>
    );
  }
  return (
    <Badge tone="warning">
      <AlertTriangle className="size-3" />
      Pending
    </Badge>
  );
}

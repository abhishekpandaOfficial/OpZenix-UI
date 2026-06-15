import { createFileRoute } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";
import { usePullRequests } from "@/hooks/usePullRequests";
import { useReviews } from "@/hooks/useReviews";
import { apiContext } from "@/lib/api-context";

export const Route = createFileRoute("/_app/pull-requests")({
  head: () => ({ meta: [{ title: "Pull Requests · Opzenix" }] }),
  component: function PullRequestsRoute() {
    const pullRequestsQuery = usePullRequests(apiContext.repositoryId);
    const reviewsQuery = useReviews(apiContext.repositoryId);
    const data = pullRequestsQuery.data ?? [];
    const reviews = reviewsQuery.data ?? [];
    const isLoading = apiContext.repositoryId
      ? pullRequestsQuery.isLoading
      : reviewsQuery.isLoading;
    const isError = apiContext.repositoryId ? pullRequestsQuery.isError : reviewsQuery.isError;
    const error = apiContext.repositoryId ? pullRequestsQuery.error : reviewsQuery.error;

    if (isLoading) {
      return (
        <ListPage
          title="Pull Requests"
          subtitle="Loading live pull requests from the backend..."
          primaryAction="Sync now"
          columns={[
            "PR",
            "Title",
            "Repository",
            "Author",
            "Reviews",
            "Findings",
            "Status",
            "Created",
          ]}
          rows={[]}
          filters={false}
        />
      );
    }

    if (isError) {
      return (
        <ListPage
          title="Pull Requests"
          subtitle={error instanceof Error ? error.message : "Failed to load pull requests."}
          primaryAction="Sync now"
          columns={[
            "PR",
            "Title",
            "Repository",
            "Author",
            "Reviews",
            "Findings",
            "Status",
            "Created",
          ]}
          rows={[]}
          filters={false}
        />
      );
    }

    const status = (value?: string) =>
      value === "Merged" ? (
        <Badge tone="brand">Merged</Badge>
      ) : value === "Failed" ? (
        <Badge tone="danger">Failed</Badge>
      ) : value === "Reviewed" || value === "Completed" ? (
        <Badge tone="success">{value}</Badge>
      ) : (
        <Badge tone="info">Open</Badge>
      );

    const rows =
      data.length > 0
        ? data.map((pullRequest) => [
            <span className="font-mono text-info" key={`${pullRequest.id}-number`}>
              {pullRequest.number ?? pullRequest.id}
            </span>,
            <span className="font-medium">{pullRequest.title}</span>,
            <span className="text-muted-foreground">{pullRequest.repositoryId ?? "—"}</span>,
            <span className="inline-flex items-center gap-2">
              <span className="size-5 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-[9px] font-bold">
                {(pullRequest.author ?? "?")[0]?.toUpperCase() ?? "?"}
              </span>
              {pullRequest.author ?? "—"}
            </span>,
            <span className="font-mono">{pullRequest.reviewCount ?? 0}</span>,
            <span className="font-mono">{pullRequest.findingsCount ?? 0}</span>,
            status(pullRequest.status),
            <span className="text-muted-foreground">{formatDate(pullRequest.createdAt)}</span>,
          ])
        : Array.from(groupReviewsByPullRequest(reviews), ([pullRequestId, group]) => [
            <span className="font-mono text-info" key={pullRequestId}>
              {pullRequestId}
            </span>,
            <span className="font-medium">Pull request from review history</span>,
            <span className="text-muted-foreground">—</span>,
            <span className="text-muted-foreground">—</span>,
            <span className="font-mono">{group.length}</span>,
            <span className="font-mono">
              {group.reduce((total, review) => total + (review.findingsCount ?? 0), 0)}
            </span>,
            status(group[0]?.status),
            <span className="text-muted-foreground">
              {formatDate(group[0]?.createdAtUtc ?? group[0]?.createdAt)}
            </span>,
          ]);

    return (
      <ListPage
        title="Pull Requests"
        subtitle={
          data.length > 0
            ? "All pull requests synced from your connected repositories."
            : "Pull requests derived from live backend review history."
        }
        primaryAction="Sync now"
        columns={[
          "PR",
          "Title",
          "Repository",
          "Author",
          "Reviews",
          "Findings",
          "Status",
          "Created",
        ]}
        rows={rows}
      />
    );
  },
});

function groupReviewsByPullRequest<T extends { pullRequestId?: string }>(reviews: T[]) {
  const grouped = new Map<string, T[]>();
  reviews.forEach((review) => {
    if (!review.pullRequestId) {
      return;
    }
    grouped.set(review.pullRequestId, [...(grouped.get(review.pullRequestId) ?? []), review]);
  });
  return grouped;
}

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ListPage, ProviderChip, StatusBadge } from "@/components/page-template";
import { useReviews } from "@/hooks/useReviews";
import { apiContext } from "@/lib/api-context";

export const Route = createFileRoute("/_app/reviews")({
  head: () => ({ meta: [{ title: "Reviews · Opzenix" }] }),
  component: function ReviewsRoute() {
    const { data, isLoading, isError, error } = useReviews(apiContext.repositoryId);

    if (isLoading) {
      return (
        <ListPage
          title="Reviews"
          subtitle="Loading live reviews from the backend."
          primaryAction="Run Review"
          columns={[
            "Review ID",
            "Repository",
            "PR",
            "Provider",
            "Status",
            "Findings",
            "Cost",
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
          title="Reviews"
          subtitle={error instanceof Error ? error.message : "Failed to load reviews."}
          primaryAction="Run Review"
          columns={[
            "Review ID",
            "Repository",
            "PR",
            "Provider",
            "Status",
            "Findings",
            "Cost",
            "Created",
          ]}
          rows={[]}
          filters={false}
        />
      );
    }

    const rows = (data ?? []).map((review) => [
      <Link
        to="/reviews/$id"
        params={{ id: review.id }}
        className="font-mono text-primary hover:underline"
        key={review.id}
      >
        {review.id}
      </Link>,
      <span className="font-medium">{review.repositoryId ?? "—"}</span>,
      <span className="font-mono text-info">{review.pullRequestId ?? "—"}</span>,
      <ProviderChip name={review.provider ?? "Unknown"} />,
      <StatusBadge status={review.status ?? "Open"} />,
      <span className="font-mono">{review.findingsCount ?? 0}</span>,
      <span className="font-mono">{review.cost ?? "—"}</span>,
      <span className="text-muted-foreground">
        {formatDate(review.createdAtUtc ?? review.createdAt)}
      </span>,
    ]);

    const chart = (data ?? []).map((review, index) => ({
      d: formatDate(review.createdAtUtc ?? review.createdAt) || `Review ${index + 1}`,
      v: review.findingsCount ?? 0,
    }));

    return (
      <ListPage
        title="Reviews"
        subtitle={
          apiContext.repositoryId
            ? "Every AI review for the configured repository."
            : "Every AI review returned by the backend."
        }
        primaryAction="Run Review"
        chartTitle="Reviews over the last 14 days"
        chartType="area"
        chartData={chart}
        columns={[
          "Review ID",
          "Repository",
          "PR",
          "Provider",
          "Status",
          "Findings",
          "Cost",
          "Created",
        ]}
        rows={rows}
      />
    );
  },
});

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

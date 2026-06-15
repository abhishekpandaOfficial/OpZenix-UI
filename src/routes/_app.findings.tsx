import { createFileRoute } from "@tanstack/react-router";
import { ListPage, Badge } from "@/components/page-template";
import { useFindings } from "@/hooks/useFindings";
import { apiContext } from "@/lib/api-context";

export const Route = createFileRoute("/_app/findings")({
  head: () => ({ meta: [{ title: "Findings Explorer · Opzenix" }] }),
  component: function FindingsRoute() {
    const { data, isLoading, isError, error } = useFindings(apiContext.reviewId);

    if (isLoading) {
      return (
        <ListPage
          title="Findings Explorer"
          subtitle="Loading live findings from the backend..."
          primaryAction="Triage"
          columns={["Finding", "Severity", "Repository", "Review", "Rule", "Status", "Created"]}
          rows={[]}
          filters={false}
        />
      );
    }

    if (isError) {
      return (
        <ListPage
          title="Findings Explorer"
          subtitle={error instanceof Error ? error.message : "Failed to load findings."}
          primaryAction="Triage"
          columns={["Finding", "Severity", "Repository", "Review", "Rule", "Status", "Created"]}
          rows={[]}
          filters={false}
        />
      );
    }

    const sev = (severity?: string) => (
      <Badge tone={severityTone(severity)}>{severity ?? "Info"}</Badge>
    );

    const rows = (data ?? []).map((finding, index) => [
      <span className="font-medium" key={finding.id ?? `${finding.reviewId}-${index}`}>
        {finding.title ?? finding.message ?? "Finding"}
      </span>,
      sev(finding.severity),
      <span className="text-muted-foreground">{finding.repository ?? "—"}</span>,
      <span className="font-mono text-primary">{finding.reviewId ?? "—"}</span>,
      <span className="font-mono text-[11.5px] text-muted-foreground">
        {finding.rule ?? finding.category ?? finding.fileName ?? "—"}
      </span>,
      <Badge
        tone={
          finding.status === "Open"
            ? "warning"
            : finding.status === "Fixed" || finding.status === "Resolved"
              ? "success"
              : "info"
        }
      >
        {finding.status ?? "Open"}
      </Badge>,
      <span className="text-muted-foreground">
        {formatDate(finding.createdAtUtc ?? finding.createdAt)}
      </span>,
    ]);

    return (
      <ListPage
        title="Findings Explorer"
        subtitle={
          apiContext.reviewId
            ? "Search and triage issues for the configured review."
            : "Search and triage every issue returned by the backend."
        }
        primaryAction="Triage"
        columns={["Finding", "Severity", "Repository", "Review", "Rule", "Status", "Created"]}
        rows={rows}
      />
    );
  },
});

function severityTone(
  severity?: string,
): "neutral" | "success" | "danger" | "warning" | "info" | "brand" {
  const normalized = severity?.toLowerCase() ?? "";
  if (normalized.includes("critical")) {
    return "danger";
  }
  if (normalized.includes("high")) {
    return "warning";
  }
  if (normalized.includes("medium")) {
    return "info";
  }
  if (normalized.includes("low")) {
    return "brand";
  }
  return "neutral";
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

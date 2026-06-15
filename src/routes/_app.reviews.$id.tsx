import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { ArrowLeft, ShieldAlert, Sparkles } from "lucide-react";
import { useFindings } from "@/hooks/useFindings";
import { useReview } from "@/hooks/useReviews";

export const Route = createFileRoute("/_app/reviews/$id")({
  head: ({ params }) => ({ meta: [{ title: `${params.id} · Reviews · Opzenix` }] }),
  component: function ReviewDetailRoute() {
    const { id } = Route.useParams();
    const {
      data: review,
      isLoading: reviewLoading,
      isError: reviewError,
      error: reviewErrorValue,
    } = useReview(id);
    const { data: findings, isLoading: findingsLoading } = useFindings(id);

    if (reviewLoading || findingsLoading) {
      return (
        <div className="space-y-6">
          <Link
            to="/reviews"
            className="text-[12.5px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="size-3.5" /> Back to reviews
          </Link>
          <Card className="p-6 text-sm text-muted-foreground">
            Loading review details from the backend...
          </Card>
        </div>
      );
    }

    if (reviewError) {
      return (
        <div className="space-y-6">
          <Link
            to="/reviews"
            className="text-[12.5px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="size-3.5" /> Back to reviews
          </Link>
          <Card className="p-6 text-sm text-muted-foreground">
            {reviewErrorValue instanceof Error
              ? reviewErrorValue.message
              : "Failed to load review."}
          </Card>
        </div>
      );
    }

    const safeFindings = findings ?? [];

    return (
      <div className="space-y-6">
        <Link
          to="/reviews"
          className="text-[12.5px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="size-3.5" /> Back to reviews
        </Link>
        <PageHeader
          title={<span className="font-mono">{id}</span>}
          subtitle={
            [review?.repositoryId, review?.pullRequestId].filter(Boolean).join(" · ") ||
            "Live review details from the backend"
          }
          actions={
            <>
              <button className="h-10 px-3 rounded-lg border border-border bg-card text-[13px]">
                Re-run
              </button>
              <button className="h-10 px-3.5 rounded-lg bg-primary text-[13px] font-medium">
                Apply suggested fix
              </button>
            </>
          }
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { l: "Provider", v: review?.provider ?? "—" },
            { l: "Files", v: String(review?.filesAnalyzed ?? "—") },
            { l: "Lines", v: String(review?.linesAnalyzed ?? "—") },
            { l: "Cost", v: review?.cost ?? "—" },
            { l: "Status", v: `${review?.status ?? "—"}` },
          ].map((s) => (
            <Card key={s.l} className="p-4">
              <div className="text-[11.5px] text-muted-foreground">{s.l}</div>
              <div className="text-[18px] font-semibold mt-1">{s.v}</div>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <CardHeader title="Findings" />
            <ul className="divide-y divide-border">
              {safeFindings.map((f, index) => {
                return (
                  <li
                    key={f.id ?? `${f.reviewId}-${index}`}
                    className="px-5 py-3.5 hover:bg-white/[0.03]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="size-9 rounded-md bg-white/[0.04] flex items-center justify-center text-primary">
                        <ShieldAlert className="size-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-medium">
                            {f.title ?? f.message ?? "Finding"}
                          </span>
                          <Badge tone={severityTone(f.severity)}>{f.severity ?? "Info"}</Badge>
                        </div>
                        <div className="text-[12px] text-muted-foreground font-mono mt-0.5">
                          {f.file ?? f.fileName ?? f.rule ?? f.category ?? "—"}
                        </div>
                        {(f.description || f.recommendation) && (
                          <div className="text-[12px] text-muted-foreground mt-1">
                            {f.description ?? f.recommendation}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
              {safeFindings.length === 0 && (
                <li className="px-5 py-8 text-center text-sm text-muted-foreground">
                  No findings returned for this review.
                </li>
              )}
            </ul>
          </Card>
          <Card>
            <CardHeader
              title={
                <span className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" /> AI Explanation
                </span>
              }
            />
            <div className="px-5 pb-5 text-[12.5px] text-muted-foreground leading-relaxed space-y-3">
              <p>{review?.summary ?? "Review explanation not yet returned by the backend."}</p>
              <p>
                {review?.status
                  ? `Current status: ${review.status}.`
                  : "Findings and status are loaded from the live review contract."}
              </p>
              <div className="rounded-lg border border-border bg-white/[0.03] p-3">
                <div className="text-[12px] font-semibold text-foreground mb-1">Suggested Fix</div>
                <p>
                  Review suggestions are sourced from the backend review payload when available.
                </p>
              </div>
            </div>
          </Card>
        </div>
        <Card>
          <CardHeader
            title="Code Diff"
            action={
              <div className="flex items-center gap-2 text-[11.5px]">
                <Badge tone="danger">−128</Badge>
                <Badge tone="success">+264</Badge>
              </div>
            }
          />
          <div className="grid grid-cols-2 divide-x divide-border text-[12px] font-mono">
            <div className="p-4">
              <div className="text-muted-foreground mb-2">Before · src/lib/db/users.ts</div>
              <pre className="leading-relaxed">{`function search(q) {
  return db.query(
    \`SELECT * FROM users
     WHERE name LIKE '%\${q}%'\`
  );
}`}</pre>
            </div>
            <div className="p-4 bg-white/[0.02]">
              <div className="text-muted-foreground mb-2">After · src/lib/db/users.ts</div>
              <pre className="leading-relaxed text-success">{`function search(q: string) {
  return db
    .from('users')
    .select('*')
    .ilike('name', \`%\${sanitizeQuery(q)}%\`);
}`}</pre>
            </div>
          </div>
        </Card>
      </div>
    );
  },
});

function severityTone(
  severity?: string,
): "neutral" | "success" | "danger" | "warning" | "info" | "brand" {
  const normalized = severity?.toLowerCase();
  if (normalized === "critical") {
    return "danger";
  }
  if (normalized === "high") {
    return "warning";
  }
  if (normalized === "medium") {
    return "info";
  }
  if (normalized === "low") {
    return "brand";
  }
  return "neutral";
}

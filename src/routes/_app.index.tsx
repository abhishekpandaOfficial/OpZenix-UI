import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Code2,
  GitPullRequest,
  FileCheck2,
  AlertTriangle,
  DollarSign,
  PieChart as PieIcon,
  Database,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  SlidersHorizontal,
  CheckCircle2,
  XCircle,
  GitBranch,
  Info,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Card, CardHeader, Badge } from "@/components/ui/data-card";
import { useFindings } from "@/hooks/useFindings";
import { usePullRequests } from "@/hooks/usePullRequests";
import { useRepositories } from "@/hooks/useRepositories";
import { useReviews } from "@/hooks/useReviews";
import {
  useDashboardActivity,
  useDashboardOverview,
  useDashboardTopRepositories,
} from "@/hooks/useDashboard";
import { useProviderAnalytics, useReviewsOverTimeAnalytics } from "@/hooks/useAnalytics";
import { apiContext } from "@/lib/api-context";
import { repositorySlug } from "@/lib/repository-links";
import type { ComponentType, ReactNode } from "react";

export const Route = createFileRoute("/_app/")({
  head: () => ({ meta: [{ title: "Overview · Opzenix" }] }),
  component: Overview,
});

const breakdown = [
  { label: "Security", score: 0 },
  { label: "Code Quality", score: 0 },
  { label: "Maintainability", score: 0 },
  { label: "Architecture", score: 0 },
  { label: "Performance", score: 0 },
];

const repoColors = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-emerald-500 to-teal-500",
];

const providerColors = [
  "var(--brand)",
  "var(--color-info)",
  "var(--color-warning)",
  "var(--color-success)",
  "rgba(148,163,184,0.4)",
];

function Overview() {
  const repositoriesQuery = useRepositories(apiContext.organizationId);
  const pullRequestsQuery = usePullRequests(apiContext.repositoryId);
  const reviewsQuery = useReviews(apiContext.repositoryId);
  const findingsQuery = useFindings(apiContext.reviewId);
  const dashboardOverviewQuery = useDashboardOverview();
  const dashboardTopRepositoriesQuery = useDashboardTopRepositories();
  const dashboardActivityQuery = useDashboardActivity();
  const providerAnalyticsQuery = useProviderAnalytics();
  const reviewsOverTimeQuery = useReviewsOverTimeAnalytics();

  const repositories = repositoriesQuery.data ?? [];
  const pullRequests = pullRequestsQuery.data ?? [];
  const reviews = reviewsQuery.data ?? [];
  const findings = findingsQuery.data ?? [];
  const dashboardOverview = dashboardOverviewQuery.data;
  const dashboardTopRepositories = dashboardTopRepositoriesQuery.data ?? [];
  const dashboardActivity = dashboardActivityQuery.data ?? [];
  const isLoading =
    repositoriesQuery.isLoading ||
    pullRequestsQuery.isLoading ||
    reviewsQuery.isLoading ||
    findingsQuery.isLoading ||
    dashboardOverviewQuery.isLoading;
  const error = [
    repositoriesQuery.error,
    pullRequestsQuery.error,
    reviewsQuery.error,
    findingsQuery.error,
  ].find(Boolean);

  const totalFindings = apiContext.reviewId
    ? findings.length
    : reviews.reduce((total, review) => total + (review.findingsCount ?? 0), 0);
  const pullRequestCount =
    pullRequests.length ||
    new Set(reviews.map((review) => review.pullRequestId).filter(Boolean)).size;
  const healthScore = repositories.length
    ? Math.round(
        repositories.reduce((total, repo) => total + (repo.health ?? 0), 0) / repositories.length,
      )
    : 0;
  const reviewsSeries =
    reviewsOverTimeQuery.data?.map((point) => ({
      d: formatDate(point.date),
      v: point.reviews,
    })) ?? buildReviewSeries(reviews);
  const topRepos =
    repositories.length > 0
      ? repositories
          .map((repo, index) => ({
            id: repo.id,
            name: repo.name,
            prs: pullRequests.filter((pullRequest) => pullRequest.repositoryId === repo.id).length,
            reviews:
              repo.reviewsCount ??
              reviews.filter((review) => review.repositoryId === repo.id).length,
            score: repo.health ?? 0,
            color: repoColors[index % repoColors.length],
          }))
          .sort((a, b) => b.reviews - a.reviews)
          .slice(0, 5)
      : dashboardTopRepositories.map((repo, index) => ({
          id: repo.repositoryId,
          name: repo.name,
          prs: repo.pullRequests,
          reviews: repo.branches,
          score: repo.pullRequests > 0 ? 90 : 72,
          color: repoColors[index % repoColors.length],
        }));
  const recentReviews = [...reviews]
    .sort((a, b) => dateValue(getReviewCreatedAt(b)) - dateValue(getReviewCreatedAt(a)))
    .slice(0, 6);
  const providerUsage = providerAnalyticsQuery.data?.length
    ? providerAnalyticsQuery.data.map((provider, index) => {
        const total = providerAnalyticsQuery.data.reduce((sum, item) => sum + item.reviews, 0) || 1;
        return {
          name: provider.provider || "Unknown",
          value: Math.round((provider.reviews / total) * 100),
          color: providerColors[index % providerColors.length],
        };
      })
    : buildProviderUsage(reviews);
  const aiSpend = reviews.reduce((total, review) => total + parseMoney(review.cost), 0);
  const kpis1 = [
    {
      label: "Repositories",
      value: formatCount(dashboardOverview?.repositories ?? repositories.length),
      trend: 0,
      up: true,
      icon: Code2,
      tone: "brand" as const,
    },
    {
      label: "Pull Requests",
      value: formatCount(dashboardOverview?.pullRequests ?? pullRequestCount),
      trend: 0,
      up: true,
      icon: GitPullRequest,
      tone: "info" as const,
    },
    {
      label: "Reviews",
      value: formatCount(dashboardOverview?.reviews ?? reviews.length),
      trend: 0,
      up: true,
      icon: FileCheck2,
      tone: "success" as const,
    },
    {
      label: "Findings",
      value: formatCount(dashboardOverview?.findings ?? totalFindings),
      trend: 0,
      up: true,
      icon: AlertTriangle,
      tone: "warning" as const,
    },
  ];
  const kpis2 = [
    {
      label: "AI Spend",
      sub: "Total",
      value: aiSpend > 0 ? formatCurrency(aiSpend) : "—",
      trend: 0,
      up: false,
      icon: DollarSign,
      tone: "brand" as const,
    },
    {
      label: "Tokens Used",
      sub: "Backend metric pending",
      value: "—",
      trend: 0,
      up: true,
      icon: Database,
      tone: "brand" as const,
    },
    {
      label: "Avg Review Time",
      sub: "Backend metric pending",
      value: "—",
      trend: 0,
      up: false,
      icon: Clock,
      tone: "info" as const,
    },
  ];
  const activity = [
    ...dashboardActivity.slice(0, 5).map((item) => ({
      icon: item.title.toLowerCase().includes("pending") ? GitPullRequest : CheckCircle2,
      color: item.title.toLowerCase().includes("pending") ? "text-warning" : "text-success",
      title: item.title,
      sub: item.description,
      t: formatDate(item.createdAtUtc),
    })),
    ...recentReviews.slice(0, Math.max(0, 5 - dashboardActivity.length)).map((review) => ({
      icon: review.status === "Failed" ? XCircle : CheckCircle2,
      color: review.status === "Failed" ? "text-destructive" : "text-success",
      title: `Review ${review.id} ${review.status ? review.status.toLowerCase() : "updated"}`,
      sub:
        [review.repositoryId, review.pullRequestId].filter(Boolean).join(" · ") ||
        "Review activity",
      t: formatDate(getReviewCreatedAt(review)),
    })),
    ...pullRequests.slice(0, Math.max(0, 5 - recentReviews.length)).map((pullRequest) => ({
      icon: GitPullRequest,
      color: "text-info",
      title: `Pull request ${pullRequest.number ?? pullRequest.id} synced`,
      sub: pullRequest.title,
      t: formatDate(pullRequest.createdAt),
    })),
  ].slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-semibold tracking-tight flex items-center gap-2">
            Good morning, Abhishek <span className="text-[26px]">👋</span>
          </h1>
          <p className="text-[13.5px] text-muted-foreground mt-1">
            {error instanceof Error
              ? error.message
              : apiContext.organizationId
                ? "Live backend metrics from your engineering ecosystem."
                : "Set VITE_ORGANIZATION_ID and VITE_REPOSITORY_ID to load backend metrics."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-10 px-3.5 rounded-lg flex items-center gap-2 border border-border bg-card hover:bg-white/[0.05] transition text-[13px]">
            <Calendar className="size-4 text-muted-foreground" />
            <span className="font-medium">May 12 – Jun 12, 2025</span>
          </button>
          <button className="h-10 px-3.5 rounded-lg flex items-center gap-2 border border-border bg-card hover:bg-white/[0.05] transition text-[13px]">
            <SlidersHorizontal className="size-4 text-muted-foreground" />
            <span className="font-medium">Customize</span>
          </button>
        </div>
      </div>

      {/* KPI Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis1.map((k) => (
          <KpiCard key={k.label} {...k} />
        ))}
      </div>

      {/* KPI Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ProviderUsageCard data={providerUsage} isLoading={isLoading} />
        {kpis2.map((k) => (
          <KpiCard key={k.label} {...k} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader
            title={
              <span className="flex items-center gap-1.5">
                Review Health Score <Info className="size-3.5 text-muted-foreground" />
              </span>
            }
          />
          <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <HealthGauge score={healthScore} />
            <div className="space-y-3.5">
              {breakdown.map((b) => {
                const score = healthScore ? Math.max(0, Math.min(100, healthScore - b.score)) : 0;
                return (
                  <div key={b.label}>
                    <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                      <span className="text-muted-foreground">{b.label}</span>
                      <span className="font-mono">
                        <span className="text-foreground font-semibold">{score}</span>
                        <span className="text-muted-foreground">/100</span>
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-info to-success"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Reviews Over Time"
            action={
              <select className="bg-white/[0.04] border border-border rounded-md text-[12px] px-2 py-1 focus:outline-none">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Yearly</option>
              </select>
            }
          />
          <div className="h-[260px] px-2 pb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reviewsSeries} margin={{ top: 10, right: 20, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                  dataKey="d"
                  stroke="rgba(148,163,184,0.7)"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="rgba(148,163,184,0.7)"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0B1020",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  cursor={{ stroke: "var(--brand)", strokeOpacity: 0.4 }}
                />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="var(--brand)"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                  dot={{ r: 2.5, fill: "var(--brand)" }}
                  activeDot={{ r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-3">
          <CardHeader
            title="Top Repositories"
            action={
              <Link to="/repositories" className="text-primary text-[12px] hover:underline">
                View all
              </Link>
            }
          />
          <ul className="px-3 pb-3">
            {topRepos.length === 0 && (
              <EmptyLine
                label={isLoading ? "Loading repositories..." : "No repositories returned yet."}
              />
            )}
            {topRepos.map((r) => (
              <Link
                key={r.id}
                to="/repositories/$repositorySlug"
                params={{ repositorySlug: repositorySlug(r.name) }}
                className="flex items-center gap-3 px-2 py-2.5 rounded-md hover:bg-white/[0.04] transition cursor-pointer"
              >
                <div
                  className={`size-8 rounded-md bg-gradient-to-br ${r.color} flex items-center justify-center text-[10px] font-bold`}
                >
                  {(r.name.split("/")[1] ?? r.name).slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium truncate">{r.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {r.prs} PRs · {r.reviews.toLocaleString()} Reviews
                  </div>
                </div>
                <ScoreRing score={r.score} />
              </Link>
            ))}
          </ul>
        </Card>

        <Card className="xl:col-span-6">
          <CardHeader
            title="Recent Reviews"
            action={
              <Link to="/reviews" className="text-primary text-[12px] hover:underline">
                View all
              </Link>
            }
          />
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-muted-foreground text-[11px] uppercase tracking-wider">
                  <th className="text-left font-medium px-5 py-2">Review ID</th>
                  <th className="text-left font-medium px-3 py-2">Repository</th>
                  <th className="text-left font-medium px-3 py-2">PR</th>
                  <th className="text-left font-medium px-3 py-2">Provider</th>
                  <th className="text-left font-medium px-3 py-2">Status</th>
                  <th className="text-left font-medium px-3 py-2">Findings</th>
                  <th className="text-left font-medium px-3 py-2 pr-5">Created</th>
                </tr>
              </thead>
              <tbody>
                {recentReviews.length === 0 && (
                  <tr className="border-t border-border">
                    <td colSpan={7} className="px-5 py-6 text-center text-muted-foreground">
                      {isLoading ? "Loading reviews..." : "No reviews returned yet."}
                    </td>
                  </tr>
                )}
                {recentReviews.map((r) => (
                  <tr
                    key={r.id}
                    className="border-t border-border hover:bg-white/[0.03] transition"
                  >
                    <td className="px-5 py-3 font-mono text-muted-foreground">{r.id}</td>
                    <td className="px-3 py-3 font-medium">{r.repositoryId ?? "—"}</td>
                    <td className="px-3 py-3 font-mono text-info">{r.pullRequestId ?? "—"}</td>
                    <td className="px-3 py-3">
                      <ProviderChip name={r.provider ?? "Unknown"} />
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={r.status ?? "Open"} />
                    </td>
                    <td className="px-3 py-3 font-mono">{r.findingsCount ?? "—"}</td>
                    <td className="px-3 py-3 pr-5 text-muted-foreground">
                      {formatDate(getReviewCreatedAt(r))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader
            title="Activity Feed"
            action={
              <Link to="/activity" className="text-primary text-[12px] hover:underline">
                View all
              </Link>
            }
          />
          <ul className="px-3 pb-3 space-y-1">
            {activity.length === 0 && (
              <EmptyLine
                label={isLoading ? "Loading activity..." : "No recent activity returned yet."}
              />
            )}
            {activity.map((a, i) => {
              const Icon = a.icon;
              return (
                <li
                  key={i}
                  className="flex gap-3 px-2 py-2 rounded-md hover:bg-white/[0.04] transition"
                >
                  <div
                    className={`size-8 rounded-md bg-white/[0.04] flex items-center justify-center ${a.color}`}
                  >
                    <Icon className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[12.5px] font-medium">{a.title}</div>
                      <div className="text-[10.5px] text-muted-foreground shrink-0">{a.t}</div>
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">{a.sub}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  sub,
  value,
  trend,
  up,
  icon: Icon,
  tone,
}: {
  label: string;
  sub?: string;
  value: string;
  trend: number;
  up: boolean;
  icon: ComponentType<{ className?: string }>;
  tone: "brand" | "info" | "success" | "warning";
}) {
  const toneBg: Record<string, string> = {
    brand: "bg-primary/15 text-primary",
    info: "bg-info/15 text-info",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
  };
  return (
    <Card className="p-5 cursor-pointer">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[12.5px] text-muted-foreground font-medium">{label}</div>
          {sub && <div className="text-[11px] text-muted-foreground/70 mt-0.5">{sub}</div>}
        </div>
        <div className={`size-10 rounded-lg flex items-center justify-center ${toneBg[tone]}`}>
          <Icon className="size-5" />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-[34px] font-semibold tracking-tight leading-none">{value}</div>
        <span
          className={`inline-flex items-center text-[12px] font-semibold ${up ? "text-success" : "text-destructive"}`}
        >
          {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {trend}%
        </span>
      </div>
      <div className="text-[11.5px] text-muted-foreground mt-2">vs last 30 days</div>
    </Card>
  );
}

function ProviderUsageCard({ data, isLoading }: { data: ProviderUsage[]; isLoading: boolean }) {
  const topProvider = data[0];
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[12.5px] text-muted-foreground font-medium">Provider Usage</div>
          <div className="text-[11px] text-muted-foreground/80 mt-0.5">
            Top Provider:{" "}
            <span className="text-foreground font-medium">{topProvider?.name ?? "—"}</span>
          </div>
        </div>
      </div>
      <div className="mt-2 h-[110px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={
                data.length
                  ? data
                  : [{ name: "No data", value: 1, color: "rgba(148,163,184,0.18)" }]
              }
              dataKey="value"
              innerRadius={38}
              outerRadius={52}
              startAngle={90}
              endAngle={-270}
              strokeWidth={0}
            >
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
              {data.length === 0 && <Cell fill="rgba(148,163,184,0.18)" />}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center text-[18px] font-semibold">
          {isLoading ? "..." : topProvider ? `${topProvider.value}%` : "—"}
        </div>
      </div>
    </Card>
  );
}

function HealthGauge({ score }: { score: number }) {
  // Half-circle gauge using SVG
  const r = 90;
  const C = Math.PI * r;
  const pct = score / 100;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 130" className="w-full max-w-[240px]">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--brand)" />
            <stop offset="50%" stopColor="var(--color-info)" />
            <stop offset="100%" stopColor="var(--color-success)" />
          </linearGradient>
        </defs>
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          stroke="url(#gaugeGrad)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - pct)}
        />
      </svg>
      <div className="-mt-12 text-center">
        <div className="text-[44px] font-semibold tracking-tight leading-none">
          {score}
          <span className="text-muted-foreground text-[18px] font-normal">/100</span>
        </div>
        <Badge tone="success" className="mt-2">
          Excellent
        </Badge>
        <div className="text-[11.5px] text-success mt-3 flex items-center justify-center gap-1">
          <ArrowUpRight className="size-3.5" /> 15 points vs last 30 days
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 16;
  const C = 2 * Math.PI * r;
  const color =
    score >= 90
      ? "var(--color-success)"
      : score >= 80
        ? "var(--brand)"
        : score >= 70
          ? "var(--color-warning)"
          : "var(--color-destructive)";
  return (
    <div className="relative size-9">
      <svg viewBox="0 0 40 40" className="size-9 -rotate-90">
        <circle cx="20" cy="20" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none" />
        <circle
          cx="20"
          cy="20"
          r={r}
          stroke={color}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - score / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold">
        {score}
      </div>
    </div>
  );
}

export function ProviderChip({ name }: { name: string }) {
  const map: Record<string, { bg: string; letter: string }> = {
    Gemini: { bg: "bg-gradient-to-br from-blue-500 to-violet-500", letter: "G" },
    OpenAI: { bg: "bg-gradient-to-br from-emerald-500 to-teal-600", letter: "O" },
    Anthropic: { bg: "bg-gradient-to-br from-orange-500 to-amber-600", letter: "A" },
    Meta: { bg: "bg-gradient-to-br from-sky-500 to-indigo-600", letter: "M" },
    Mistral: { bg: "bg-gradient-to-br from-rose-500 to-pink-600", letter: "M" },
  };
  const m = map[name] ?? { bg: "bg-white/10", letter: name[0] };
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`size-5 rounded-full ${m.bg} flex items-center justify-center text-[10px] font-bold`}
      >
        {m.letter}
      </span>
      <span className="text-[12px]">{name}</span>
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  if (normalized === "completed" || normalized === "reviewed" || normalized === "succeeded")
    return (
      <Badge tone="success">
        <CheckCircle2 className="size-3" />
        {status}
      </Badge>
    );
  if (normalized === "failed")
    return (
      <Badge tone="danger">
        <XCircle className="size-3" />
        {status}
      </Badge>
    );
  if (normalized === "running" || normalized === "processing")
    return (
      <Badge tone="info">
        <span className="size-1.5 rounded-full bg-info animate-pulse" />
        {status}
      </Badge>
    );
  return <Badge>{status}</Badge>;
}

type ProviderUsage = {
  name: string;
  value: number;
  color: string;
};

function EmptyLine({ label }: { label: string }) {
  return <li className="px-2 py-6 text-center text-[12px] text-muted-foreground">{label}</li>;
}

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function dateValue(value?: string) {
  if (!value) {
    return 0;
  }
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function formatDate(value?: string) {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
}

function parseMoney(value?: string) {
  if (!value) {
    return 0;
  }
  const numeric = Number(value.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

function buildReviewSeries(reviews: { createdAt?: string; createdAtUtc?: string }[]) {
  const buckets = new Map<string, number>();
  reviews.forEach((review, index) => {
    const label = formatDate(getReviewCreatedAt(review));
    buckets.set(label === "—" ? `Review ${index + 1}` : label, (buckets.get(label) ?? 0) + 1);
  });
  return Array.from(buckets, ([d, v]) => ({ d, v }));
}

function getReviewCreatedAt(review: { createdAt?: string; createdAtUtc?: string }) {
  return review.createdAtUtc ?? review.createdAt;
}

function buildProviderUsage(reviews: { provider?: string }[]): ProviderUsage[] {
  const colors = [
    "var(--brand)",
    "var(--color-info)",
    "var(--color-warning)",
    "var(--color-success)",
    "rgba(148,163,184,0.4)",
  ];
  const counts = new Map<string, number>();
  reviews.forEach((review) => {
    const provider = review.provider ?? "Unknown";
    counts.set(provider, (counts.get(provider) ?? 0) + 1);
  });
  const total = reviews.length || 1;
  return Array.from(counts, ([name, count], index) => ({
    name,
    value: Math.round((count / total) * 100),
    color: colors[index % colors.length],
  })).sort((a, b) => b.value - a.value);
}

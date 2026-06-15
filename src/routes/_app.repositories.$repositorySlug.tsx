import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  FileCode2,
  FileText,
  Folder,
  GitBranch,
  GitCommit,
  GitPullRequest,
  MessageSquareText,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Badge, StatusBadge } from "@/components/page-template";
import { Card, CardHeader, PageHeader } from "@/components/ui/data-card";
import { useDashboardTopRepositories } from "@/hooks/useDashboard";
import { useFindings } from "@/hooks/useFindings";
import {
  useGithubBranches,
  useGithubCommits,
  useGithubPullRequests,
  useRepository,
} from "@/hooks/useRepositories";
import { useReviews, useGenerateReview } from "@/hooks/useReviews";
import {
  useSyncBranchCommits,
  useSyncPullRequestFiles,
  useSyncRepositoryBranches,
  useSyncRepositoryPullRequests,
} from "@/hooks/useRepositorySync";
import type { Branch } from "@/types/branch";
import type { Finding } from "@/types/finding";
import type { PullRequest } from "@/types/pullRequest";
import type { Review } from "@/types/review";
import { isRepositoryId, repositorySlug as createRepositorySlug } from "@/lib/repository-links";

export const Route = createFileRoute("/_app/repositories/$repositorySlug")({
  head: ({ params }) => ({
    meta: [{ title: `${params.repositorySlug} · Repository · Opzenix` }],
  }),
  component: RepositoryDetailRoute,
});

function RepositoryDetailRoute() {
  const { repositorySlug } = Route.useParams();
  const dashboardRepositories = useDashboardTopRepositories();
  const dashboardRepository = useMemo(
    () =>
      (dashboardRepositories.data ?? []).find(
        (repo) =>
          repo.repositoryId === repositorySlug ||
          createRepositorySlug(repo.name) === repositorySlug,
      ),
    [dashboardRepositories.data, repositorySlug],
  );
  const repositoryId =
    dashboardRepository?.repositoryId ??
    (isRepositoryId(repositorySlug) ? repositorySlug : undefined);
  const repository = useRepository(repositoryId);
  const repositoryName = repository.data?.name ?? dashboardRepository?.name ?? repositorySlug;
  const github = parseGithubUrl(repository.data?.url);
  const branches = useGithubBranches(github?.owner, github?.repo);
  const githubPullRequests = useGithubPullRequests(github?.owner, github?.repo);
  const repositoryReviews = useReviews(repositoryId);
  const allReviews = useReviews();
  const allFindings = useFindings();
  const syncBranches = useSyncRepositoryBranches(repositoryId ?? "");
  const syncPullRequests = useSyncRepositoryPullRequests(repositoryId ?? "");

  const [selectedBranchName, setSelectedBranchName] = useState("main");
  const [selectedPullRequestId, setSelectedPullRequestId] = useState<string>("");
  const [selectedReviewId, setSelectedReviewId] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [selectedLine, setSelectedLine] = useState<number>();

  const selectedBranch = useMemo(
    () => branches.data?.find((branch) => branch.name === selectedBranchName),
    [branches.data, selectedBranchName],
  );
  const commits = useGithubCommits(github?.owner, github?.repo, selectedBranchName || "main");
  const syncBranchCommits = useSyncBranchCommits(repositoryId ?? "", selectedBranch?.id ?? "");

  const reviews = useMemo(() => {
    const scoped = repositoryReviews.data ?? [];
    return scoped.length > 0 ? scoped : (allReviews.data ?? []);
  }, [allReviews.data, repositoryReviews.data]);

  const reviewIds = useMemo(() => new Set(reviews.map((review) => review.id)), [reviews]);
  const repositoryFindings = useMemo(
    () =>
      (allFindings.data ?? []).filter(
        (finding) => finding.reviewId && reviewIds.has(finding.reviewId),
      ),
    [allFindings.data, reviewIds],
  );

  const selectedPullRequest = useMemo(
    () =>
      (githubPullRequests.data ?? []).find(
        (pullRequest) => getPullRequestKey(pullRequest) === selectedPullRequestId,
      ) ?? githubPullRequests.data?.[0],
    [githubPullRequests.data, selectedPullRequestId],
  );

  const selectedReview = useMemo(
    () =>
      reviews.find((review) => review.id === selectedReviewId) ??
      reviews.find((review) => (review.findingsCount ?? 0) > 0) ??
      reviews[0],
    [reviews, selectedReviewId],
  );

  const selectedReviewFindings = useMemo(
    () =>
      repositoryFindings.filter((finding) =>
        selectedReview?.id ? finding.reviewId === selectedReview.id : true,
      ),
    [repositoryFindings, selectedReview?.id],
  );

  const fileGroups = useMemo(
    () => groupFindingsByFile(selectedReviewFindings),
    [selectedReviewFindings],
  );
  const activeFile = selectedFile || fileGroups[0]?.fileName || "No file selected";
  const activeFileFindings = useMemo(
    () => selectedReviewFindings.filter((finding) => getFindingFile(finding) === activeFile),
    [activeFile, selectedReviewFindings],
  );

  const selectedPullRequestBackendId = selectedReview?.pullRequestId ?? "";
  const syncSelectedPullRequestFiles = useSyncPullRequestFiles(selectedPullRequestBackendId);
  const generateSelectedReview = useGenerateReview(selectedReview?.id ?? "");
  const focusFinding = (finding: Finding) => {
    setSelectedFile(getFindingFile(finding));
    setSelectedLine(getFindingLine(finding));
  };

  useEffect(() => {
    if (
      branches.data?.[0]?.name &&
      !branches.data.some((branch) => branch.name === selectedBranchName)
    ) {
      setSelectedBranchName(branches.data[0].name);
    }
  }, [branches.data, selectedBranchName]);

  useEffect(() => {
    if (!selectedPullRequestId && githubPullRequests.data?.[0]) {
      setSelectedPullRequestId(getPullRequestKey(githubPullRequests.data[0]));
    }
  }, [githubPullRequests.data, selectedPullRequestId]);

  useEffect(() => {
    if (selectedReview?.id && selectedReview.id !== selectedReviewId) {
      setSelectedReviewId(selectedReview.id);
    }
  }, [selectedReview?.id, selectedReviewId]);

  useEffect(() => {
    if (fileGroups[0]?.fileName && !fileGroups.some((group) => group.fileName === selectedFile)) {
      setSelectedFile(fileGroups[0].fileName);
    }
  }, [fileGroups, selectedFile]);

  const highFindings = repositoryFindings.filter((finding) =>
    (finding.severity ?? "").toLowerCase().includes("high"),
  ).length;

  const stats = [
    {
      label: "Branches",
      value: branches.data?.length ?? dashboardRepository?.branches,
      icon: GitBranch,
      tone: "brand" as const,
    },
    {
      label: "Pull Requests",
      value: githubPullRequests.data?.length ?? dashboardRepository?.pullRequests,
      icon: GitPullRequest,
      tone: "info" as const,
    },
    { label: "Reviews", value: reviews.length, icon: FileText, tone: "success" as const },
    {
      label: "Findings",
      value: repositoryFindings.length,
      icon: ShieldAlert,
      tone: highFindings > 0 ? ("warning" as const) : ("brand" as const),
    },
  ];

  return (
    <div className="space-y-5">
      <Link
        to="/projects"
        className="text-[12.5px] text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="size-3.5" />
        Back to projects
      </Link>

      <PageHeader
        title={repositoryName}
        subtitle={
          <span className="inline-flex flex-wrap items-center gap-2">
            <span>{repository.data?.url ?? "Live GitHub repository and AI review workspace"}</span>
            {github && (
              <Badge tone="info">
                {github.owner}/{github.repo}
              </Badge>
            )}
          </span>
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => syncBranches.mutate()}
              disabled={!repositoryId || syncBranches.isPending}
              className="h-10 px-3 rounded-lg border border-border bg-card hover:bg-white/5 disabled:opacity-60 transition text-[13px] flex items-center gap-2"
            >
              <RefreshCw className={`size-4 ${syncBranches.isPending ? "animate-spin" : ""}`} />
              Sync branches
            </button>
            <button
              onClick={() => syncPullRequests.mutate()}
              disabled={!repositoryId || syncPullRequests.isPending}
              className="h-10 px-3.5 rounded-lg bg-primary hover:bg-primary/90 disabled:opacity-60 transition text-[13px] font-medium flex items-center gap-2"
            >
              <GitPullRequest className="size-4" />
              Sync all PRs
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => (
          <Metric key={item.label} {...item} />
        ))}
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-[280px_minmax(0,1fr)_360px] gap-4 items-start">
        <aside className="space-y-4">
          <RepositoryExplorer
            repositoryName={repositoryName}
            branches={branches.data ?? []}
            branchesLoading={branches.isLoading}
            selectedBranchName={selectedBranchName}
            onSelectBranch={setSelectedBranchName}
            fileGroups={fileGroups}
            selectedFile={activeFile}
            onSelectFile={setSelectedFile}
            onSelectLine={setSelectedLine}
          />
        </aside>

        <main className="space-y-4 min-w-0">
          <PullRequestConsole
            pullRequests={githubPullRequests.data ?? []}
            selectedPullRequest={selectedPullRequest}
            selectedPullRequestId={selectedPullRequestId}
            onSelectPullRequest={setSelectedPullRequestId}
            loading={githubPullRequests.isLoading}
          />

          <ReviewEditor
            fileName={activeFile}
            findings={activeFileFindings}
            review={selectedReview}
            commits={commits.data ?? []}
            selectedBranchName={selectedBranchName}
            commitsLoading={commits.isLoading}
            activeLine={selectedLine}
            onSelectFinding={focusFinding}
          />
        </main>

        <aside className="space-y-4">
          <ReviewPanel
            reviews={reviews}
            selectedReview={selectedReview}
            selectedReviewFindings={selectedReviewFindings}
            onSelectReview={setSelectedReviewId}
            onSelectFinding={focusFinding}
            loading={repositoryReviews.isLoading || allReviews.isLoading}
            onSyncFiles={() => syncSelectedPullRequestFiles.mutate()}
            syncFilesDisabled={
              !selectedPullRequestBackendId || syncSelectedPullRequestFiles.isPending
            }
            onGenerate={() => generateSelectedReview.mutate()}
            generateDisabled={!selectedReview?.id || generateSelectedReview.isPending}
          />

          <BranchActivity
            branch={selectedBranch}
            selectedBranchName={selectedBranchName}
            commits={commits.data ?? []}
            loading={commits.isLoading}
            onSyncCommits={() => syncBranchCommits.mutate()}
            syncDisabled={!repositoryId || !selectedBranch?.id || syncBranchCommits.isPending}
          />
        </aside>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value?: number;
  icon: typeof GitBranch;
  tone: "neutral" | "success" | "danger" | "warning" | "info" | "brand";
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[12px] text-muted-foreground">{label}</div>
          <div className="text-[26px] font-semibold mt-1">{value ?? "..."}</div>
        </div>
        <Badge tone={tone}>
          <Icon className="size-3" />
          Live
        </Badge>
      </div>
    </Card>
  );
}

function RepositoryExplorer({
  repositoryName,
  branches,
  branchesLoading,
  selectedBranchName,
  onSelectBranch,
  fileGroups,
  selectedFile,
  onSelectFile,
  onSelectLine,
}: {
  repositoryName: string;
  branches: Branch[];
  branchesLoading: boolean;
  selectedBranchName: string;
  onSelectBranch: (branch: string) => void;
  fileGroups: FileGroup[];
  selectedFile: string;
  onSelectFile: (file: string) => void;
  onSelectLine: (line?: number) => void;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-white/[0.02]">
        <div className="text-[12px] text-muted-foreground">Project</div>
        <div className="mt-1 flex items-center gap-2 text-[13px] font-semibold">
          <FileCode2 className="size-4 text-info" />
          <span className="truncate">{repositoryName}</span>
        </div>
      </div>

      <div className="p-3 border-b border-border">
        <label className="text-[11px] uppercase tracking-wide text-muted-foreground">Branch</label>
        <select
          value={selectedBranchName}
          onChange={(event) => onSelectBranch(event.target.value)}
          className="mt-2 h-9 w-full rounded-md border border-border bg-background px-2 text-[12px] outline-none"
        >
          {branches.map((branch) => (
            <option key={branch.name} value={branch.name}>
              {branch.name}
            </option>
          ))}
          {branches.length === 0 && (
            <option>{branchesLoading ? "Loading branches..." : "main"}</option>
          )}
        </select>
      </div>

      <div className="py-2">
        <div className="px-3 pb-2 text-[11px] uppercase tracking-wide text-muted-foreground">
          Files and folders
        </div>
        <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
          <FileTree
            groups={fileGroups}
            selectedFile={selectedFile}
            onSelectFile={(fileName) => {
              onSelectFile(fileName);
              onSelectLine(undefined);
            }}
          />
          {fileGroups.length === 0 && (
            <div className="px-3 py-8 text-center text-[12px] text-muted-foreground">
              No reviewed files returned yet.
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function PullRequestConsole({
  pullRequests,
  selectedPullRequest,
  selectedPullRequestId,
  onSelectPullRequest,
  loading,
}: {
  pullRequests: PullRequest[];
  selectedPullRequest?: PullRequest;
  selectedPullRequestId: string;
  onSelectPullRequest: (id: string) => void;
  loading: boolean;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader
        title="Pull Requests"
        action={
          <Badge tone="info">{loading ? "Loading" : `${pullRequests.length} from GitHub`}</Badge>
        }
      />
      <div className="px-4 pb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-2">
          {pullRequests.slice(0, 30).map((pullRequest) => {
            const key = getPullRequestKey(pullRequest);
            const active = key === selectedPullRequestId || pullRequest === selectedPullRequest;
            return (
              <button
                key={key}
                onClick={() => onSelectPullRequest(key)}
                className={`min-w-[260px] max-w-[300px] rounded-lg border px-3 py-2 text-left transition ${
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] text-info">
                    #{pullRequest.number ?? pullRequest.id}
                  </span>
                  <Badge
                    tone={
                      (pullRequest.status ?? pullRequest.state) === "closed" ? "neutral" : "success"
                    }
                  >
                    {pullRequest.status ?? pullRequest.state ?? "open"}
                  </Badge>
                </div>
                <div className="mt-1 line-clamp-2 text-[12.5px] font-medium">
                  {pullRequest.title ?? "Untitled pull request"}
                </div>
                <div className="mt-2 text-[11px] text-muted-foreground">
                  {pullRequest.author ?? getGithubLogin(pullRequest)}
                </div>
              </button>
            );
          })}
          {pullRequests.length === 0 && (
            <div className="w-full rounded-lg border border-border bg-white/[0.02] p-6 text-center text-sm text-muted-foreground">
              {loading ? "Loading GitHub pull requests..." : "No pull requests returned."}
            </div>
          )}
        </div>
        {selectedPullRequest && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-white/[0.03] px-3 py-2">
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold">{selectedPullRequest.title}</div>
              <div className="text-[11.5px] text-muted-foreground">
                GitHub PR #{selectedPullRequest.number ?? selectedPullRequest.id}
              </div>
            </div>
            <a
              href={getGithubUrl(selectedPullRequest)}
              target="_blank"
              rel="noreferrer"
              className="h-8 px-2.5 rounded-md border border-border hover:bg-white/[0.06] text-[12px] inline-flex items-center gap-1.5"
            >
              Open GitHub
              <ChevronRight className="size-3.5" />
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}

function ReviewEditor({
  fileName,
  findings,
  review,
  commits,
  selectedBranchName,
  commitsLoading,
  activeLine,
  onSelectFinding,
}: {
  fileName: string;
  findings: Finding[];
  review?: Review;
  commits: { sha?: string; message?: string; commit?: { message?: string } }[];
  selectedBranchName: string;
  commitsLoading: boolean;
  activeLine?: number;
  onSelectFinding: (finding: Finding) => void;
}) {
  const codeLines = buildEditorLines(fileName, findings, review);

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-[#0b1020] px-4 py-2.5">
        <div className="min-w-0 flex items-center gap-2">
          <FileCode2 className="size-4 text-info shrink-0" />
          <span className="truncate font-mono text-[12px] text-slate-200">{fileName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={findings.length > 0 ? "warning" : "success"}>
            {findings.length} findings
          </Badge>
          <Badge tone="neutral">{selectedBranchName}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-h-[560px] bg-[#080d1a] font-mono text-[12px]">
          {codeLines.map((line, index) => {
            const finding = line.finding;
            return (
              <div
                key={`${line.sourceLine}-${index}-${line.content}`}
                className={`grid grid-cols-[52px_minmax(0,1fr)] border-l-2 ${
                  activeLine && line.sourceLine === activeLine
                    ? "border-primary bg-primary/15"
                    : line.tone === "warning"
                      ? "border-warning bg-warning/10"
                      : line.tone === "info"
                        ? "border-info bg-info/10"
                        : "border-transparent"
                }`}
              >
                <div className="select-none border-r border-white/[0.06] px-3 py-1.5 text-right text-slate-500">
                  {line.number}
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap px-3 py-1.5 text-slate-200">
                  {line.content}
                </pre>
                {finding && (
                  <button
                    onClick={() => onSelectFinding(finding)}
                    className="col-start-2 mx-3 mb-2 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-left font-sans text-[12px] text-slate-100 hover:bg-warning/15"
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MessageSquareText className="size-3.5" />
                      {normalizeSeverity(finding.severity)} finding on line{" "}
                      {getFindingLine(finding)}
                    </span>
                    <span className="mt-1 block text-slate-300">
                      {finding.recommendation ?? finding.description ?? finding.message}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t xl:border-t-0 xl:border-l border-border bg-white/[0.02]">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-[12px] font-semibold">Changed files</div>
            <div className="text-[11px] text-muted-foreground">
              {findings.length} review comments in this file
            </div>
          </div>
          <div className="max-h-[510px] overflow-y-auto scrollbar-thin p-3 space-y-2">
            {findings.map((finding, index) => (
              <button
                key={`${finding.reviewId}-${index}`}
                onClick={() => onSelectFinding(finding)}
                className={`w-full rounded-md border p-2 text-left transition ${
                  activeLine === getFindingLine(finding)
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background/70 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-info">
                    line {getFindingLine(finding)}
                  </span>
                  <Badge tone={severityTone(finding.severity)}>
                    {normalizeSeverity(finding.severity)}
                  </Badge>
                </div>
                <div className="mt-1 line-clamp-2 text-[11.5px] text-muted-foreground">
                  {finding.message ?? finding.title ?? finding.category ?? "Review comment"}
                </div>
              </button>
            ))}
            {findings.length === 0 && (
              <div className="rounded-md border border-border bg-success/5 p-3 text-[12px] text-muted-foreground">
                No line comments for this file.
              </div>
            )}
            <div className="pt-2 border-t border-border">
              <div className="mb-2 text-[11px] uppercase tracking-wide text-muted-foreground">
                Branch commits
              </div>
            </div>
            {commits.slice(0, 8).map((commit) => (
              <div
                key={commit.sha}
                className="rounded-md border border-border bg-background/70 p-2"
              >
                <div className="font-mono text-[11px] text-info">
                  {(commit.sha ?? "—").slice(0, 8)}
                </div>
                <div className="mt-1 line-clamp-2 text-[11.5px] text-muted-foreground">
                  {commit.message ?? commit.commit?.message ?? "No commit message"}
                </div>
              </div>
            ))}
            {commits.length === 0 && (
              <div className="py-8 text-center text-[12px] text-muted-foreground">
                {commitsLoading ? "Loading commits..." : "No commits returned."}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

function ReviewPanel({
  reviews,
  selectedReview,
  selectedReviewFindings,
  onSelectReview,
  onSelectFinding,
  loading,
  onSyncFiles,
  syncFilesDisabled,
  onGenerate,
  generateDisabled,
}: {
  reviews: Review[];
  selectedReview?: Review;
  selectedReviewFindings: Finding[];
  onSelectReview: (id: string) => void;
  onSelectFinding: (finding: Finding) => void;
  loading: boolean;
  onSyncFiles: () => void;
  syncFilesDisabled: boolean;
  onGenerate: () => void;
  generateDisabled: boolean;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader
        title="AI Review"
        action={
          <Badge tone={selectedReviewFindings.length > 0 ? "warning" : "success"}>
            {selectedReviewFindings.length} findings
          </Badge>
        }
      />
      <div className="px-4 pb-4 space-y-3">
        <select
          value={selectedReview?.id ?? ""}
          onChange={(event) => onSelectReview(event.target.value)}
          className="h-9 w-full rounded-md border border-border bg-background px-2 text-[12px] outline-none"
        >
          {reviews.map((review) => (
            <option key={review.id} value={review.id}>
              {review.status ?? "Review"} · {review.findingsCount ?? 0} findings ·{" "}
              {shortId(review.id)}
            </option>
          ))}
          {reviews.length === 0 && (
            <option>{loading ? "Loading reviews..." : "No reviews returned"}</option>
          )}
        </select>

        <div className="rounded-lg border border-border bg-white/[0.03] p-3">
          <div className="flex items-center justify-between gap-3">
            <StatusBadge status={selectedReview?.status ?? "Pending"} />
            <span className="text-[11px] text-muted-foreground">
              {formatDate(selectedReview?.createdAtUtc ?? selectedReview?.createdAt)}
            </span>
          </div>
          <p className="mt-3 text-[12.5px] leading-5 text-muted-foreground">
            {selectedReview?.summary ?? "No generated review summary returned yet."}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <MiniStat label="Files" value={selectedReview?.filesAnalyzed ?? 0} />
            <MiniStat label="Lines" value={selectedReview?.linesAnalyzed ?? 0} />
            <MiniStat
              label="Findings"
              value={selectedReview?.findingsCount ?? selectedReviewFindings.length}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onGenerate}
            disabled={generateDisabled}
            className="h-9 rounded-md border border-border bg-card hover:bg-white/[0.06] disabled:opacity-50 text-[12px] inline-flex items-center justify-center gap-1.5"
          >
            <Sparkles className="size-3.5" />
            Generate
          </button>
          <button
            onClick={onSyncFiles}
            disabled={syncFilesDisabled}
            className="h-9 rounded-md bg-primary hover:bg-primary/90 disabled:opacity-50 text-[12px] font-medium inline-flex items-center justify-center gap-1.5"
          >
            <Play className="size-3.5" />
            Sync files
          </button>
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-thin pr-1">
          {selectedReviewFindings.map((finding, index) => (
            <FindingComment
              key={`${finding.reviewId}-${index}-${finding.message}`}
              finding={finding}
              onClick={() => onSelectFinding(finding)}
            />
          ))}
          {selectedReviewFindings.length === 0 && (
            <div className="rounded-lg border border-border bg-success/5 p-4 text-center">
              <CheckCircle2 className="mx-auto size-5 text-success" />
              <div className="mt-2 text-[12px] text-muted-foreground">
                No findings returned for this review.
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function FindingComment({ finding, onClick }: { finding: Finding; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-lg border border-border bg-white/[0.03] p-3 text-left hover:border-primary/50 hover:bg-white/[0.05] transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="line-clamp-2 text-[12.5px] font-semibold">
            {finding.message ?? finding.title ?? "Review finding"}
          </div>
          <div className="mt-1 truncate text-[11px] text-muted-foreground">
            {getFindingFile(finding)}
          </div>
        </div>
        <Badge tone={severityTone(finding.severity)}>{normalizeSeverity(finding.severity)}</Badge>
      </div>
      <div className="mt-3 rounded-md bg-background/80 p-2 text-[11.5px] leading-5 text-muted-foreground">
        {finding.recommendation ?? finding.description ?? "No recommendation returned."}
      </div>
      <div className="mt-2">
        <Badge tone="neutral">{finding.category ?? "General"}</Badge>
        <span className="ml-2 font-mono text-[11px] text-info">line {getFindingLine(finding)}</span>
      </div>
    </button>
  );
}

function BranchActivity({
  branch,
  selectedBranchName,
  commits,
  loading,
  onSyncCommits,
  syncDisabled,
}: {
  branch?: Branch;
  selectedBranchName: string;
  commits: {
    sha?: string;
    message?: string;
    commit?: { message?: string; author?: { date?: string } };
  }[];
  loading: boolean;
  onSyncCommits: () => void;
  syncDisabled: boolean;
}) {
  return (
    <Card>
      <CardHeader
        title="Branch Activity"
        action={<Badge tone="brand">{selectedBranchName}</Badge>}
      />
      <div className="px-4 pb-4 space-y-3">
        <button
          onClick={onSyncCommits}
          disabled={syncDisabled}
          className="h-9 w-full rounded-md border border-border bg-card hover:bg-white/[0.06] disabled:opacity-50 text-[12px] inline-flex items-center justify-center gap-1.5"
        >
          <GitCommit className="size-3.5" />
          Sync branch commits
        </button>
        {!branch?.id && (
          <div className="rounded-md border border-border bg-warning/10 p-2 text-[11.5px] text-muted-foreground">
            Commit sync needs a persisted backend branch id. GitHub commit browsing is still live.
          </div>
        )}
        <div className="space-y-2">
          {commits.slice(0, 5).map((commit) => (
            <div key={commit.sha} className="rounded-md border border-border bg-white/[0.03] p-2">
              <div className="font-mono text-[11px] text-info">
                {(commit.sha ?? "—").slice(0, 8)}
              </div>
              <div className="mt-1 line-clamp-2 text-[11.5px]">
                {commit.message ?? commit.commit?.message ?? "—"}
              </div>
              <div className="mt-1 text-[10.5px] text-muted-foreground">
                {formatDate(commit.commit?.author?.date)}
              </div>
            </div>
          ))}
          {commits.length === 0 && (
            <div className="py-6 text-center text-[12px] text-muted-foreground">
              {loading ? "Loading commits..." : "No commits returned."}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-background/70 p-2">
      <div className="text-[14px] font-semibold">{value.toLocaleString()}</div>
      <div className="text-[10.5px] text-muted-foreground">{label}</div>
    </div>
  );
}

function FileTree({
  groups,
  selectedFile,
  onSelectFile,
}: {
  groups: FileGroup[];
  selectedFile: string;
  onSelectFile: (fileName: string) => void;
}) {
  const rows = buildFileTreeRows(groups);

  return (
    <div>
      {rows.map((row) =>
        row.kind === "folder" ? (
          <div
            key={row.path}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11.5px] text-muted-foreground"
            style={{ paddingLeft: 12 + row.depth * 12 }}
          >
            <Folder className="size-3.5 text-muted-foreground" />
            <span className="truncate">{row.label}</span>
          </div>
        ) : (
          <button
            key={row.path}
            onClick={() => onSelectFile(row.fileName)}
            className={`w-full py-2 pr-3 text-left flex items-start gap-2 hover:bg-white/[0.04] transition ${
              selectedFile === row.fileName
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground"
            }`}
            style={{ paddingLeft: 12 + row.depth * 12 }}
          >
            <FileText className="size-3.5 mt-0.5 text-info shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px]">{row.label}</span>
              <span className="block truncate text-[10.5px] opacity-75">{row.count} comments</span>
            </span>
            <Badge tone={row.high > 0 ? "warning" : "neutral"}>{row.count}</Badge>
          </button>
        ),
      )}
    </div>
  );
}

type FileGroup = {
  fileName: string;
  count: number;
  high: number;
};

type FileTreeRow =
  | { kind: "folder"; path: string; label: string; depth: number }
  | {
      kind: "file";
      path: string;
      label: string;
      depth: number;
      fileName: string;
      count: number;
      high: number;
    };

function buildFileTreeRows(groups: FileGroup[]): FileTreeRow[] {
  const folders = new Set<string>();
  groups.forEach((group) => {
    const parts = group.fileName.split("/").filter(Boolean);
    parts.slice(0, -1).forEach((_, index) => {
      folders.add(parts.slice(0, index + 1).join("/"));
    });
  });

  const folderRows: FileTreeRow[] = [...folders].sort().map((path) => {
    const parts = path.split("/");
    return { kind: "folder", path, label: parts.at(-1) ?? path, depth: parts.length - 1 };
  });

  const fileRows: FileTreeRow[] = groups.map((group) => {
    const parts = group.fileName.split("/").filter(Boolean);
    return {
      kind: "file",
      path: group.fileName,
      label: parts.at(-1) ?? group.fileName,
      depth: Math.max(parts.length - 1, 0),
      fileName: group.fileName,
      count: group.count,
      high: group.high,
    };
  });

  return [...folderRows, ...fileRows].sort((a, b) => {
    const aPath = a.kind === "folder" ? `${a.path}/` : a.path;
    const bPath = b.kind === "folder" ? `${b.path}/` : b.path;
    return aPath.localeCompare(bPath);
  });
}

function groupFindingsByFile(findings: Finding[]): FileGroup[] {
  const groups = new Map<string, FileGroup>();
  findings.forEach((finding) => {
    const fileName = getFindingFile(finding);
    const current = groups.get(fileName) ?? { fileName, count: 0, high: 0 };
    current.count += 1;
    if ((finding.severity ?? "").toLowerCase().includes("high")) {
      current.high += 1;
    }
    groups.set(fileName, current);
  });
  return [...groups.values()].sort((a, b) => b.high - a.high || b.count - a.count);
}

function buildEditorLines(fileName: string, findings: Finding[], review?: Review) {
  const rows: EditorLine[] = [
    {
      number: 1,
      sourceLine: 1,
      content: `// ${fileName}`,
      tone: "neutral",
    },
    {
      number: 2,
      sourceLine: 2,
      content: `// Review: ${review?.id ?? "No review selected"}`,
      tone: "neutral",
    },
    {
      number: 3,
      sourceLine: 3,
      content: `// Status: ${review?.status ?? "Pending"}`,
      tone: "neutral",
    },
  ];

  if (findings.length === 0) {
    rows.push(
      {
        number: 10,
        sourceLine: 10,
        content: "// No backend findings were returned.",
        tone: "info",
      },
      { number: 11, sourceLine: 11, content: "reviewContext.markClean();", tone: "neutral" },
    );
    return rows;
  }

  const orderedFindings = [...findings].sort((a, b) => getFindingLine(a) - getFindingLine(b));
  orderedFindings.forEach((finding, index) => {
    const sourceLine = getFindingLine(finding);
    const prefix = index === 0 ? sourceLine - 2 : sourceLine - 1;
    rows.push(
      {
        number: Math.max(prefix, 1),
        sourceLine: Math.max(prefix, 1),
        content: "  // surrounding synced review context",
        tone: "neutral",
      },
      {
        number: sourceLine,
        sourceLine,
        content: `+ reviewContext.markFinding("${finding.message ?? finding.title ?? "Review finding"}");`,
        tone: severityTone(finding.severity) === "warning" ? "warning" : "info",
        finding,
      },
      {
        number: sourceLine + 1,
        sourceLine: sourceLine + 1,
        content: `+ // ${finding.recommendation ?? finding.description ?? "No recommendation returned."}`,
        tone: "info",
      },
    );
  });

  return rows;
}

type EditorLine = {
  number: number;
  sourceLine: number;
  content: string;
  tone: "neutral" | "info" | "warning";
  finding?: Finding;
};

function parseGithubUrl(url?: string) {
  if (!url) {
    return undefined;
  }
  const match = url.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) {
    return undefined;
  }
  return { owner: match[1], repo: match[2].replace(/\.git$/, "") };
}

function getPullRequestKey(pullRequest: PullRequest) {
  return String(pullRequest.number ?? pullRequest.id ?? pullRequest.title ?? "pull-request");
}

function getGithubLogin(value: unknown) {
  if (value && typeof value === "object" && "user" in value) {
    const user = (value as { user?: { login?: string } }).user;
    return user?.login ?? "—";
  }
  return "—";
}

function getGithubUrl(value: unknown) {
  if (value && typeof value === "object" && "html_url" in value) {
    return String((value as { html_url?: string }).html_url ?? "#");
  }
  return "#";
}

function getFindingFile(finding: Finding) {
  return finding.fileName ?? finding.file ?? "review/findings.md";
}

function getFindingLine(finding: Finding) {
  const text = `${finding.recommendation ?? ""} ${finding.description ?? ""} ${finding.message ?? ""}`;
  const snippetMatch = text.match(/snippet\s+-?(\d+)/i);
  if (snippetMatch?.[1]) {
    return Number(snippetMatch[1]);
  }
  const lineMatch = text.match(/\bline\s+(\d+)\b/i);
  if (lineMatch?.[1]) {
    return Number(lineMatch[1]);
  }
  return 1;
}

function shortFileName(fileName: string) {
  return fileName.split("/").filter(Boolean).at(-1) ?? fileName;
}

function shortId(value?: string) {
  return value ? value.slice(0, 8) : "—";
}

function normalizeSeverity(severity?: string) {
  if (!severity) {
    return "Info";
  }
  if (severity.toLowerCase().includes("high")) {
    return "High";
  }
  if (severity.toLowerCase().includes("medium")) {
    return "Medium";
  }
  if (severity.toLowerCase().includes("low")) {
    return "Low";
  }
  if (severity.toLowerCase().includes("critical")) {
    return "Critical";
  }
  return severity;
}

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

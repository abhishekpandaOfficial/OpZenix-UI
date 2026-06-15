import { PageHeader, Card, CardHeader, Badge } from "@/components/ui/data-card";
import { ProviderChip, StatusBadge } from "@/routes/_app.index";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import type { ReactNode } from "react";
import { Plus, Filter, Download, Search } from "lucide-react";

type ChartPoint = {
  d: string;
  v: number;
  v2?: number;
};

export function ListPage({
  title,
  subtitle,
  columns,
  rows,
  chartTitle,
  chartType = "area",
  chartData,
  primaryAction = "New",
  filters = true,
}: {
  title: string;
  subtitle: string;
  columns: string[];
  rows: ReactNode[][];
  chartTitle?: string;
  chartType?: "area" | "bar" | "line";
  chartData?: ChartPoint[];
  primaryAction?: string;
  filters?: boolean;
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <button className="h-10 px-3 rounded-lg border border-border bg-card hover:bg-white/5 transition text-[13px] flex items-center gap-2">
              <Download className="size-4 text-muted-foreground" /> Export
            </button>
            <button className="h-10 px-3.5 rounded-lg bg-primary hover:bg-primary/90 transition text-[13px] font-medium flex items-center gap-2 shadow-[0_0_24px_-8px_var(--brand)]">
              <Plus className="size-4" /> {primaryAction}
            </button>
          </>
        }
      />
      {chartData && chartTitle && (
        <Card>
          <CardHeader title={chartTitle} />
          <div className="h-[220px] px-2 pb-3">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === "bar" ? (
                <BarChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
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
                  />
                  <Bar dataKey="v" fill="var(--brand)" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : chartType === "line" ? (
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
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
                  />
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="var(--brand)"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                  {chartData[0]?.v2 !== undefined && (
                    <Line
                      type="monotone"
                      dataKey="v2"
                      stroke="var(--color-info)"
                      strokeWidth={2}
                      dot={{ r: 2 }}
                    />
                  )}
                </LineChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pgGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.4} />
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
                  />
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="var(--brand)"
                    strokeWidth={2}
                    fill="url(#pgGrad)"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      <Card>
        {filters && (
          <div className="px-5 py-3.5 border-b border-border flex items-center gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <input
                placeholder="Search…"
                className="w-full h-9 rounded-md bg-white/[0.03] border border-border focus:border-primary/40 focus:outline-none pl-8 pr-3 text-[12.5px]"
              />
            </div>
            <button className="h-9 px-3 rounded-md border border-border bg-white/[0.02] hover:bg-white/[0.05] text-[12px] flex items-center gap-1.5">
              <Filter className="size-3.5 text-muted-foreground" /> Filters
            </button>
            <div className="ml-auto text-[11.5px] text-muted-foreground">{rows.length} results</div>
          </div>
        )}
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-[12.5px]">
            <thead>
              <tr className="text-muted-foreground text-[11px] uppercase tracking-wider bg-white/[0.02]">
                {columns.map((c) => (
                  <th key={c} className="text-left font-medium px-5 py-2.5">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr className="border-t border-border">
                  <td
                    colSpan={columns.length}
                    className="px-5 py-8 text-center text-sm text-muted-foreground"
                  >
                    No records returned.
                  </td>
                </tr>
              )}
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-border hover:bg-white/[0.03] transition cursor-pointer"
                >
                  {row.map((cell, j) => (
                    <td key={j} className="px-5 py-3.5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function ChartsPage({
  title,
  subtitle,
  charts,
}: {
  title: string;
  subtitle: string;
  charts: {
    title: string;
    type: "area" | "bar" | "line" | "pie";
    data: ChartPoint[];
    span?: 1 | 2;
  }[];
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <select className="h-10 px-3 rounded-lg border border-border bg-card text-[13px]">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
              <option>Year to date</option>
            </select>
            <button className="h-10 px-3 rounded-lg border border-border bg-card hover:bg-white/5 text-[13px] flex items-center gap-2">
              <Download className="size-4 text-muted-foreground" /> Export
            </button>
          </>
        }
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {charts.map((c, i) => (
          <Card key={i} className={c.span === 2 ? "lg:col-span-2" : ""}>
            <CardHeader title={c.title} />
            <div className="h-[280px] px-2 pb-3">
              <ResponsiveContainer width="100%" height="100%">
                {c.type === "bar" ? (
                  <BarChart data={c.data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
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
                    />
                    <Bar dataKey="v" fill="var(--brand)" radius={[4, 4, 0, 0]} />
                    {c.data[0]?.v2 !== undefined && (
                      <Bar dataKey="v2" fill="var(--color-info)" radius={[4, 4, 0, 0]} />
                    )}
                  </BarChart>
                ) : c.type === "line" ? (
                  <LineChart data={c.data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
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
                    />
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke="var(--brand)"
                      strokeWidth={2}
                      dot={{ r: 2 }}
                    />
                    {c.data[0]?.v2 !== undefined && (
                      <Line
                        type="monotone"
                        dataKey="v2"
                        stroke="var(--color-info)"
                        strokeWidth={2}
                        dot={{ r: 2 }}
                      />
                    )}
                  </LineChart>
                ) : c.type === "pie" ? (
                  <PieChart>
                    <Pie
                      data={c.data}
                      dataKey="v"
                      nameKey="d"
                      innerRadius={60}
                      outerRadius={95}
                      strokeWidth={0}
                    >
                      {c.data.map((_d, idx) => {
                        const colors = [
                          "var(--brand)",
                          "var(--color-info)",
                          "var(--color-success)",
                          "var(--color-warning)",
                          "var(--color-destructive)",
                        ];
                        return <Cell key={idx} fill={colors[idx % colors.length]} />;
                      })}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#0B1020",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </PieChart>
                ) : (
                  <AreaChart data={c.data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`g${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.4} />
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
                    />
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="var(--brand)"
                      strokeWidth={2}
                      fill={`url(#g${i})`}
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export { Badge, ProviderChip, StatusBadge };

import { useAnalytics } from "../hooks/useAnalytics";
import { AppShell } from "../components/layout/AppShell";
import { StatusSummaryChart } from "../components/analytics/StatusSummaryChart";
import { TopOwnersTable } from "../components/analytics/TopOwnersTable";
import { PriorityRankingTable } from "../components/analytics/PriorityRankingTable";
import { AttentionList } from "../components/analytics/AttentionList";
import { Spinner } from "../components/common/Feedback";
import { ErrorBanner } from "../components/common/Feedback";

export function AnalyticsPage() {
  const { data, isLoading, error } = useAnalytics();

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display text-xl font-semibold">Analytics</h1>
        <p className="text-sm text-muted mt-0.5">
          Backed by raw SQL — joins, aggregates, a window function, and a union. See{" "}
          <code className="font-mono text-xs">app/routers/analytics.py</code> on the backend.
        </p>
      </div>

      {isLoading && <Spinner label="Running reports…" />}
      {error && <ErrorBanner message={error} />}

      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <StatusSummaryChart rows={data.statusSummary} />
          <TopOwnersTable rows={data.topOwners} />
          <PriorityRankingTable rows={data.priorityRanking} />
          <AttentionList rows={data.attentionNeeded} />
        </div>
      )}
    </AppShell>
  );
}

import { useEffect, useState } from "react";
import { analyticsApi } from "../api/analytics";
import { ApiError } from "../api/client";
import type { AttentionRow, PriorityRankingRow, StatusSummaryRow, TopOwnerRow } from "../api/types";

interface AnalyticsData {
  statusSummary: StatusSummaryRow[];
  topOwners: TopOwnerRow[];
  priorityRanking: PriorityRankingRow[];
  attentionNeeded: AttentionRow[];
}

export function useAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    Promise.all([
      analyticsApi.statusSummary(),
      analyticsApi.topOwners(),
      analyticsApi.priorityRanking(),
      analyticsApi.attentionNeeded(),
    ])
      .then(([statusSummary, topOwners, priorityRanking, attentionNeeded]) => {
        if (!cancelled) setData({ statusSummary, topOwners, priorityRanking, attentionNeeded });
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof ApiError ? err.message : "Couldn't load analytics.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, isLoading, error };
}

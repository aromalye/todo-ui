import { apiRequest } from "./client";
import type { AttentionRow, PriorityRankingRow, StatusSummaryRow, TopOwnerRow } from "./types";

export const analyticsApi = {
  statusSummary(): Promise<StatusSummaryRow[]> {
    return apiRequest<StatusSummaryRow[]>("/analytics/status-summary");
  },

  topOwners(): Promise<TopOwnerRow[]> {
    return apiRequest<TopOwnerRow[]>("/analytics/top-owners");
  },

  priorityRanking(): Promise<PriorityRankingRow[]> {
    return apiRequest<PriorityRankingRow[]>("/analytics/priority-ranking");
  },

  attentionNeeded(): Promise<AttentionRow[]> {
    return apiRequest<AttentionRow[]>("/analytics/attention-needed");
  },
};

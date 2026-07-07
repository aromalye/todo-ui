import { apiRequest } from "./client";
import type { Tag } from "./types";

export const tagsApi = {
  list(): Promise<Tag[]> {
    return apiRequest<Tag[]>("/tags");
  },

  create(name: string): Promise<Tag> {
    return apiRequest<Tag>("/tags", { method: "POST", body: { name } });
  },

  remove(id: number): Promise<void> {
    return apiRequest<void>(`/tags/${id}`, { method: "DELETE" });
  },
};

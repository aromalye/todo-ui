import { useCallback, useEffect, useState } from "react";
import { tagsApi } from "../api/tags";
import { ApiError } from "../api/client";
import type { Tag } from "../api/types";

export function useTags() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setIsLoading(true);
    tagsApi
      .list()
      .then(setTags)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Couldn't load tags."))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createTag = useCallback(
    async (name: string) => {
      const created = await tagsApi.create(name);
      load();
      return created;
    },
    [load]
  );

  const removeTag = useCallback(
    async (id: number) => {
      await tagsApi.remove(id);
      load();
    },
    [load]
  );

  return { tags, isLoading, error, createTag, removeTag, refetch: load };
}

import { useEffect, useState } from "react";
import { createActorWithConfig } from "../config";
import { type ContentMap, DEFAULT_CONTENT } from "../siteContent";

// Extended interface that includes the site content methods added to the backend
interface ActorWithContent {
  getSiteContent(): Promise<Array<[string, string]>>;
}

export function useSiteContent() {
  const [content, setContent] = useState<ContentMap>({ ...DEFAULT_CONTENT });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    createActorWithConfig()
      .then((actor) => (actor as unknown as ActorWithContent).getSiteContent())
      .then((entries) => {
        const overrides = Object.fromEntries(entries) as Partial<ContentMap>;
        setContent((prev) => ({ ...prev, ...overrides }));
      })
      .catch(() => {
        /* use defaults silently */
      })
      .finally(() => setIsLoading(false));
  }, []);

  return { content, isLoading };
}

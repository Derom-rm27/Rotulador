import { useEffect, useState } from "react";

const STORAGE_KEY = "rotulador.video.annotations.v2";

export function usePersistentAnnotations() {
  const [annotations, setAnnotations] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations));
  }, [annotations]);

  return { annotations, setAnnotations };
}

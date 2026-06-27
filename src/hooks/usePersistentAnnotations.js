import { useEffect, useState } from "react";

const STORAGE_KEY = "rotulador.video.annotations.v2";

function readStoredAnnotations() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { annotations: [], savedAt: "" };

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) return { annotations: parsed, savedAt: "" };

    return {
      annotations: parsed.annotations || [],
      savedAt: parsed.savedAt || "",
    };
  } catch {
    return { annotations: [], savedAt: "" };
  }
}

export function usePersistentAnnotations() {
  const [initial] = useState(readStoredAnnotations);
  const [savedAt, setSavedAt] = useState(initial.savedAt);
  const [annotations, setAnnotations] = useState(initial.annotations);

  useEffect(() => {
    const nextSavedAt = new Date().toISOString();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ annotations, savedAt: nextSavedAt }));
    setSavedAt(nextSavedAt);
  }, [annotations]);

  return { annotations, savedAt, setAnnotations };
}

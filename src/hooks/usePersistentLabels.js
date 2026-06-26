import { useEffect, useMemo, useState } from "react";
import { defaultLabels } from "../data/defaultLabels";

const STORAGE_KEY = "rotulador.labels.v2";
const FALLBACK_COLORS = ["#14b8a6", "#f59e0b", "#60a5fa", "#f472b6", "#a3e635"];

function normalizeLabels(labels) {
  return labels.map((label, index) => ({
    color: FALLBACK_COLORS[index % FALLBACK_COLORS.length],
    active: true,
    ...label,
  }));
}

export function usePersistentLabels() {
  const [labels, setLabels] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored ? normalizeLabels(JSON.parse(stored)) : defaultLabels;
    } catch {
      return defaultLabels;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(labels));
  }, [labels]);

  const activeKeys = useMemo(() => {
    return labels.reduce((map, label) => {
      if (label.active && label.key) map.set(label.key, label);
      return map;
    }, new Map());
  }, [labels]);

  return { labels, setLabels, activeKeys };
}

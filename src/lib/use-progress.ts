"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "nextjs-learning-progress";
const CHANGE_EVENT = "nextjs-learning-progress-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// The raw string is a stable snapshot; it only changes when storage changes.
function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

// On the server and during hydration there is no progress yet.
function getServerSnapshot(): null {
  return null;
}

export function useProgress() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const loaded = raw !== null;

  const completed = useMemo(() => {
    try {
      return new Set<string>(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set<string>();
    }
  }, [raw]);

  const toggle = useCallback((slug: string) => {
    const next = new Set<string>(JSON.parse(getSnapshot()));
    if (next.has(slug)) {
      next.delete(slug);
    } else {
      next.add(slug);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {}
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const isCompleted = useCallback((slug: string) => completed.has(slug), [completed]);

  return { completed, loaded, toggle, isCompleted, count: completed.size };
}

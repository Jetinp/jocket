import { useState, useCallback } from 'react';
import type { Insight, IgnoreReason } from '../types';
import { insights as initialInsights } from '../data/mockData';

export function useInsights() {
  const [insights, setInsights] = useState<Insight[]>(initialInsights);
  const [undoStack, setUndoStack] = useState<
    { insightId: string; previousState: Insight; expiresAt: number }[]
  >([]);

  const executeAction = useCallback((insightId: string) => {
    setInsights((prev) => {
      const insight = prev.find((i) => i.id === insightId);
      if (insight) {
        setUndoStack((stack) => [
          ...stack,
          {
            insightId,
            previousState: { ...insight },
            expiresAt: Date.now() + 30 * 60 * 1000,
          },
        ]);
      }
      return prev.map((i) =>
        i.id === insightId
          ? { ...i, status: 'acted' as const, actedAt: new Date().toISOString() }
          : i
      );
    });
  }, []);

  const snoozeInsight = useCallback((insightId: string) => {
    setInsights((prev) =>
      prev.map((i) =>
        i.id === insightId ? { ...i, status: 'snoozed' as const } : i
      )
    );
  }, []);

  const ignoreInsight = useCallback(
    (insightId: string, reason: IgnoreReason) => {
      setInsights((prev) =>
        prev.map((i) =>
          i.id === insightId
            ? { ...i, status: 'ignored' as const, ignoreReason: reason }
            : i
        )
      );
    },
    []
  );

  const undoAction = useCallback((insightId: string) => {
    setUndoStack((stack) => {
      const entry = stack.find(
        (e) => e.insightId === insightId && e.expiresAt > Date.now()
      );
      if (entry) {
        setInsights((prev) =>
          prev.map((i) => (i.id === insightId ? entry.previousState : i))
        );
      }
      return stack.filter((e) => e.insightId !== insightId);
    });
  }, []);

  const canUndo = useCallback(
    (insightId: string) => {
      return undoStack.some(
        (e) => e.insightId === insightId && e.expiresAt > Date.now()
      );
    },
    [undoStack]
  );

  return {
    insights,
    executeAction,
    snoozeInsight,
    ignoreInsight,
    undoAction,
    canUndo,
  };
}

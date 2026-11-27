"use client";

import { useCallback, useEffect, useState } from "react";

const INTRO_STORAGE_KEY = "maya_intro_completed";

export function useIntroState() {
  const [hasCompletedIntro, setHasCompletedIntro] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(INTRO_STORAGE_KEY);
      setHasCompletedIntro(stored === "true");
    } catch {
      setHasCompletedIntro(false);
    } finally {
      setIsReady(true);
    }
  }, []);

  const markIntroCompleted = useCallback(() => {
    setHasCompletedIntro(true);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const resetIntro = useCallback(() => {
    setHasCompletedIntro(false);
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  return {
    hasCompletedIntro,
    isReady,
    markIntroCompleted,
    resetIntro,
  };
}

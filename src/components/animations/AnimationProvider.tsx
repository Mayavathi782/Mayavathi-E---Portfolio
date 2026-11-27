"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";

interface NavigationHistoryContextValue {
  previousPathname: string | null;
}

const NavigationHistoryContext = createContext<NavigationHistoryContextValue>({
  previousPathname: null,
});

export function usePreviousPathname(): string | null {
  return useContext(NavigationHistoryContext).previousPathname;
}

interface AnimationProviderProps {
  children: ReactNode;
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  const pathname = usePathname();
  const lastPathRef = useRef<string | null>(null);
  const [previousPathname, setPreviousPathname] = useState<string | null>(null);

  useEffect(() => {
    if (lastPathRef.current && lastPathRef.current !== pathname) {
      setPreviousPathname(lastPathRef.current);
    }
    lastPathRef.current = pathname;
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <NavigationHistoryContext.Provider value={{ previousPathname }}>
        {children}
      </NavigationHistoryContext.Provider>
    </MotionConfig>
  );
}

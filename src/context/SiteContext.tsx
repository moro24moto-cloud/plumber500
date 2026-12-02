import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData.ts';
import type { PublicSiteData } from '../types/site.ts';

interface SiteContextValue {
  data: PublicSiteData;
  isLoading: boolean;
  refreshSiteData: () => Promise<void>;
  currentPath: string;
  navigate: (to: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PublicSiteData>(DEFAULT_SITE_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname || '/';
    return path.length > 1 ? path.replace(/\/+$/, '') : '/';
  });

  const refreshSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/site-data');
      if (res.ok) {
        const json = (await res.json()) as PublicSiteData;
        setData(json);
      }
    } catch {
      // Keep default data if offline or initial SSR fallback
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path.length > 1 ? path.replace(/\/+$/, '') : '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = to.length > 1 ? to.replace(/\/+$/, '') : '/';
    if (normalized === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPath]);

  return (
    <SiteContext.Provider value={{ data, isLoading, refreshSiteData, currentPath, navigate }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}

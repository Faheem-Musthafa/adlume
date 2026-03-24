import { useCallback, useEffect, useMemo, useState } from 'react';
import { createDefaultSiteContent } from '../lib/cmsSections';
import { fetchCmsContent } from '../lib/supabaseCms';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { CmsSiteContext } from './cmsSiteContext';

export function CmsSiteProvider({ children }) {
  const [content, setContent] = useState(() => createDefaultSiteContent());
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  const refreshContent = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setContent(createDefaultSiteContent());
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    try {
      const nextContent = await fetchCmsContent();
      if (nextContent) {
        setContent(nextContent);
      }
      setError(null);
    } catch (refreshError) {
      setError(refreshError);
      setContent(createDefaultSiteContent());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  const value = useMemo(
    () => ({
      content,
      loading,
      error,
      configured: isSupabaseConfigured,
      refreshContent,
    }),
    [content, loading, error, refreshContent],
  );

  return (
    <CmsSiteContext.Provider value={value}>
      {children}
    </CmsSiteContext.Provider>
  );
}

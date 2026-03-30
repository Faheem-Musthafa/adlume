import { useCallback, useEffect, useMemo, useState } from 'react';
import { createDefaultSiteContent } from '../lib/cmsSections';
import { fetchCmsContent, fetchClientFeedbacks } from '../lib/supabaseCms';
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
      const [nextContent, feedbacks] = await Promise.all([
        fetchCmsContent(),
        fetchClientFeedbacks().catch(() => []),
      ]);

      if (nextContent) {
        /* Merge published feedbacks into testimonials.items */
        const publishedItems = feedbacks
          .filter((f) => f.published)
          .map((f) => ({
            quote: f.quote,
            name: f.client_name,
            role: [f.client_role, f.company].filter(Boolean).join(', ') || '',
          }));

        /* Replace CMS testimonial items with DB-sourced published items when
           any exist, to avoid duplicating entries across context re-renders. */
        nextContent.testimonials = {
          ...nextContent.testimonials,
          items: publishedItems.length > 0
            ? publishedItems
            : (nextContent.testimonials?.items ?? []),
        };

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

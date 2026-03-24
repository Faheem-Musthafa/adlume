import { createContext } from 'react';
import { createDefaultSiteContent } from '../lib/cmsSections';

export const CmsSiteContext = createContext({
  content: createDefaultSiteContent(),
  loading: false,
  error: null,
  configured: false,
  refreshContent: async () => {},
});

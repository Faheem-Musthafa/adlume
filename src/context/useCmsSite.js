import { useContext } from 'react';
import { CmsSiteContext } from './cmsSiteContext';

export function useCmsSite() {
  return useContext(CmsSiteContext);
}

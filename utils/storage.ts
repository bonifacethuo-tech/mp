
import { LinkStatus } from '../types';

const STORAGE_KEY_PREFIX = 'love_link_usage_';

/**
 * Simulates a backend check for link expiration.
 * In a real app, this would be a server-side DB call.
 * Here, we track usage per browser/device for demonstration.
 */
export const getLinkStatus = (id: string): LinkStatus => {
  const data = localStorage.getItem(`${STORAGE_KEY_PREFIX}${id}`);
  const clickCount = data ? parseInt(data, 10) : 0;
  
  return {
    clickCount,
    isExpired: clickCount >= 3
  };
};

export const incrementLinkUsage = (id: string): void => {
  const { clickCount } = getLinkStatus(id);
  localStorage.setItem(`${STORAGE_KEY_PREFIX}${id}`, (clickCount + 1).toString());
};

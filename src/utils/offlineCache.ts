/**
 * GIRMAICO Offline-First Storage Utility with Versioning
 * Ensures core weather data, crop guides, and early warnings remain accessible offline.
 */

const CACHE_VERSION = 'v1_girmaico_offline';

export const offlineStorage = {
  save: (key: string, data: any) => {
    try {
      const payload = {
        version: CACHE_VERSION,
        timestamp: new Date().toISOString(),
        data
      };
      localStorage.setItem(`${CACHE_VERSION}_${key}`, JSON.stringify(payload));
    } catch (err) {
      console.warn('Failed to save to offline cache:', err);
    }
  },

  get: <T>(key: string): { data: T | null; timestamp: string | null } => {
    try {
      const raw = localStorage.getItem(`${CACHE_VERSION}_${key}`);
      if (!raw) return { data: null, timestamp: null };
      const parsed = JSON.parse(raw);
      if (parsed.version !== CACHE_VERSION) {
        return { data: null, timestamp: null };
      }
      return { data: parsed.data, timestamp: parsed.timestamp };
    } catch (err) {
      console.warn('Failed to retrieve from offline cache:', err);
      return { data: null, timestamp: null };
    }
  }
};

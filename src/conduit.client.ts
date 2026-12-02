import { createConduit } from "@fielddaylabs/conduit-sdk";

const memoryStorage = new Map<string, string>();
const storage = {
  get(key: string) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryStorage.get(key) ?? null;
    }
  },
  set(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      memoryStorage.set(key, value);
    }
  },
};

const appKey = import.meta.env.VITE_CONDUIT_APP_KEY;

export const conduit = appKey
  ? createConduit({ appKey, respectDoNotTrack: true, storage })
  : null;

// The module vite-plugin-pwa normally generates. The app only registers a service worker in a
// real browser; under Vitest there is no worker and nothing is offline, so the notice stays hidden.
import type { Dispatch, SetStateAction } from "react";

export interface RegisterSWOptions {
  readonly immediate?: boolean;
  readonly onNeedRefresh?: () => void;
  readonly onOfflineReady?: () => void;
  readonly onRegistered?: (registration: ServiceWorkerRegistration | undefined) => void;
  readonly onRegisteredSW?: (
    swScriptUrl: string,
    registration: ServiceWorkerRegistration | undefined,
  ) => void;
  readonly onRegisterError?: (error: unknown) => void;
}

export function useRegisterSW(_options?: RegisterSWOptions): {
  readonly needRefresh: [boolean, Dispatch<SetStateAction<boolean>>];
  readonly offlineReady: [boolean, Dispatch<SetStateAction<boolean>>];
  readonly updateServiceWorker: (reloadPage?: boolean) => Promise<void>;
} {
  return {
    needRefresh: [false, () => {}],
    offlineReady: [false, () => {}],
    updateServiceWorker: async () => {},
  };
}

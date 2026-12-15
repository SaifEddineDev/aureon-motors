import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  preloadYouTubeAudio,
  initCinematicAudio,
  stopCinematicAudio,
  onAudioStateChange,
  isAudioPlaying
} from '../utils/audioEngine';

export interface RouteState {
  path: string;
  params: Record<string, string>;
}

interface RouterContextValue {
  route: RouteState;
  navigate: (to: string) => void;
  testDriveModalOpen: boolean;
  selectedVehicleIdForTestDrive: string | null;
  openTestDriveModal: (vehicleId?: string) => void;
  closeTestDriveModal: () => void;
  audioActive: boolean;
  toggleAudio: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);
const APP_BASE_PATH = import.meta.env.BASE_URL;

function stripAppBase(pathname: string): string {
  const basePath = APP_BASE_PATH.endsWith('/') ? APP_BASE_PATH : `${APP_BASE_PATH}/`;
  if (pathname === basePath.slice(0, -1) || pathname === basePath) return '/';
  return pathname.startsWith(basePath) ? `/${pathname.slice(basePath.length)}` : pathname;
}

function getCurrentLocation(): string {
  try {
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      return window.location.hash.slice(1);
    }
    return stripAppBase(window.location.pathname || '/');
  } catch {
    return '/';
  }
}

function parsePath(pathname: string): RouteState {
  let cleanPath = pathname || '/';
  if (cleanPath.startsWith('#/')) {
    cleanPath = cleanPath.slice(1);
  }
  
  if (cleanPath.startsWith('/vehicles/')) {
    const slug = cleanPath.replace('/vehicles/', '').split('/')[0].split('?')[0];
    return {
      path: '/vehicles/:slug',
      params: { slug }
    };
  }

  return {
    path: cleanPath.split('?')[0] || '/',
    params: {}
  };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => {
    return parsePath(getCurrentLocation());
  });
  const [testDriveModalOpen, setTestDriveModalOpen] = useState(false);
  const [selectedVehicleIdForTestDrive, setSelectedVehicleIdForTestDrive] = useState<string | null>(null);
  const [audioActive, setAudioActive] = useState(false);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const handleUrlChange = () => {
      setRoute(parsePath(getCurrentLocation()));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // Try autoplay immediately. Browsers that block audible autoplay retry on the first gesture.
  useEffect(() => {
    preloadYouTubeAudio();
    const unsubscribe = onAudioStateChange((playing) => {
      setAudioActive(playing);
    });

    initCinematicAudio();

    const unlockAudioOnGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-toggle]')) {
        return;
      }
      if (!userMutedRef.current && !isAudioPlaying()) {
        const started = initCinematicAudio();
        if (started) {
          setAudioActive(true);
        }
      }
    };

    window.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
    window.addEventListener('keydown', unlockAudioOnGesture, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('pointerdown', unlockAudioOnGesture);
      window.removeEventListener('keydown', unlockAudioOnGesture);
    };
  }, []);

  const navigate = (to: string) => {
    const routePath = to.startsWith('/') ? to : `/${to}`;
    try {
      const destination = `${APP_BASE_PATH}${routePath.replace(/^\//, '')}`;
      if (window.location.pathname !== destination) {
        window.history.pushState({}, '', destination);
      }
    } catch {
      try {
        window.location.hash = `#${routePath}`;
      } catch {
        // Fallback in-memory
      }
    }
    setRoute(parsePath(routePath));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openTestDriveModal = (vehicleId?: string) => {
    setSelectedVehicleIdForTestDrive(vehicleId || null);
    setTestDriveModalOpen(true);
  };

  const closeTestDriveModal = () => {
    setTestDriveModalOpen(false);
  };

  const toggleAudio = () => {
    if (!audioActive) {
      userMutedRef.current = false;
      const started = initCinematicAudio();
      setAudioActive(started);
    } else {
      userMutedRef.current = true;
      stopCinematicAudio();
      setAudioActive(false);
    }
  };

  return (
    <RouterContext.Provider
      value={{
        route,
        navigate,
        testDriveModalOpen,
        selectedVehicleIdForTestDrive,
        openTestDriveModal,
        closeTestDriveModal,
        audioActive,
        toggleAudio
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

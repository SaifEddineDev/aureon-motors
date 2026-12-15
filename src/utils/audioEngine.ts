/**
 * Dedicated YouTube IFrame audio player for the site soundtrack:
 * https://youtu.be/ZJKpvC9hQ5o?si=euLhYkWZfG1eYO3H
 * All synthesized Web Audio sounds have been removed.
 */

const YOUTUBE_VIDEO_ID = 'ZJKpvC9hQ5o';
const YT_CONTAINER_ID = 'aureon-yt-audio-container';
const YT_PLAYER_ELEMENT_ID = 'aureon-yt-player';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytPlayer: YTPlayerInstance | null = null;
let isPlayerReady = false;
let isInitializing = false;
let wantsPlayback = false;
let isActuallyPlaying = false;
let stateListeners: Array<(playing: boolean) => void> = [];

function notifyStateListeners(playing: boolean) {
  isActuallyPlaying = playing;
  for (const cb of stateListeners) {
    try {
      cb(playing);
    } catch {
      // Ignore listener errors
    }
  }
}

export function onAudioStateChange(listener: (playing: boolean) => void): () => void {
  stateListeners.push(listener);
  return () => {
    stateListeners = stateListeners.filter((l) => l !== listener);
  };
}

export function isAudioPlaying(): boolean {
  return isActuallyPlaying;
}

function ensureContainerElement(): HTMLElement | null {
  if (typeof document === 'undefined') return null;

  let container = document.getElementById(YT_CONTAINER_ID);
  if (!container) {
    container = document.createElement('div');
    container.id = YT_CONTAINER_ID;
    // Keep non-zero dimensions and tiny non-zero opacity so browsers do not throttle background audio
    container.style.position = 'fixed';
    container.style.bottom = '-240px';
    container.style.right = '-240px';
    container.style.width = '200px';
    container.style.height = '200px';
    container.style.opacity = '0.001';
    container.style.pointerEvents = 'none';
    container.style.overflow = 'hidden';
    container.style.zIndex = '-1';
    container.setAttribute('aria-hidden', 'true');

    const playerDiv = document.createElement('div');
    playerDiv.id = YT_PLAYER_ELEMENT_ID;
    container.appendChild(playerDiv);
    document.body.appendChild(container);
  }
  return container;
}

function createYTPlayer() {
  if (ytPlayer || !window.YT?.Player) return;
  if (!ensureContainerElement()) return;

  try {
    ytPlayer = new window.YT.Player(YT_PLAYER_ELEMENT_ID, {
      height: '200',
      width: '200',
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: (event) => {
          isPlayerReady = true;
          isInitializing = false;
          try {
            event.target.unMute();
            event.target.setVolume(85);
            if (wantsPlayback) {
              event.target.playVideo();
            }
          } catch {
            // Ignore
          }
        },
        onStateChange: (event) => {
          const state = event.data;
          // 0 = ENDED -> seamlessly loop
          if (state === 0) {
            if (wantsPlayback) {
              try {
                event.target.playVideo();
              } catch {
                // Ignore
              }
            } else {
              notifyStateListeners(false);
            }
          } else if (state === 1 || state === 3) {
            // 1 = PLAYING, 3 = BUFFERING
            notifyStateListeners(wantsPlayback);
          } else if (state === 2) {
            // 2 = PAUSED
            notifyStateListeners(false);
          }
        },
        onError: (event) => {
          console.warn('YouTube audio player error code:', event.data);
          isInitializing = false;
          notifyStateListeners(false);
        }
      }
    });
  } catch (err) {
    console.warn('Failed to instantiate YouTube player:', err);
    isInitializing = false;
  }
}

export function preloadYouTubeAudio() {
  if (typeof window === 'undefined' || ytPlayer || isInitializing) return;

  isInitializing = true;
  ensureContainerElement();

  if (window.YT?.Player) {
    createYTPlayer();
    return;
  }

  const existingReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    try {
      existingReady?.();
    } catch {
      // Ignore
    }
    createYTPlayer();
  };

  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  }
}

export function initCinematicAudio(): boolean {
  wantsPlayback = true;
  preloadYouTubeAudio();

  if (ytPlayer && isPlayerReady) {
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(85);
      ytPlayer.playVideo();
      notifyStateListeners(true);
      return true;
    } catch {
      return false;
    }
  }

  return true;
}

export function stopCinematicAudio() {
  wantsPlayback = false;
  notifyStateListeners(false);

  if (ytPlayer && isPlayerReady) {
    try {
      ytPlayer.pauseVideo();
    } catch {
      // Ignore
    }
  }
}

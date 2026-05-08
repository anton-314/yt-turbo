import type { Settings } from '../types';

export const MIN_SPEED = 0.1;
export const MAX_SPEED = 16.0;
export const DEFAULT_SPEED = 1.0;

export const PLAYER_SELECTOR = '#movie_player';
export const VIDEO_SELECTOR = 'video.html5-main-video';

export const OVERLAY_HOST_ID = 'yt-turbo-host';

export const DEFAULT_SETTINGS: Settings = {
  speed: DEFAULT_SPEED,
  step: 0.25,
  rememberSpeed: true,
  showOverlay: true,
  shortcuts: {
    speedUp: '>',
    speedDown: '<',
    reset: 'r',
  },
};

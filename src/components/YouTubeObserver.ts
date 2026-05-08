import { PLAYER_SELECTOR, VIDEO_SELECTOR } from '../lib/constants';
import { SpeedController } from './SpeedController';

const WATCH_PATH = '/watch';
const RETRY_DELAY_MS = 400;
const MAX_RETRIES = 10;

export class YouTubeObserver {
  private controller: SpeedController | null = null;
  private navigateListener: (() => void) | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  start(): void {
    this.navigateListener = () => this.onNavigate(0);
    window.addEventListener('yt-navigate-finish', this.navigateListener);
    this.onNavigate(0);
  }

  stop(): void {
    if (this.navigateListener) {
      window.removeEventListener('yt-navigate-finish', this.navigateListener);
      this.navigateListener = null;
    }
    if (this.retryTimer !== null) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    this.destroyController();
  }

  private onNavigate(attempt: number): void {
    this.destroyController();

    if (location.pathname !== WATCH_PATH) return;

    const player = document.querySelector<HTMLElement>(PLAYER_SELECTOR);
    const video = document.querySelector<HTMLVideoElement>(VIDEO_SELECTOR);

    if (!player || !video) {
      if (attempt < MAX_RETRIES) {
        this.retryTimer = setTimeout(() => this.onNavigate(attempt + 1), RETRY_DELAY_MS);
      }
      return;
    }

    this.controller = new SpeedController(video, player);
    void this.controller.init();
  }

  private destroyController(): void {
    this.controller?.destroy();
    this.controller = null;
  }
}

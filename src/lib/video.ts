import { DEFAULT_SPEED, MAX_SPEED, MIN_SPEED } from './constants';

export class VideoController {
  constructor(private readonly video: HTMLVideoElement) {}

  getSpeed(): number {
    return this.video.playbackRate;
  }

  setSpeed(speed: number): number {
    const clamped = Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed));
    this.video.playbackRate = clamped;
    return clamped;
  }

  adjust(delta: number): number {
    const next = Math.round((this.getSpeed() + delta) * 100) / 100;
    return this.setSpeed(next);
  }

  reset(): number {
    return this.setSpeed(DEFAULT_SPEED);
  }
}

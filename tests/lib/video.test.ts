import { describe, beforeEach, expect, it } from 'vitest';
import { VideoController } from '../../src/lib/video';
import { DEFAULT_SPEED, MAX_SPEED, MIN_SPEED } from '../../src/lib/constants';

describe('VideoController', () => {
  let video: HTMLVideoElement;
  let ctrl: VideoController;

  beforeEach(() => {
    video = document.createElement('video');
    ctrl = new VideoController(video);
  });

  it('reads playback rate from the video element', () => {
    video.playbackRate = 1.5;
    expect(ctrl.getSpeed()).toBe(1.5);
  });

  it('sets playback rate and returns the clamped value', () => {
    const result = ctrl.setSpeed(2.0);
    expect(video.playbackRate).toBe(2.0);
    expect(result).toBe(2.0);
  });

  it('clamps speed to MIN_SPEED when given a value below minimum', () => {
    const result = ctrl.setSpeed(MIN_SPEED - 1);
    expect(video.playbackRate).toBe(MIN_SPEED);
    expect(result).toBe(MIN_SPEED);
  });

  it('clamps speed to MAX_SPEED when given a value above maximum', () => {
    const result = ctrl.setSpeed(MAX_SPEED + 1);
    expect(video.playbackRate).toBe(MAX_SPEED);
    expect(result).toBe(MAX_SPEED);
  });

  it('adjusts speed by a positive delta', () => {
    ctrl.setSpeed(1.0);
    const result = ctrl.adjust(0.25);
    expect(result).toBeCloseTo(1.25);
    expect(video.playbackRate).toBeCloseTo(1.25);
  });

  it('adjusts speed by a negative delta', () => {
    ctrl.setSpeed(1.5);
    const result = ctrl.adjust(-0.25);
    expect(result).toBeCloseTo(1.25);
  });

  it('does not go below MIN_SPEED on repeated decreases', () => {
    ctrl.setSpeed(MIN_SPEED);
    const result = ctrl.adjust(-0.5);
    expect(result).toBe(MIN_SPEED);
  });

  it('does not exceed MAX_SPEED on repeated increases', () => {
    ctrl.setSpeed(MAX_SPEED);
    const result = ctrl.adjust(0.5);
    expect(result).toBe(MAX_SPEED);
  });

  it('resets speed to DEFAULT_SPEED', () => {
    ctrl.setSpeed(3.0);
    const result = ctrl.reset();
    expect(result).toBe(DEFAULT_SPEED);
    expect(video.playbackRate).toBe(DEFAULT_SPEED);
  });

  it('avoids floating-point drift on repeated adjustments', () => {
    ctrl.setSpeed(1.0);
    for (let i = 0; i < 4; i++) ctrl.adjust(0.25);
    expect(ctrl.getSpeed()).toBe(2.0);
  });
});

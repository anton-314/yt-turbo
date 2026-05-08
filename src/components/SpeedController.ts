import { KeyboardHandler } from '../lib/keyboard';
import { settingsItem } from '../lib/storage';
import { VideoController } from '../lib/video';
import { SpeedOverlay } from './SpeedOverlay';

export class SpeedController {
  private readonly videoCtrl: VideoController;
  private readonly overlay: SpeedOverlay;
  private readonly keyboard: KeyboardHandler;

  constructor(video: HTMLVideoElement, player: HTMLElement) {
    this.videoCtrl = new VideoController(video);
    this.overlay = new SpeedOverlay(player, {
      onSpeedUp: () => this.changeSpeed(1),
      onSpeedDown: () => this.changeSpeed(-1),
      onReset: () => this.resetSpeed(),
    });
    this.keyboard = new KeyboardHandler(
      { speedUp: '>', speedDown: '<', reset: 'r' },
      {
        onSpeedUp: () => this.changeSpeed(1),
        onSpeedDown: () => this.changeSpeed(-1),
        onReset: () => this.resetSpeed(),
      },
    );
  }

  async init(): Promise<void> {
    const settings = await settingsItem.getValue();
    if (settings.rememberSpeed) {
      const restored = this.videoCtrl.setSpeed(settings.speed);
      this.overlay.update(restored);
    }
    this.keyboard.attach();
  }

  destroy(): void {
    this.keyboard.detach();
    this.overlay.destroy();
  }

  private changeSpeed(direction: 1 | -1): void {
    void settingsItem.getValue().then((settings) => {
      const newSpeed = this.videoCtrl.adjust(direction * settings.step);
      this.overlay.update(newSpeed);
      void settingsItem.setValue({ ...settings, speed: newSpeed });
    });
  }

  private resetSpeed(): void {
    const newSpeed = this.videoCtrl.reset();
    this.overlay.update(newSpeed);
    void settingsItem.getValue().then((settings) => {
      void settingsItem.setValue({ ...settings, speed: newSpeed });
    });
  }
}

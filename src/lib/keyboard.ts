import type { ShortcutConfig } from '../types';

export interface KeyboardCallbacks {
  onSpeedUp: () => void;
  onSpeedDown: () => void;
  onReset: () => void;
}

const TYPING_TARGETS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export class KeyboardHandler {
  private listener: ((e: KeyboardEvent) => void) | null = null;

  constructor(
    private readonly shortcuts: ShortcutConfig,
    private readonly callbacks: KeyboardCallbacks,
  ) {}

  attach(): void {
    this.listener = (e) => this.handle(e);
    document.addEventListener('keydown', this.listener);
  }

  detach(): void {
    if (this.listener) {
      document.removeEventListener('keydown', this.listener);
      this.listener = null;
    }
  }

  private handle(e: KeyboardEvent): void {
    if (this.isTyping(e)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    switch (e.key) {
      case this.shortcuts.speedUp:
        e.preventDefault();
        this.callbacks.onSpeedUp();
        break;
      case this.shortcuts.speedDown:
        e.preventDefault();
        this.callbacks.onSpeedDown();
        break;
      case this.shortcuts.reset:
        this.callbacks.onReset();
        break;
    }
  }

  private isTyping(e: KeyboardEvent): boolean {
    return (
      e.target instanceof Element &&
      (TYPING_TARGETS.has(e.target.tagName) || (e.target as HTMLElement).isContentEditable)
    );
  }
}

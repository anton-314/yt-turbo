import { describe, beforeEach, afterEach, expect, it, vi } from 'vitest';
import { KeyboardHandler } from '../../src/lib/keyboard';
import type { ShortcutConfig } from '../../src/types';

const defaultShortcuts: ShortcutConfig = {
  speedUp: '>',
  speedDown: '<',
  reset: 'r',
};

function fireKey(key: string, options: Partial<KeyboardEventInit> = {}): void {
  document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...options }));
}

describe('KeyboardHandler', () => {
  const onSpeedUp = vi.fn();
  const onSpeedDown = vi.fn();
  const onReset = vi.fn();
  let handler: KeyboardHandler;

  beforeEach(() => {
    vi.clearAllMocks();
    handler = new KeyboardHandler(defaultShortcuts, { onSpeedUp, onSpeedDown, onReset });
    handler.attach();
  });

  afterEach(() => {
    handler.detach();
  });

  it('calls onSpeedUp when the speedUp key is pressed', () => {
    fireKey('>');
    expect(onSpeedUp).toHaveBeenCalledOnce();
  });

  it('calls onSpeedDown when the speedDown key is pressed', () => {
    fireKey('<');
    expect(onSpeedDown).toHaveBeenCalledOnce();
  });

  it('calls onReset when the reset key is pressed', () => {
    fireKey('r');
    expect(onReset).toHaveBeenCalledOnce();
  });

  it('ignores unrelated keys', () => {
    fireKey('k');
    expect(onSpeedUp).not.toHaveBeenCalled();
    expect(onSpeedDown).not.toHaveBeenCalled();
    expect(onReset).not.toHaveBeenCalled();
  });

  it('ignores shortcuts when a modifier key is held', () => {
    fireKey('>', { ctrlKey: true });
    expect(onSpeedUp).not.toHaveBeenCalled();
  });

  it('does not fire after detach', () => {
    handler.detach();
    fireKey('>');
    expect(onSpeedUp).not.toHaveBeenCalled();
  });

  it('ignores keys dispatched from an input element', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '>', bubbles: true }));
    document.body.removeChild(input);
    expect(onSpeedUp).not.toHaveBeenCalled();
  });
});

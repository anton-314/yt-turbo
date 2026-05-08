import { OVERLAY_HOST_ID } from '../lib/constants';

export interface OverlayCallbacks {
  onSpeedUp: () => void;
  onSpeedDown: () => void;
  onReset: () => void;
}

const STYLES = `
  :host {
    position: absolute;
    bottom: 52px;
    right: 12px;
    z-index: 2147483647;
    pointer-events: none;
  }

  .panel {
    display: flex;
    align-items: center;
    gap: 2px;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(4px);
    border-radius: 6px;
    padding: 4px 6px;
    font-family: 'YouTube Noto', Roboto, Arial, sans-serif;
    font-size: 13px;
    color: #fff;
    opacity: 0.5;
    transition: opacity 0.15s ease;
    pointer-events: auto;
    user-select: none;
  }

  .panel:hover {
    opacity: 1;
  }

  button {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 15px;
    line-height: 1;
    padding: 2px 5px;
    border-radius: 3px;
    transition: background 0.1s;
  }

  button:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .speed {
    min-width: 44px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    letter-spacing: 0.02em;
    cursor: default;
  }

  .speed[title] {
    cursor: help;
  }
`;

export class SpeedOverlay {
  private readonly host: HTMLElement;
  private readonly shadow: ShadowRoot;
  private speedEl: HTMLElement | null = null;

  constructor(
    private readonly container: HTMLElement,
    private readonly callbacks: OverlayCallbacks,
  ) {
    this.host = document.createElement('div');
    this.host.id = OVERLAY_HOST_ID;
    this.shadow = this.host.attachShadow({ mode: 'closed' });
    this.render();
    container.appendChild(this.host);
  }

  update(speed: number): void {
    if (this.speedEl) {
      this.speedEl.textContent = `${speed.toFixed(2)}×`;
    }
  }

  destroy(): void {
    this.host.remove();
  }

  private render(): void {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(STYLES);
    this.shadow.adoptedStyleSheets = [sheet];

    const panel = document.createElement('div');
    panel.className = 'panel';

    const decrease = this.makeButton('−', 'Speed down (<)', this.callbacks.onSpeedDown);
    const speedEl = document.createElement('span');
    speedEl.className = 'speed';
    speedEl.title = 'Click to reset';
    speedEl.textContent = '1.00×';
    speedEl.addEventListener('click', this.callbacks.onReset);
    const increase = this.makeButton('+', 'Speed up (>)', this.callbacks.onSpeedUp);

    panel.append(decrease, speedEl, increase);
    this.shadow.appendChild(panel);
    this.speedEl = speedEl;
  }

  private makeButton(label: string, title: string, handler: () => void): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.title = title;
    btn.setAttribute('aria-label', title);
    btn.addEventListener('click', handler);
    return btn;
  }
}

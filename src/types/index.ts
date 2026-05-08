export interface Settings {
  speed: number;
  step: number;
  rememberSpeed: boolean;
  showOverlay: boolean;
  shortcuts: ShortcutConfig;
}

export interface ShortcutConfig {
  speedUp: string;
  speedDown: string;
  reset: string;
}

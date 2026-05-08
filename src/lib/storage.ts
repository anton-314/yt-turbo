import type { Settings } from '../types';
import { DEFAULT_SETTINGS } from './constants';

export const settingsItem = storage.defineItem<Settings>('local:settings', {
  defaultValue: DEFAULT_SETTINGS,
});

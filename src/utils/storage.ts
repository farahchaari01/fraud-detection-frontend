import { Settings } from '../types';

const SETTINGS_KEY = 'fraud_detection_settings';

const defaultSettings: Settings = {
  detectApiUrl: '',
  ecommerceApiUrl: '',
  creditCardApiUrl: '',
  openRouterApiKey: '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',
  openRouterModel: 'meta-llama/llama-3.3-70b-instruct:free', // A CHANGEEERRRRRRRRRRRRRRRRRRRRRRRR !!!!!!!!!!!!!! //
};

export function loadSettings(): Settings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
  return defaultSettings;
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

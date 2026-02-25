import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { Settings, Theme, Language } from '../../shared/types';

const SETTINGS_KEY = 'app_settings';

const defaultSettings: Settings = {
  theme: 'light',
  language: 'en',
  pageSize: 10,
};

const loadSettings = (): Settings => {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) return { ...defaultSettings, ...JSON.parse(saved) };
  } catch {
    // ignore
  }
  return defaultSettings;
};

const saveSettings = (settings: Settings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: loadSettings(),
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      saveSettings(state as Settings);
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
      saveSettings(state as Settings);
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
      saveSettings(state as Settings);
    },
    resetSettings: () => {
      const settings = { ...defaultSettings };
      saveSettings(settings);
      return settings;
    },
  },
});

export const { setTheme, setLanguage, setPageSize, resetSettings } = settingsSlice.actions;

export const selectSettings = (state: RootState) => state.settings;
export const selectTheme = (state: RootState) => state.settings.theme;
export const selectLanguage = (state: RootState) => state.settings.language;
export const selectPageSize = (state: RootState) => state.settings.pageSize;

export default settingsSlice.reducer;

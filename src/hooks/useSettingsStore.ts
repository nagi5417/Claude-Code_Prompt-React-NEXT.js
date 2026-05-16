'use client';

import { create } from 'zustand';

export type FontSize = 'small' | 'medium' | 'large';

interface SettingsState {
  darkMode: boolean;
  fontSize: FontSize;
  sidebarCollapsed: boolean;
  notifications: boolean;
  notifyHour: number;
  notifyMinute: number;
  setDarkMode: (v: boolean) => void;
  toggleDarkMode: () => void;
  setFontSize: (v: FontSize) => void;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
  setNotifications: (v: boolean) => void;
  setNotifyHour: (h: number) => void;
  setNotifyMinute: (m: number) => void;
}

function loadBoolean(key: string, fallback: boolean): boolean {
  if (typeof window === 'undefined') return fallback;
  const saved = localStorage.getItem(key);
  return saved !== null ? saved === 'true' : fallback;
}

function loadString<T extends string>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  return (localStorage.getItem(key) as T) || fallback;
}

function loadNumber(key: string, fallback: number): number {
  if (typeof window === 'undefined') return fallback;
  const saved = localStorage.getItem(key);
  return saved ? parseInt(saved, 10) : fallback;
}

const fontSizeMap: Record<FontSize, number> = {
  small: 14,
  medium: 16,
  large: 18,
};

function applyDarkMode(dark: boolean) {
  if (typeof window === 'undefined') return;
  if (dark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem('kokoro-dark-mode', dark ? 'true' : 'false');
}

function applyFontSize(size: FontSize) {
  if (typeof window === 'undefined') return;
  document.documentElement.style.setProperty('--font-size', `${fontSizeMap[size]}px`);
  localStorage.setItem('kokoro-font-size', size);
}

export const useSettingsStore = create<SettingsState>((set) => {
  const initialDark = loadBoolean('kokoro-dark-mode', false);
  const initialFontSize = loadString<FontSize>('kokoro-font-size', 'medium');
  const initialSidebarCollapsed = loadBoolean('kokoro-sidebar-collapsed', false);
  const initialNotifications = loadBoolean('kokoro-notifications', true);
  const initialNotifyHour = loadNumber('kokoro-notify-hour', 21);
  const initialNotifyMinute = loadNumber('kokoro-notify-minute', 0);

  applyDarkMode(initialDark);
  applyFontSize(initialFontSize);

  return {
    darkMode: initialDark,
    fontSize: initialFontSize,
    sidebarCollapsed: initialSidebarCollapsed,
    notifications: initialNotifications,
    notifyHour: initialNotifyHour,
    notifyMinute: initialNotifyMinute,

    setDarkMode: (v) => {
      applyDarkMode(v);
      set({ darkMode: v });
    },

    toggleDarkMode: () => {
      set((state) => {
        const next = !state.darkMode;
        applyDarkMode(next);
        return { darkMode: next };
      });
    },

    setFontSize: (v) => {
      applyFontSize(v);
      set({ fontSize: v });
    },

    setSidebarCollapsed: (v) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('kokoro-sidebar-collapsed', v ? 'true' : 'false');
      }
      set({ sidebarCollapsed: v });
    },

    toggleSidebar: () => {
      set((state) => {
        const next = !state.sidebarCollapsed;
        if (typeof window !== 'undefined') {
          localStorage.setItem('kokoro-sidebar-collapsed', next ? 'true' : 'false');
        }
        return { sidebarCollapsed: next };
      });
    },

    setNotifications: (v) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('kokoro-notifications', v ? 'true' : 'false');
      }
      set({ notifications: v });
    },

    setNotifyHour: (h) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('kokoro-notify-hour', String(h));
      }
      set({ notifyHour: h });
    },

    setNotifyMinute: (m) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('kokoro-notify-minute', String(m));
      }
      set({ notifyMinute: m });
    },
  };
});

import { StorageRepository } from './StorageRepository.js';

export const THEMES = Object.freeze({
    DARK: 'dark',
    LIGHT: 'light',
});

export class ThemeManager {
    static #storage = new StorageRepository('superapp-theme', THEMES.DARK);

    static getInitialTheme() {
        try {
            const saved = window.localStorage.getItem('superapp-theme');
            return saved === THEMES.LIGHT || saved === THEMES.DARK ? saved : THEMES.DARK;
        } catch {
            return THEMES.DARK;
        }
    }

    static apply(theme) {
        if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', theme);
        }
        try {
            window.localStorage.setItem('superapp-theme', theme);
        } catch {
            // Ignore storage errors
        }
    }

    static getNextTheme(currentTheme) {
        return currentTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    }
}
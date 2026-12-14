import { useState, useEffect, useCallback } from 'react';
import { ThemeManager } from '../services/ThemeManager.js';

export function useTheme() {
    const [theme, setTheme] = useState(() => ThemeManager.getInitialTheme());

    useEffect(() => {
        ThemeManager.apply(theme);
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => ThemeManager.getNextTheme(prev));
    }, []);

    return { theme, toggleTheme };
}
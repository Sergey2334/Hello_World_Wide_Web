import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { CELEBRATION_CONFIG } from '../config/celebrationConfig';

const CelebrationContext = createContext(null);

export function CelebrationProvider({ children }) {
    const [celebration, setCelebration] = useState(null);
    const timerRef = useRef(null);

    const celebrate = useCallback((message = CELEBRATION_CONFIG.DEFAULT_MESSAGE) => {
        // Clear any existing timer if triggered again quickly
        if (timerRef.current) clearTimeout(timerRef.current);

        setCelebration({ id: crypto.randomUUID(), message });

        timerRef.current = setTimeout(() => {
            setCelebration(null);
        }, CELEBRATION_CONFIG.DISPLAY_DURATION_MS);
    }, []);

    const dismissCelebration = useCallback(() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setCelebration(null);
    }, []);

    return (
        <CelebrationContext.Provider value={{ celebration, celebrate, dismissCelebration }}>
            {children}
        </CelebrationContext.Provider>
    );
}

export function useCelebration() {
    const context = useContext(CelebrationContext);
    if (!context) {
        throw new Error('useCelebration must be used inside a CelebrationProvider');
    }
    return context;
}
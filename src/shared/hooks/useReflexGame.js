import { useState, useRef, useEffect } from 'react';

export function useReflexGame() {
    // Game states: 'idle' | 'waiting' | 'ready' | 'too-soon' | 'result'
    const [status, setStatus] = useState('idle');
    const [reactionTime, setReactionTime] = useState(null);
    const [bestTime, setBestTime] = useState(() => {
        const saved = localStorage.getItem('reflex-best-ms');
        return saved ? Number(saved) : null;
    });
    const [history, setHistory] = useState([]);

    const timerRef = useRef(null);
    const startTimeRef = useRef(null);

    // Clean up any pending timeout if the user switches tabs mid-game!
    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    const startRound = () => {
        clearTimeout(timerRef.current);
        setStatus('waiting');
        setReactionTime(null);

        // Random delay between 1.5s and 4.2s
        const randomDelay = Math.floor(Math.random() * 2700) + 1500;

        timerRef.current = setTimeout(() => {
            startTimeRef.current = performance.now();
            setStatus('ready');
        }, randomDelay);
    };

    const handleStageClick = () => {
        if (status === 'idle' || status === 'result' || status === 'too-soon') {
            startRound();
            return;
        }

        if (status === 'waiting') {
            // Clicked before the signal turned green!
            clearTimeout(timerRef.current);
            setStatus('too-soon');
            return;
        }

        if (status === 'ready') {
            const elapsed = Math.round(performance.now() - startTimeRef.current);
            setReactionTime(elapsed);
            setStatus('result');
            setHistory((prev) => [elapsed, ...prev].slice(0, 5));

            if (!bestTime || elapsed < bestTime) {
                setBestTime(elapsed);
                localStorage.setItem('reflex-best-ms', String(elapsed));
            }
        }
    };

    const resetStats = (e) => {
        e.stopPropagation();
        clearTimeout(timerRef.current);
        setStatus('idle');
        setReactionTime(null);
        setBestTime(null);
        setHistory([]);
        localStorage.removeItem('reflex-best-ms');
    };

    return {
        status,
        reactionTime,
        bestTime,
        history,
        handleStageClick,
        resetStats,
    };
}
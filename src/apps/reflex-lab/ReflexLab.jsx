import { motion } from 'framer-motion';
import { Zap, RotateCcw, Trophy, AlertTriangle, Play } from 'lucide-react';
import { useReflexGame } from '../../shared/hooks/useReflexGame';

const STAGE_CONFIG = {
    idle: {
        bg: 'var(--surface-elevated)',
        border: 'var(--border)',
        glow: 'none',
        title: 'Reflex Lab',
        subtitle: 'Click anywhere in the arena to test your neural reaction speed.',
        icon: Zap,
        iconColor: 'var(--accent-bright)',
    },
    waiting: {
        bg: 'rgba(239, 68, 68, 0.14)',
        border: 'rgba(239, 68, 68, 0.5)',
        glow: '0 0 28px rgba(239, 68, 68, 0.2)',
        title: 'Wait for Green...',
        subtitle: 'Steady... do not click until the arena flashes emerald!',
        icon: Zap,
        iconColor: '#f87171',
    },
    ready: {
        bg: 'rgba(16, 185, 129, 0.22)',
        border: '#10b981',
        glow: '0 0 36px rgba(16, 185, 129, 0.45)',
        title: 'CLICK NOW!',
        subtitle: 'Strike immediately!',
        icon: Zap,
        iconColor: '#34d399',
    },
    'too-soon': {
        bg: 'rgba(245, 158, 11, 0.16)',
        border: 'rgba(245, 158, 11, 0.55)',
        glow: '0 0 24px rgba(245, 158, 11, 0.2)',
        title: 'Too Soon!',
        subtitle: 'You jumped the signal. Click to try again.',
        icon: AlertTriangle,
        iconColor: '#fbbf24',
    },
    result: {
        bg: 'var(--accent-bg)',
        border: 'var(--accent-border)',
        glow: 'var(--accent-glow)',
        title: null, // Rendered dynamically with ms score
        subtitle: 'Click anywhere to run another round.',
        icon: Play,
        iconColor: 'var(--accent-bright)',
    },
};

export function ReflexLab() {
    const { status, reactionTime, bestTime, history, handleStageClick, resetStats } =
        useReflexGame();

    const current = STAGE_CONFIG[status];
    const StageIcon = current.icon;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Top Telemetry Bar */}
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 14px',
                            borderRadius: '10px',
                            background: 'var(--surface-elevated)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-h)',
                            fontSize: '14px',
                            fontWeight: '600',
                        }}
                    >
                        <Trophy size={16} color="#fbbf24" />
                        <span>Best: {bestTime ? `${bestTime} ms` : '—'}</span>
                    </div>

                    {history.length > 0 && (
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            {history.map((ms, idx) => (
                                <span
                                    key={idx}
                                    style={{
                                        fontFamily: 'var(--mono)',
                                        fontSize: '12px',
                                        padding: '4px 8px',
                                        borderRadius: '6px',
                                        background: 'var(--code-bg)',
                                        border: '1px solid var(--border)',
                                        color: idx === 0 ? 'var(--accent-bright)' : 'var(--text)',
                                    }}
                                >
                  {ms}ms
                </span>
                            ))}
                        </div>
                    )}
                </div>

                {bestTime && (
                    <button type="button" className="btn-ghost" onClick={resetStats}>
                        <RotateCcw size={15} />
                        Reset Record
                    </button>
                )}
            </div>

            {/* Main Clickable Reflex Arena */}
            <motion.div
                onMouseDown={handleStageClick}
                whileTap={{ scale: 0.992 }}
                style={{
                    userSelect: 'none',
                    cursor: 'pointer',
                    minHeight: '320px',
                    borderRadius: '16px',
                    background: current.bg,
                    border: `2px solid ${current.border}`,
                    boxShadow: current.glow,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '32px',
                    gap: '14px',
                    transition: 'background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease',
                }}
            >
                <motion.div
                    key={status}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '16px',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <StageIcon size={30} color={current.iconColor} />
                </motion.div>

                <h1 style={{ fontSize: '42px', fontFamily: status === 'result' ? 'var(--mono)' : 'inherit' }}>
                    {status === 'result' ? `${reactionTime} ms` : current.title}
                </h1>

                <p style={{ fontSize: '16px', maxWidth: '420px' }}>{current.subtitle}</p>
            </motion.div>
        </div>
    );
}
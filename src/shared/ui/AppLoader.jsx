import { motion } from 'framer-motion';

export function AppLoader({ label = 'Loading module...' }) {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '320px',
                gap: '18px',
            }}
        >
            {/* Dual-Ring Glowing Orbital Spinner */}
            <div
                style={{
                    position: 'relative',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {/* Outer Spinning Purple Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '50%',
                        border: '3px solid var(--border)',
                        borderTopColor: 'var(--accent-bright)',
                        boxShadow: 'var(--accent-glow)',
                    }}
                />

                {/* Inner Counter-Spinning Ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                    style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: '2.5px solid transparent',
                        borderBottomColor: 'var(--accent)',
                    }}
                />
            </div>

            {/* Subtle Pulsing Label */}
            <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '13px',
                    fontWeight: '500',
                    letterSpacing: '0.04em',
                    color: 'var(--accent-bright)',
                }}
            >
                {label}
            </motion.span>
        </div>
    );
}
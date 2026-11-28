import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCelebration } from '../../../shared/context/CelebrationContext';
import { CuteCreature } from '../../../shared/ui/CuteCreature'; // <-- Adjust path to wherever CuteCreature lives!

export function ByteCornerOverlay() {
    const { celebration, dismissCelebration } = useCelebration();

    return (
        <AnimatePresence>
            {celebration && (
                <motion.div
                    key={celebration.id}
                    initial={{ opacity: 0, x: 120, y: 80, scale: 0.7 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 120, y: 80, scale: 0.7 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    style={{
                        position: 'fixed',
                        bottom: '24px',
                        right: '24px',
                        zIndex: 50,
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '8px',
                        pointerEvents: 'auto',
                    }}
                >
                    {/* Speech Bubble */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        style={{
                            position: 'relative',
                            maxWidth: '240px',
                            padding: '14px 32px 14px 16px',
                            background: 'var(--surface-solid)',
                            backdropFilter: 'blur(16px)',
                            border: '1.5px solid var(--accent-border)',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow), var(--accent-glow)',
                            color: 'var(--text-h)',
                            fontSize: '14px',
                            fontWeight: 500,
                            marginBottom: '36px',
                        }}
                    >
                        <span>{celebration.message}</span>

                        <button
                            type="button"
                            onClick={dismissCelebration}
                            aria-label="Dismiss message"
                            style={{
                                position: 'absolute',
                                top: '8px',
                                right: '8px',
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--text)',
                                cursor: 'pointer',
                                padding: '2px',
                                display: 'flex',
                            }}
                        >
                            <X size={14} />
                        </button>
                    </motion.div>

                    {/* Byte Peeking from Bottom-Right Corner */}
                    <CuteCreature forceHappy={true} onPet={dismissCelebration} />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
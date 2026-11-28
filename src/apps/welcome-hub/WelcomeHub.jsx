import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Rocket, Code2 } from 'lucide-react';
import { CuteCreature } from '../../shared/ui/CuteCreature.jsx';

const GREETINGS = [
    'Beep boop! Welcome back, Architect! 👋',
    'Move your mouse around—I am watching! 👀',
    'Click the tabs above to launch a mini-app! 🚀',
    'Clean code + modular folders = happiness! ✨',
    'Hehe, that tickles! Keep building cool stuff! 💜',
];

export function WelcomeHub() {
    const [speechIndex, setSpeechIndex] = useState(0);
    const [petsCount, setPetsCount] = useState(0);

    const handlePetCreature = () => {
        setPetsCount((c) => c + 1);
        setSpeechIndex((prev) => (prev + 1) % GREETINGS.length);
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '32px 16px',
                gap: '22px',
                minHeight: '380px',
            }}
        >
            {/* Animated Speech Bubble */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={speechIndex}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    style={{
                        padding: '10px 18px',
                        borderRadius: '999px',
                        background: 'var(--accent-bg)',
                        border: '1px solid var(--accent-border)',
                        color: 'var(--accent-bright)',
                        fontSize: '14px',
                        fontWeight: '600',
                        boxShadow: 'var(--accent-glow)',
                    }}
                >
                    {GREETINGS[speechIndex]}
                </motion.div>
            </AnimatePresence>

            {/* Cute Interactive Creature Mascot */}
            <CuteCreature onPet={handlePetCreature} />

            {/* Hero Title & Subtitle */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '520px' }}>
                <h1 style={{ fontSize: '38px', letterSpacing: '-0.03em' }}>
                    Welcome to Your <span style={{ color: 'var(--accent-bright)' }}>Super-App</span>
                </h1>
                <p style={{ fontSize: '16px', color: 'var(--text)' }}>
                    Meet <strong>Byte</strong>, your workspace companion. Pick any mini-project from the
                    floating dock above—or click Byte to say hello!
                </p>
            </div>

            {/* Quick Feature Pills */}
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '12px',
                    marginTop: '6px',
                }}
            >
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 14px',
                        borderRadius: '10px',
                        background: 'var(--surface-elevated)',
                        border: '1px solid var(--border)',
                        fontSize: '13px',
                        color: 'var(--text-h)',
                    }}
                >
                    <Rocket size={15} color="var(--accent-bright)" />
                    <span>Lazy-Loaded Modules</span>
                </div>

                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 14px',
                        borderRadius: '10px',
                        background: 'var(--surface-elevated)',
                        border: '1px solid var(--border)',
                        fontSize: '13px',
                        color: 'var(--text-h)',
                    }}
                >
                    <Code2 size={15} color="var(--accent-bright)" />
                    <span>Plugin Registry Architecture</span>
                </div>

                {petsCount > 0 && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 14px',
                            borderRadius: '10px',
                            background: 'var(--accent-bg)',
                            border: '1px solid var(--accent-border)',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: 'var(--accent-bright)',
                        }}
                    >
                        <Sparkles size={15} />
                        <span>Byte Pets: {petsCount}</span>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
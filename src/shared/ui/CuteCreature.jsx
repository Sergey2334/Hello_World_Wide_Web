import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function CuteCreature({ onPet, forceHappy = false }) {
    const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
    const [isHappy, setIsHappy] = useState(false);

    // Combine click-happiness with external celebration happiness!
    const happy = isHappy || forceHappy;

    useEffect(() => {
        const handleMouseMove = (e) => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const deltaX = ((e.clientX - centerX) / centerX) * 6;
            const deltaY = ((e.clientY - centerY) / centerY) * 5;
            setEyeOffset({ x: deltaX, y: deltaY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleClick = () => {
        setIsHappy(true);
        onPet?.();
        setTimeout(() => setIsHappy(false), 900);
    };

    return (
        <motion.div
            onClick={handleClick}
            whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
            whileTap={{ scale: 0.92 }}
            animate={
                happy
                    ? { y: [0, -18, 0, -10, 0], rotate: [0, -6, 6, 0] }
                    : { y: [0, -8, 0] }
            }
            transition={
                happy
                    ? { duration: 0.6, ease: 'easeOut' }
                    : { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
            }
            title="Click me to say hi!"
            style={{
                position: 'relative',
                width: '140px',
                height: '140px',
                cursor: 'pointer',
                userSelect: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {/* Ambient Purple Aura Behind Creature */}
            <div
                style={{
                    position: 'absolute',
                    inset: '10px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, var(--accent) 0%, transparent 72%)',
                    opacity: happy ? 0.55 : 0.3,
                    filter: 'blur(14px)',
                    transition: 'opacity 0.3s ease',
                }}
            />

            {/* Cute SVG Cyber-Sprite ("Byte") */}
            <svg width="130" height="130" viewBox="0 0 130 130" fill="none">
                {/* Glowing Antenna */}
                <line
                    x1="65"
                    y1="26"
                    x2="65"
                    y2="12"
                    stroke="var(--accent-bright)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
                <motion.circle
                    cx="65"
                    cy="10"
                    r="6"
                    fill={happy ? '#34d399' : 'var(--accent-bright)'}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                />

                {/* Little Cute Ears */}
                <circle cx="26" cy="52" r="12" fill="var(--accent)" />
                <circle cx="104" cy="52" r="12" fill="var(--accent)" />

                {/* Soft Rounded Body */}
                <rect
                    x="23"
                    y="28"
                    width="84"
                    height="78"
                    rx="38"
                    fill="url(#spriteGrad)"
                    stroke="var(--accent-bright)"
                    strokeWidth="2.5"
                />

                {/* Glossy Dark Visor Screen */}
                <rect
                    x="33"
                    y="44"
                    width="64"
                    height="40"
                    rx="20"
                    fill="#0f1117"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                />

                {/* Rosy Cheeks */}
                <ellipse cx="42" cy="73" rx="5" ry="3" fill="#f472b6" opacity={happy ? 0.9 : 0.45} />
                <ellipse cx="88" cy="73" rx="5" ry="3" fill="#f472b6" opacity={happy ? 0.9 : 0.45} />

                {/* Cursor-Tracking Eyes */}
                <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
                    {happy ? (
                        <>
                            {/* Happy Curved Eyes (^ ^) */}
                            <path
                                d="M45 62 Q50 54 55 62"
                                stroke="#34d399"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                fill="none"
                            />
                            <path
                                d="M75 62 Q80 54 85 62"
                                stroke="#34d399"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                fill="none"
                            />
                        </>
                    ) : (
                        <>
                            {/* Glowing Eyes */}
                            <circle cx="50" cy="60" r="6.5" fill="var(--accent-bright)" />
                            <circle cx="80" cy="60" r="6.5" fill="var(--accent-bright)" />
                            {/* Eye Sparkles */}
                            <circle cx="52" cy="58" r="2.2" fill="#ffffff" />
                            <circle cx="82" cy="58" r="2.2" fill="#ffffff" />
                        </>
                    )}
                </g>

                {/* Cute Smile */}
                <path
                    d={happy ? 'M58 72 Q65 81 72 72' : 'M60 72 Q65 76 70 72'}
                    stroke="#ffffff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                />

                {/* Little Floating Paws */}
                <ellipse cx="36" cy="110" rx="10" ry="6" fill="var(--accent-bright)" opacity="0.85" />
                <ellipse cx="94" cy="110" rx="10" ry="6" fill="var(--accent-bright)" opacity="0.85" />

                <defs>
                    <linearGradient id="spriteGrad" x1="23" y1="28" x2="107" y2="106" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#7e22ce" />
                        <stop offset="100%" stopColor="#3b0764" />
                    </linearGradient>
                </defs>
            </svg>
        </motion.div>
    );
}
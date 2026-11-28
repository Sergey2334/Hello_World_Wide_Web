import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export function TopSwitcherBar({ apps, activeAppId, onSelectApp, theme, onToggleTheme }) {
    const [hoveredAppId, setHoveredAppId] = useState(null);
    const isLight = theme === 'light';

    return (
        <header
            style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
            }}
        >
            <nav
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 16px',
                    background: 'var(--surface)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow)',
                    maxWidth: '100%',
                    overflowX: 'auto',
                    transition: 'background 0.25s ease, border-color 0.25s ease',
                }}
            >
                {/* App Switcher Tiles */}
                {apps.map((app) => {
                    const Icon = app.icon;
                    const isActive = app.id === activeAppId;
                    const isHovered = app.id === hoveredAppId;

                    return (
                        <motion.button
                            key={app.id}
                            onClick={() => onSelectApp(app.id)}
                            onHoverStart={() => setHoveredAppId(app.id)}
                            onHoverEnd={() => setHoveredAppId(null)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                            style={{
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                padding: '12px 20px',
                                minWidth: '96px',
                                background: 'transparent',
                                border: 'none',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                color: isActive || isHovered ? 'var(--text-h)' : 'var(--text)',
                                fontWeight: isActive ? '600' : '500',
                                transition: 'color 0.2s ease',
                                zIndex: 1,
                            }}
                        >
                            {/* Subtle Hover Ghost Pill (for inactive tiles) */}
                            {isHovered && !isActive && (
                                <motion.div
                                    layoutId="viteHoverTile"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        borderRadius: 'var(--radius-md)',
                                        background: 'var(--surface-elevated)',
                                        border: '1px solid var(--border)',
                                        zIndex: -2,
                                    }}
                                />
                            )}

                            {/* Active Purple Focus Tile */}
                            {isActive && (
                                <motion.div
                                    layoutId="viteActiveTile"
                                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        borderRadius: 'var(--radius-md)',
                                        background: 'var(--accent-bg)',
                                        border: '1.5px solid var(--accent-border)',
                                        boxShadow: 'var(--accent-glow)',
                                        zIndex: -1,
                                    }}
                                />
                            )}

                            <Icon
                                size={24}
                                color={
                                    isActive
                                        ? 'var(--accent-bright)'
                                        : isHovered
                                            ? 'var(--text-h)'
                                            : 'currentColor'
                                }
                                style={{ transition: 'color 0.2s ease' }}
                            />
                            <span style={{ fontSize: '13px', whiteSpace: 'nowrap' }}>{app.title}</span>
                        </motion.button>
                    );
                })}

                {/* Subtle Vertical Divider */}
                <div
                    style={{
                        width: '1px',
                        height: '38px',
                        background: 'var(--border)',
                        margin: '0 6px',
                    }}
                />

                {/* iPhone-Style Pill Theme Slider with Hover & Tap */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '0 4px',
                    }}
                >
                    <motion.button
                        type="button"
                        role="switch"
                        aria-checked={isLight}
                        aria-label="Toggle Light and Dark Mode"
                        onClick={onToggleTheme}
                        whileHover={{
                            scale: 1.05,
                            borderColor: 'var(--accent-border)',
                            boxShadow: 'var(--accent-glow)',
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                        style={{
                            position: 'relative',
                            width: '68px',
                            height: '34px',
                            padding: '3px',
                            borderRadius: '999px',
                            border: '1px solid var(--border)',
                            background: isLight
                                ? 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)'
                                : 'var(--surface-elevated)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)',
                            transition: 'background 0.3s ease',
                        }}
                    >
                        {/* Background Track Icons */}
                        <span
                            style={{
                                width: '26px',
                                height: '26px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 1,
                                opacity: isLight ? 0.45 : 1,
                                transition: 'opacity 0.2s ease',
                            }}
                        >
              <Moon size={14} color={isLight ? '#6b7280' : 'var(--accent-bright)'} />
            </span>

                        <span
                            style={{
                                width: '26px',
                                height: '26px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 1,
                                opacity: isLight ? 1 : 0.45,
                                transition: 'opacity 0.2s ease',
                            }}
                        >
              <Sun size={15} color={isLight ? '#f59e0b' : '#9ca3af'} />
            </span>

                        {/* Sliding Circular Thumb */}
                        <motion.div
                            animate={{ x: isLight ? 34 : 0 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                            style={{
                                position: 'absolute',
                                top: '3px',
                                left: '3px',
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                background: isLight ? '#ffffff' : 'var(--accent)',
                                boxShadow: isLight
                                    ? '0 2px 6px rgba(0, 0, 0, 0.18)'
                                    : '0 0 12px rgba(170, 59, 255, 0.65)',
                                zIndex: 0,
                            }}
                        />
                    </motion.button>

                    <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text)' }}>
            {isLight ? 'Light' : 'Dark'}
          </span>
                </div>
            </nav>
        </header>
    );
}
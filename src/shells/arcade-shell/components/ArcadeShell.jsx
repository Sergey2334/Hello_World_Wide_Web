import { TopSwitcherBar } from './TopSwitcherBar.jsx';
import { ByteCornerOverlay } from './ByteCornerOverlay.jsx';

export function ArcadeShell({ apps, activeAppId, onSelectApp, theme, onToggleTheme, children }) {
    return (
        <div
            className="arcade-shell"
            style={{
                width: '100%',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '24px',
            }}
        >
            <TopSwitcherBar
                apps={apps}
                activeAppId={activeAppId}
                onSelectApp={onSelectApp}
                theme={theme}
                onToggleTheme={onToggleTheme}
            />

            <main
                className="arcade-shell-main"
                style={{
                    width: '100%',
                    flex: 1,
                    background: 'var(--surface-solid)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '28px',
                    boxShadow: 'var(--shadow)',
                    transition: 'background 0.25s ease, border-color 0.25s ease',
                }}
            >
                {children}
            </main>
            <ByteCornerOverlay />
        </div>
    );
}
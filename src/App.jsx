import { useState, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { APPS_REGISTRY } from './registry/appsRegistry';
import { ArcadeShell } from './shells/arcade-shell/components/ArcadeShell.jsx';
import { useTheme } from './shared/hooks/useTheme';
import { AppLoader } from './shared/ui/AppLoader';
import { CelebrationProvider } from './shared/context/CelebrationContext';

export default function App() {
    const [activeAppId, setActiveAppId] = useState(APPS_REGISTRY[0].id);
    const { theme, toggleTheme } = useTheme();

    const currentApp = APPS_REGISTRY.find((app) => app.id === activeAppId);
    const ActiveAppComponent = currentApp.component;

    return (
        <CelebrationProvider>
            <ArcadeShell
                apps={APPS_REGISTRY}
                activeAppId={activeAppId}
                onSelectApp={setActiveAppId}
                theme={theme}
                onToggleTheme={toggleTheme}
            >
                <Suspense fallback={<AppLoader label={`Loading ${currentApp.title}...`} />}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeAppId}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ActiveAppComponent />
                        </motion.div>
                    </AnimatePresence>
                </Suspense>
            </ArcadeShell>
        </CelebrationProvider>
    );
}
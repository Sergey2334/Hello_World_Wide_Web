import { lazy } from 'react';
import { Home, CheckSquare, Zap, Sparkles, TicTacToe } from 'lucide-react';

export const APPS_REGISTRY = [
    {
        id: 'welcome-hub',
        title: 'Home',
        icon: Home,
        component: lazy(() => import('../apps/welcome-hub/index.jsx')),
    },
    {
        id: 'to-do-list',
        title: 'To-Do List',
        icon: CheckSquare,
        component: lazy(() => import('../apps/to-do-list/index.jsx')),
    },
    {
        id: 'reflex-lab',
        title: 'Reflex Lab',
        icon: Zap,
        component: lazy(() => import('../apps/reflex-lab/index.jsx')),
    },
    {
        id:'tic-tac-toe',
        title:'Tic Tac Toe',
        icon: TicTacToe,
        component: lazy(() => import('../apps/tic-tac-toe/index.jsx')),
    },
    {
        id: 'vite-default',
        title: 'Vite Demo',
        icon: Sparkles,
        component: lazy(() => import('../apps/vite-default-template-app/index.jsx')),
    },
    // {
    //     id: 'my-project',
    //     title: 'My Project',
    //     icon: SomeLucideIcon,
    //     component: lazy(() => import('../apps/my-project/index.jsx')),
    // }
];

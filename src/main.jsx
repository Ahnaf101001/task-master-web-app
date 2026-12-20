import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import './index.css';
import AuthProvider from './context/AuthProvider';
import GameProvider from './context/GameProvider';
import Layout from './components/Layout';
import { GuestsOnly, MembersOnly } from './components/RouteGuards';
import AppSkeleton from './components/AppSkeleton';
import RouteError from './pages/RouteError';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// A tab left open across a deploy asks for page files that no longer exist.
// Reload to pick up the new version, at most once a minute so it cannot loop.
window.addEventListener('vite:preloadError', (event) => {
    try {
        if (Date.now() - Number(sessionStorage.getItem('reloaded-at')) < 60000) return;
        sessionStorage.setItem('reloaded-at', String(Date.now()));
    } catch {
        return;
    }
    event.preventDefault();
    window.location.reload();
});

const ALIASES = {
    '/ranks': '/leader_board',
    '/leaderboard': '/leader_board',
    '/signin': '/sign_in',
    '/signup': '/sign_up',
    '/dashboard': '/dash_board',
    '/inventory': '/orders',
};

const page = (load) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter([
    {
        element: <Layout />,
        hydrateFallbackElement: <AppSkeleton />,
        errorElement: <RouteError />,
        children: [
            {
                // Pathless wrapper: a page that fails keeps the navigation around it.
                errorElement: <RouteError />,
                children: [
                    { path: '/', element: <Home /> },
                    { path: '/events', lazy: page(() => import('./pages/Events')) },
                    { path: '/shop', lazy: page(() => import('./pages/Shop')) },
                    { path: '/leader_board', lazy: page(() => import('./pages/Ranks')) },
                    {
                        element: <GuestsOnly />,
                        children: [
                            { path: '/sign_in', lazy: page(() => import('./pages/SignIn')) },
                            { path: '/sign_up', lazy: page(() => import('./pages/SignUp')) },
                        ],
                    },
                    {
                        element: <MembersOnly />,
                        children: [
                            { path: '/dash_board', lazy: page(() => import('./pages/Dashboard')) },
                            { path: '/tasks', lazy: page(() => import('./pages/Tasks')) },
                            { path: '/task/:id', lazy: page(() => import('./pages/TaskDetails')) },
                            { path: '/challenges', lazy: page(() => import('./pages/Challenges')) },
                            { path: '/shop/:id', lazy: page(() => import('./pages/GearDetails')) },
                            { path: '/orders', lazy: page(() => import('./pages/Inventory')) },
                            { path: '/profile', lazy: page(() => import('./pages/Profile')) },
                            { path: '/update_profile', lazy: page(() => import('./pages/UpdateProfile')) },
                        ],
                    },
                    ...Object.entries(ALIASES).map(([path, to]) => ({ path, element: <Navigate to={to} replace /> })),
                    { path: '*', element: <NotFound /> },
                ],
            },
        ],
    },
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <GameProvider>
                <RouterProvider router={router} />
            </GameProvider>
        </AuthProvider>
    </StrictMode>,
);

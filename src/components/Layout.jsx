import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ErrorBoundary from './ErrorBoundary';
import NavBar from './NavBar';

const Layout = () => {
    const navigating = useNavigation().state !== 'idle';
    return (
        <div className="flex min-h-screen flex-col">
            <a href="#main" className="btn btn-primary sr-only z-50 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
                Skip to content
            </a>
            {navigating && <div className="fixed inset-x-0 top-0 z-50 h-0.5 animate-pulse bg-teal-300" />}
            <ErrorBoundary name="Navigation"><NavBar /></ErrorBoundary>
            <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
                <Outlet />
            </main>
            <footer className="border-t border-white/10 py-8 text-sm text-slate-400">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
                    <p>© {new Date().getFullYear()} Khan Tech</p>
                    <a className="link" href="https://github.com/Ahnaf101001/task-master-web-app" target="_blank" rel="noreferrer">
                        Source on GitHub
                    </a>
                </div>
            </footer>
            <ToastContainer position="bottom-right" autoClose={4000} theme="dark" newestOnTop limit={4} />
            <ScrollRestoration />
        </div>
    );
};

export default Layout;

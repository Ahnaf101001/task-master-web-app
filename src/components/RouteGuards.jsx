import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/contexts';
import { CardSkeletons } from './ui';

const Checking = () => (
    <div>
        <div className="skeleton mb-8 h-12 w-64" />
        <CardSkeletons />
    </div>
);

export const MembersOnly = () => {
    const { user, loading } = useAuth();
    const { pathname, search } = useLocation();
    if (loading) return <Checking />;
    return user ? <Outlet /> : <Navigate to="/sign_in" replace state={{ from: pathname + search }} />;
};

/** Sign-in pages. Redirecting from here, once the session is real, avoids racing it. */
export const GuestsOnly = () => {
    const { user, loading } = useAuth();
    const { state } = useLocation();
    if (loading) return <Checking />;
    return user ? <Navigate to={state?.from ?? '/dash_board'} replace /> : <Outlet />;
};

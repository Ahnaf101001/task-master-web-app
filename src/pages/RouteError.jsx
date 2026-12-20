import { useRouteError } from 'react-router-dom';
import { EmptyState } from '../components/ui';
import { usePageTitle } from '../lib/hooks';

const RouteError = () => {
    const error = useRouteError();
    usePageTitle('Something went wrong');
    console.error(error);
    // After a new deploy, an open tab may ask for a page file that no longer exists.
    const outdated = /dynamically imported module|module script|preload/i.test(error?.message ?? '');
    return (
        <EmptyState
            title={outdated ? 'This page could not load' : 'Something went wrong'}
            action={
                <div className="flex flex-wrap justify-center gap-3">
                    <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
                    <a href="/" className="btn btn-ghost">Go to home</a>
                </div>
            }
        >
            {outdated
                ? 'TaskMaster may have been updated, or you may be offline. Reload to continue.'
                : 'Your progress is safe. Reload the page to continue.'}
        </EmptyState>
    );
};

export default RouteError;

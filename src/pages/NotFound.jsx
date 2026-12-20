import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui';
import { usePageTitle } from '../lib/hooks';

const NotFound = () => {
    usePageTitle('Page not found');
    return (
        <EmptyState title="Page not found" action={<Link to="/" className="btn btn-primary">Go to home</Link>}>
            The address may be mistyped, or the page may have moved.
        </EmptyState>
    );
};

export default NotFound;

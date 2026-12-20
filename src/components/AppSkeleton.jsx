import { CardSkeletons } from './ui';

const AppSkeleton = () => (
    <div>
        <div className="h-16 border-b border-white/10" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="skeleton mb-8 h-12 w-64" />
            <CardSkeletons />
        </div>
    </div>
);

export default AppSkeleton;

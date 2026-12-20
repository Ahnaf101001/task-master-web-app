import { Link } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundary';
import StatsPanel from '../components/StatsPanel';
import { Avatar, EmptyState, LevelBadge } from '../components/ui';
import { useAuth, useGame } from '../context/contexts';
import { usePageTitle } from '../lib/hooks';

const Profile = () => {
    usePageTitle('Profile');
    const { user } = useAuth();
    const { state, level } = useGame();
    const recent = state.log.slice(0, 8);
    return (
        <div className="space-y-8">
            <section className="card flex flex-col items-center gap-6 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
                <Avatar user={user} badge={state.equippedBadge} size="h-28 w-28 text-4xl" />
                <div className="min-w-0 flex-1">
                    <h1 className="heading break-words text-4xl">{user.name}</h1>
                    <p className="mt-2 break-all text-slate-400">{user.email}</p>
                    <p className="mt-3 flex items-center justify-center gap-2 font-semibold text-white sm:justify-start">
                        <LevelBadge level={level.level} /> {level.rank}
                    </p>
                </div>
                <Link to="/update_profile" className="btn btn-ghost">Edit profile</Link>
            </section>
            <ErrorBoundary name="Stats"><StatsPanel /></ErrorBoundary>
            <section aria-labelledby="recent">
                <h2 id="recent" className="heading mb-4 text-2xl">Recent activity</h2>
                {recent.length ? (
                    <ul className="card divide-y divide-white/10">
                        {recent.map((entry) => (
                            <li key={entry.id} className="flex items-center justify-between gap-4 px-5 py-3">
                                <span className="min-w-0">
                                    <span className="block break-words font-medium text-white">{entry.name}</span>
                                    <span className="text-sm text-slate-400">
                                        {new Date(entry.at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                                    </span>
                                </span>
                                <span className="whitespace-nowrap font-semibold text-teal-300">+{entry.xp} XP</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <EmptyState title="No activity yet" action={<Link to="/tasks" className="btn btn-primary">Open tasks</Link>} />
                )}
            </section>
            <p className="text-sm text-slate-500">Progress is saved in this browser and does not sync to other devices.</p>
        </div>
    );
};

export default Profile;

import { Link } from 'react-router-dom';
import BoardCard from '../components/BoardCard';
import ChallengeList from '../components/ChallengeList';
import ErrorBoundary from '../components/ErrorBoundary';
import StatsPanel from '../components/StatsPanel';
import { EmptyState, LevelBadge, PageHeader, ProgressBar } from '../components/ui';
import { useAuth, useGame } from '../context/contexts';
import { getChallenges, isDone } from '../game/engine';
import { usePageTitle } from '../lib/hooks';

const LevelCard = () => {
    const { level } = useGame();
    return (
        <section aria-label="Level" className="card flex flex-col items-center gap-5 p-6 sm:flex-row">
            <LevelBadge level={level.level} size="lg" />
            <div className="w-full flex-1">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="heading text-3xl">{level.rank}</h2>
                    <span className="tabular-nums text-slate-400">{level.into} / {level.needed} XP</span>
                </div>
                <ProgressBar value={level.into} max={level.needed} label="XP to next level" className="h-5" />
                <p className="mt-3 text-slate-400">
                    {level.remaining.toLocaleString()} XP to level {level.level + 1}
                    {level.nextRank && `. Next rank: ${level.nextRank.title} at level ${level.nextRank.level}.`}
                </p>
            </div>
        </section>
    );
};

const UpNext = () => {
    const { state, today } = useGame();
    const open = state.board.filter((item) => !isDone(item, today));
    return (
        <section aria-labelledby="up-next">
            <div className="mb-4 flex items-end justify-between">
                <h2 id="up-next" className="heading text-2xl">Up next</h2>
                <Link to="/tasks" className="link">{open.length > 4 ? `See all ${open.length}` : 'Manage board'}</Link>
            </div>
            {open.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                    {open.slice(0, 4).map((item) => <BoardCard key={item.id} item={item} />)}
                </div>
            ) : (
                <EmptyState
                    title={state.board.length ? 'All done for today' : 'Your board is empty'}
                    action={<Link to="/tasks" className="btn btn-primary">{state.board.length ? 'Add another' : 'Add your first task'}</Link>}
                >
                    {state.board.length ? 'Daily items come back tomorrow.' : 'Pick a workout or write a task to start earning XP.'}
                </EmptyState>
            )}
        </section>
    );
};

const DailyChallenges = () => {
    const { state, today } = useGame();
    return (
        <section aria-labelledby="daily-challenges">
            <div className="mb-4 flex items-end justify-between">
                <h2 id="daily-challenges" className="heading text-2xl">Daily challenges</h2>
                <Link to="/challenges" className="link">See weekly</Link>
            </div>
            <ChallengeList challenges={getChallenges(state, today).daily} />
        </section>
    );
};

const Dashboard = () => {
    usePageTitle('Dashboard');
    const { user } = useAuth();
    return (
        <div className="space-y-8">
            <PageHeader title={`Hi, ${user.name.split(' ')[0]}`} />
            <ErrorBoundary name="Level"><LevelCard /></ErrorBoundary>
            <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
                <ErrorBoundary name="Up next"><UpNext /></ErrorBoundary>
                <ErrorBoundary name="Daily challenges"><DailyChallenges /></ErrorBoundary>
            </div>
            <ErrorBoundary name="Stats"><StatsPanel /></ErrorBoundary>
        </div>
    );
};

export default Dashboard;

import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import BoardCard from '../components/BoardCard';
import { Difficulty, EmptyState, LoadError } from '../components/ui';
import { useGame } from '../context/contexts';
import { useCatalog, usePageTitle } from '../lib/hooks';

const TaskDetails = () => {
    const { id } = useParams();
    const { state, run } = useGame();
    const { status, data, retry } = useCatalog('tasks');
    const workout = data.find((w) => String(w.id) === id);
    usePageTitle(workout?.name ?? 'Workout');

    if (status === 'loading') return <div role="status" aria-label="Loading" className="skeleton mx-auto h-80 max-w-3xl" />;
    if (status === 'error') return <LoadError what="this workout" onRetry={retry} />;
    if (!workout) {
        return <EmptyState title="Workout not found" action={<Link to="/tasks" className="btn btn-primary">Browse workouts</Link>} />;
    }

    const item = state.board.find((i) => i.catalogId === workout.id);
    const facts = [['Type', workout.type], ['Duration', workout.duration], ['Sets', workout.sets], ['Reward', `${workout.Exp} XP`]];

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <Link to="/tasks" className="link">Back to tasks</Link>
            <article className="card p-6 sm:p-8">
                <Difficulty value={workout.difficulty} />
                <h1 className="heading mt-3 text-5xl">{workout.name}</h1>
                <p className="my-6 text-lg text-slate-300">{workout.description}</p>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {facts.map(([label, value]) => (
                        <div key={label} className="rounded-xl bg-slate-950/50 p-3">
                            <dt className="text-sm text-slate-400">{label}</dt>
                            <dd className="font-semibold text-white">{value}</dd>
                        </div>
                    ))}
                </dl>
                {!item && (
                    <button
                        type="button"
                        className="btn btn-primary mt-6 w-full sm:w-auto"
                        onClick={() => run('addWorkout', { workout }) && toast.success(`${workout.name} added to your board.`)}
                    >
                        Add to board
                    </button>
                )}
            </article>
            {item && <BoardCard item={item} />}
        </div>
    );
};

export default TaskDetails;

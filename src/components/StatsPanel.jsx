import PropTypes from 'prop-types';
import { useGame } from '../context/contexts';
import { weekdayLabel } from '../game/dates';
import { getStats } from '../game/engine';
import { ProgressBar } from './ui';

const Stat = ({ label, value }) => (
    <div className="rounded-xl bg-slate-950/50 p-4">
        <dt className="text-sm text-slate-400">{label}</dt>
        <dd className="heading mt-1 text-3xl tabular-nums">{value.toLocaleString()}</dd>
    </div>
);
Stat.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.number.isRequired };

const StatsPanel = () => {
    const { state, today, streak } = useGame();
    const { week, categories } = getStats(state, today);
    const peak = Math.max(1, ...week.map((d) => d.xp));
    const { completed, workouts } = state.totals;

    return (
        <section aria-labelledby="stats" className="card p-5 sm:p-6">
            <h2 id="stats" className="heading mb-5 text-2xl">Progress and stats</h2>
            <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
                <Stat label="Total XP" value={state.xp} />
                <Stat label="Workouts done" value={workouts} />
                <Stat label="Tasks done" value={completed - workouts} />
                <Stat label="Current streak" value={streak} />
                <Stat label="Best streak" value={state.streak.best} />
            </dl>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                    <h3 className="mb-4 font-semibold text-white">XP from completions, last 7 days</h3>
                    <ol className="flex h-44 gap-2">
                        {week.map((d) => (
                            <li key={d.day} className="flex flex-1 flex-col items-center gap-1 text-xs text-slate-400">
                                <span className="tabular-nums text-slate-200">{d.xp || ''}</span>
                                <span className="flex w-full flex-1 items-end">
                                    <span
                                        className={`w-full rounded-t transition-[height] duration-500 ${d.xp ? 'bg-teal-400' : 'bg-slate-700'}`}
                                        style={{ height: d.xp ? `${Math.max(6, (d.xp / peak) * 100)}%` : '2px' }}
                                    />
                                </span>
                                <span className={d.day === today ? 'font-semibold text-teal-300' : ''}>{weekdayLabel(d.day)}</span>
                                <span className="sr-only">{d.xp} XP</span>
                            </li>
                        ))}
                    </ol>
                </div>
                <div>
                    <h3 className="mb-4 font-semibold text-white">Completions by category</h3>
                    {categories.length ? (
                        <ul className="space-y-3">
                            {categories.slice(0, 6).map((c) => (
                                <li key={c.name}>
                                    <div className="mb-1 flex justify-between text-sm">
                                        <span>{c.name}</span><span className="tabular-nums text-slate-400">{c.count}</span>
                                    </div>
                                    <ProgressBar value={c.count} max={categories[0].count} label={`${c.name} completions`} className="h-2" />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-slate-400">Complete something to see your breakdown.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default StatsPanel;

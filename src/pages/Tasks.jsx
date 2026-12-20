import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import BoardCard from '../components/BoardCard';
import Modal from '../components/Modal';
import TaskFormModal from '../components/TaskFormModal';
import { CardSkeletons, Difficulty, EmptyState, LoadError, PageHeader, Tabs } from '../components/ui';
import { useGame } from '../context/contexts';
import { DIFFICULTIES } from '../game/catalog';
import { isDone } from '../game/engine';
import { useCatalog, usePageTitle } from '../lib/hooks';

const NO_FILTERS = { search: '', category: '', difficulty: '', status: '' };

const matches = (item, filters) =>
    item.name.toLowerCase().includes(filters.search.trim().toLowerCase()) &&
    (!filters.category || item.category === filters.category) &&
    (!filters.difficulty || item.difficulty === filters.difficulty);

const Filters = ({ filters, onChange, categories, withStatus }) => {
    const set = (name) => (event) => onChange({ ...filters, [name]: event.target.value });
    return (
        <div role="search" className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <input type="search" aria-label="Search by name" placeholder="Search" value={filters.search} onChange={set('search')} className="field" />
            <select aria-label="Category" value={filters.category} onChange={set('category')} className="field">
                <option value="">All categories</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select aria-label="Difficulty" value={filters.difficulty} onChange={set('difficulty')} className="field">
                <option value="">All difficulties</option>
                {Object.keys(DIFFICULTIES).map((d) => <option key={d}>{d}</option>)}
            </select>
            {withStatus && (
                <select aria-label="Status" value={filters.status} onChange={set('status')} className="field">
                    <option value="">Any status</option>
                    <option value="open">To do</option>
                    <option value="done">Done</option>
                </select>
            )}
        </div>
    );
};
Filters.propTypes = {
    filters: PropTypes.object.isRequired,
    onChange: PropTypes.func.isRequired,
    categories: PropTypes.arrayOf(PropTypes.string).isRequired,
    withStatus: PropTypes.bool,
};

const NoMatches = ({ onClear }) => (
    <EmptyState title="Nothing matches" action={<button type="button" className="btn btn-ghost" onClick={onClear}>Clear filters</button>} />
);
NoMatches.propTypes = { onClear: PropTypes.func.isRequired };

const uniqueCategories = (items) => [...new Set(items.map((i) => i.category))].sort();

const Board = ({ onBrowse }) => {
    const { state, today, run } = useGame();
    const [filters, setFilters] = useState(NO_FILTERS);
    const [removing, setRemoving] = useState(null);

    if (!state.board.length) {
        return (
            <EmptyState title="Your board is empty" action={<button type="button" className="btn btn-primary" onClick={onBrowse}>Browse workouts</button>}>
                Add a workout from the library, or create a task of your own.
            </EmptyState>
        );
    }

    const items = state.board
        .filter((item) => matches(item, filters))
        .filter((item) => !filters.status || isDone(item, today) === (filters.status === 'done'))
        .sort((a, b) => isDone(a, today) - isDone(b, today));

    return (
        <>
            <Filters filters={filters} onChange={setFilters} categories={uniqueCategories(state.board)} withStatus />
            {items.length ? (
                <div className="card-grid">{items.map((item) => <BoardCard key={item.id} item={item} onRemove={setRemoving} />)}</div>
            ) : (
                <NoMatches onClear={() => setFilters(NO_FILTERS)} />
            )}
            {removing && (
                <Modal labelledBy="remove-title" onClose={() => setRemoving(null)}>
                    <h2 id="remove-title" className="heading text-3xl">Remove from board?</h2>
                    <p className="my-4 break-words text-slate-300">“{removing.name}” will leave your board. XP and coins you earned stay.</p>
                    <div className="flex gap-3">
                        <button type="button" className="btn btn-ghost flex-1" onClick={() => setRemoving(null)}>Keep</button>
                        <button
                            type="button"
                            className="btn flex-1 bg-rose-400 text-slate-950 hover:bg-rose-300"
                            onClick={() => {
                                run('removeItem', { id: removing.id });
                                setRemoving(null);
                            }}
                        >
                            Remove
                        </button>
                    </div>
                </Modal>
            )}
        </>
    );
};
Board.propTypes = { onBrowse: PropTypes.func.isRequired };

const Library = () => {
    const { state, run } = useGame();
    const { status, data, retry } = useCatalog('tasks');
    const [filters, setFilters] = useState(NO_FILTERS);

    if (status === 'loading') return <CardSkeletons />;
    if (status === 'error') return <LoadError what="workouts" onRetry={retry} />;

    const workouts = data.map((w) => ({ ...w, category: w.type }));
    const shown = workouts.filter((w) => matches(w, filters));
    const added = new Set(state.board.map((i) => i.catalogId));

    return (
        <>
            <Filters filters={filters} onChange={setFilters} categories={uniqueCategories(workouts)} />
            {shown.length ? (
                <div className="card-grid">
                    {shown.map((workout) => (
                        <article key={workout.id} className="card card-link flex flex-col p-5">
                            <h3 className="text-lg font-semibold text-white">
                                <Link to={`/task/${workout.id}`} className="hover:text-teal-300">{workout.name}</Link>
                            </h3>
                            <div className="my-3 flex flex-wrap gap-2">
                                <Difficulty value={workout.difficulty} />
                                <span className="chip">{workout.category}</span>
                                <span className="chip">{workout.duration}</span>
                            </div>
                            <p className="mb-5 line-clamp-2 text-sm text-slate-400">{workout.description}</p>
                            <div className="mt-auto flex items-center justify-between">
                                <span className="font-semibold text-teal-300">+{workout.Exp} XP</span>
                                {added.has(workout.id) ? (
                                    <span className="flex min-h-11 items-center text-sm font-semibold text-slate-400">On your board</span>
                                ) : (
                                    <button type="button" className="btn btn-ghost" onClick={() => run('addWorkout', { workout })}>
                                        <FaPlus aria-hidden="true" /> Add<span className="sr-only"> {workout.name}</span>
                                    </button>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <NoMatches onClear={() => setFilters(NO_FILTERS)} />
            )}
        </>
    );
};

const Tasks = () => {
    usePageTitle('Tasks');
    const { state } = useGame();
    const [tab, setTab] = useState(state.board.length ? 'board' : 'library');
    const [creating, setCreating] = useState(false);

    return (
        <>
            <PageHeader
                title="Workouts and tasks"
                action={
                    <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
                        <FaPlus aria-hidden="true" /> New task
                    </button>
                }
            >
                Each item pays out once a day. Add what you plan to do, then complete it here.
            </PageHeader>
            <Tabs
                label="View"
                value={tab}
                onChange={setTab}
                tabs={[{ id: 'board', label: `My board (${state.board.length})` }, { id: 'library', label: 'Workout library' }]}
            />
            {tab === 'board' ? <Board onBrowse={() => setTab('library')} /> : <Library />}
            {creating && (
                <TaskFormModal
                    onClose={() => setCreating(false)}
                    onCreated={() => {
                        setCreating(false);
                        setTab('board');
                    }}
                />
            )}
        </>
    );
};

export default Tasks;

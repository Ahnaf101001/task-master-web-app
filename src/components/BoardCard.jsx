import PropTypes from 'prop-types';
import { FaCheck, FaTrashAlt } from 'react-icons/fa';
import { useGame } from '../context/contexts';
import { isDone } from '../game/engine';
import { Coins, Difficulty } from './ui';

const BoardCard = ({ item, onRemove }) => {
    const { run, today } = useGame();
    const done = isDone(item, today);
    return (
        <article className={`card flex flex-col p-5 ${done ? 'border-teal-400/30' : ''}`}>
            <div className="flex items-start justify-between gap-3">
                <h3 className={`min-w-0 break-words text-lg font-semibold ${done ? 'text-slate-400 line-through' : 'text-white'}`}>{item.name}</h3>
                {onRemove && (
                    <button type="button" onClick={() => onRemove(item)} aria-label={`Remove ${item.name}`} className="-m-2 p-2 text-slate-500 hover:text-rose-300">
                        <FaTrashAlt aria-hidden="true" />
                    </button>
                )}
            </div>
            <div className="mb-5 mt-3 flex flex-wrap gap-2">
                <Difficulty value={item.difficulty} />
                <span className="chip">{item.category}</span>
                {item.duration && <span className="chip">{item.duration}</span>}
                <span className="chip">{item.repeat === 'daily' ? 'Daily' : 'One-off'}</span>
            </div>
            <div className="mt-auto flex items-center justify-between gap-3">
                <span className="text-sm">
                    <span className="mr-3 font-semibold text-teal-300">+{item.xp} XP</span>
                    <Coins value={item.coins} sign />
                </span>
                {done ? (
                    <span className="flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-300">
                        <FaCheck aria-hidden="true" /> {item.repeat === 'daily' ? 'Done today' : 'Done'}
                    </span>
                ) : (
                    <button type="button" className="btn btn-primary" onClick={() => run('completeItem', { id: item.id })}>
                        Complete<span className="sr-only"> {item.name}</span>
                    </button>
                )}
            </div>
        </article>
    );
};

BoardCard.propTypes = { item: PropTypes.object.isRequired, onRemove: PropTypes.func };

export default BoardCard;

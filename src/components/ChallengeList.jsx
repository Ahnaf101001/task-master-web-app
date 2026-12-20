import PropTypes from 'prop-types';
import { FaCheck } from 'react-icons/fa';
import { useGame } from '../context/contexts';
import { Coins, ProgressBar } from './ui';

const ChallengeList = ({ challenges }) => {
    const { run } = useGame();
    return (
        <ul className="space-y-3">
            {challenges.map((c) => (
                <li
                    key={c.key}
                    className={`card p-4 transition-colors ${c.complete && !c.claimed ? 'border-teal-400/60' : ''} ${c.claimed ? 'opacity-70' : ''}`}
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <h3 className="font-semibold text-white">{c.name}</h3>
                            <p className="text-sm text-slate-400">{c.description}</p>
                        </div>
                        {c.claimed ? (
                            <span className="chip border-teal-400/30 text-teal-300"><FaCheck aria-hidden="true" /> Claimed</span>
                        ) : c.complete ? (
                            <button type="button" className="btn btn-primary shrink-0" onClick={() => run('claimChallenge', { key: c.key })}>
                                Claim<span className="sr-only"> reward for {c.name}</span>
                            </button>
                        ) : (
                            <span className="shrink-0 text-right text-sm">
                                <span className="block font-semibold text-teal-300">+{c.xp} XP</span>
                                <Coins value={c.coins} sign />
                            </span>
                        )}
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                        <ProgressBar value={c.value} max={c.target} label={c.name} className="h-2" />
                        <span className="whitespace-nowrap text-sm tabular-nums text-slate-400">{c.value} / {c.target}</span>
                    </div>
                </li>
            ))}
        </ul>
    );
};

ChallengeList.propTypes = { challenges: PropTypes.arrayOf(PropTypes.object).isRequired };

export default ChallengeList;

import { Link } from 'react-router-dom';
import { FaCheck, FaLock } from 'react-icons/fa';
import { LevelBadge, PageHeader, ProgressBar } from '../components/ui';
import { useGame } from '../context/contexts';
import { LEVEL_UP_BONUS, RANKS } from '../game/catalog';
import { xpForLevel } from '../game/engine';
import { usePageTitle } from '../lib/hooks';

const Ranks = () => {
    usePageTitle('Ranks');
    const { state, level } = useGame();
    return (
        <div className="mx-auto max-w-3xl">
            <PageHeader title="Ranks">
                Every level needs a little more XP than the last and pays {LEVEL_UP_BONUS} bonus coins. Reach a rank&apos;s level to earn its title.
            </PageHeader>
            <ol className="space-y-3">
                {RANKS.map((rank, index) => {
                    const needed = xpForLevel(rank.level);
                    const reached = level && level.level >= rank.level;
                    const current = level?.rank === rank.title;
                    const next = level?.nextRank?.title === rank.title;
                    const floor = index ? xpForLevel(RANKS[index - 1].level) : 0;
                    return (
                        <li key={rank.title} aria-current={current || undefined} className={`card p-5 ${current ? 'border-teal-400/60 shadow-glow' : ''}`}>
                            <div className="flex items-center gap-4">
                                <LevelBadge level={rank.level} />
                                <div className="flex-1">
                                    <h2 className="heading text-2xl">{rank.title}</h2>
                                    <p className="text-sm text-slate-400">Level {rank.level}, {needed.toLocaleString()} XP</p>
                                </div>
                                {current ? (
                                    <span className="chip border-teal-400/40 text-teal-300">Your rank</span>
                                ) : reached ? (
                                    <FaCheck className="text-teal-300" title="Reached" />
                                ) : (
                                    level && <FaLock className="text-slate-500" title="Locked" />
                                )}
                            </div>
                            {next && (
                                <div className="mt-4">
                                    <ProgressBar value={state.xp - floor} max={needed - floor} label={`Progress to ${rank.title}`} />
                                    <p className="mt-2 text-sm text-slate-400">{(needed - state.xp).toLocaleString()} XP to go</p>
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
            {!state && <Link to="/sign_up" className="btn btn-primary mt-8 w-full">Create an account to start climbing</Link>}
        </div>
    );
};

export default Ranks;

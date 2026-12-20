import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import { activeStreak, GameError, levelProgress } from '../game/engine';
import { createGameStore } from '../game/store';
import { loadCatalog, useToday } from '../lib/hooks';
import { playCue } from '../lib/sound';
import { GameContext, useAuth } from './contexts';
import LevelUpModal from '../components/LevelUpModal';
import RewardBurst from '../components/RewardBurst';

const noSubscription = () => () => {};
const noState = () => null;

const GameProvider = ({ children }) => {
    const { user } = useAuth();
    const uid = user?.uid;
    const today = useToday();
    const store = useMemo(() => (uid ? createGameStore(uid, window.localStorage) : null), [uid]);
    const state = useSyncExternalStore(store?.subscribe ?? noSubscription, store?.getSnapshot ?? noState);
    const [burst, setBurst] = useState(null);
    const [levelUp, setLevelUp] = useState(null);

    /** Runs an action, plays its feedback, and reports whether it succeeded. */
    const run = useCallback(
        (action, payload) => {
            let events;
            try {
                events = store.dispatch(action, payload);
            } catch (error) {
                if (!(error instanceof GameError)) console.error(error);
                toast.error(error instanceof GameError ? error.message : 'That did not work. Please try again.');
                return false;
            }
            const find = (type) => events.find((event) => event.type === type);
            const reward = find('reward');
            const leveled = find('levelUp');
            const streak = find('streak');
            const freeze = find('freezeUsed');
            const redeemed = find('redeemed');

            if (reward) setBurst({ ...reward, id: Date.now() });
            if (leveled) setLevelUp(leveled);
            if (freeze) toast.info(`Streak freeze used. Your ${streak?.count ?? ''}-day streak is safe.`);
            else if (streak) toast.success(`${streak.count}-day streak!`);
            if (store.getSnapshot().sound) {
                if (leveled) playCue('levelUp');
                else if (reward) playCue('reward');
                else if (redeemed) playCue('redeemed');
            }
            return true;
        },
        [store],
    );

    const problem = store?.getProblem() ?? null;
    useEffect(() => {
        if (problem) toast.warning(problem, { autoClose: false, toastId: problem });
    }, [problem]);

    const needsImport = Boolean(state && (state.pendingTaskIds.length || state.pendingGearIds.length));
    useEffect(() => {
        if (!needsImport) return;
        Promise.all([loadCatalog('tasks'), loadCatalog('shops')])
            .then(([workouts, gear]) => {
                const { pendingTaskIds, pendingGearIds } = store.getSnapshot();
                if (pendingTaskIds.length || pendingGearIds.length) store.dispatch('resolveImport', { workouts, gear });
            })
            .catch(() => { /* ids stay pending and are retried on the next visit */ });
    }, [needsImport, store]);

    const value = useMemo(
        () => ({
            state,
            today,
            run,
            level: state ? levelProgress(state.xp) : null,
            streak: state ? activeStreak(state.streak, today) : 0,
        }),
        [state, today, run],
    );

    return (
        <GameContext.Provider value={value}>
            {children}
            <RewardBurst burst={burst} onDone={() => setBurst(null)} />
            <LevelUpModal levelUp={levelUp} onClose={() => setLevelUp(null)} />
        </GameContext.Provider>
    );
};

GameProvider.propTypes = { children: PropTypes.node };

export default GameProvider;

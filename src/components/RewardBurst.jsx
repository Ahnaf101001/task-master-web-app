import PropTypes from 'prop-types';
import { Coins } from './ui';

/** "+50 XP" floating up after a completion. Announced politely to screen readers. */
const RewardBurst = ({ burst, onDone }) => (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-1/3 z-50 flex justify-center">
        {burst && (
            <div
                key={burst.id}
                onAnimationEnd={onDone}
                className="flex animate-burst items-center gap-4 rounded-full border border-teal-400/40 bg-slate-900/95 px-6 py-3 shadow-glow"
            >
                <span className="heading text-3xl text-teal-300">+{burst.xp} XP</span>
                <Coins value={burst.coins} sign className="text-xl" />
            </div>
        )}
    </div>
);

RewardBurst.propTypes = { burst: PropTypes.object, onDone: PropTypes.func.isRequired };

export default RewardBurst;

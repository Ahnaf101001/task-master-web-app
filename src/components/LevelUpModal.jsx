import PropTypes from 'prop-types';
import Modal from './Modal';
import { Coins, LevelBadge } from './ui';

const LevelUpModal = ({ levelUp, onClose }) => {
    if (!levelUp) return null;
    return (
        <Modal labelledBy="level-up-title" onClose={onClose}>
            <div className="flex flex-col items-center gap-4 py-2 text-center">
                <div className="animate-levelup">
                    <LevelBadge level={levelUp.level} size="lg" />
                </div>
                <h2 id="level-up-title" className="heading text-4xl">Level {levelUp.level} reached</h2>
                <p className="text-slate-300">
                    {levelUp.newRank ? <>New rank: <strong className="text-teal-300">{levelUp.rank}</strong></> : `Rank: ${levelUp.rank}`}
                </p>
                <p className="flex items-center gap-2 text-slate-300">
                    Level bonus <Coins value={levelUp.bonus} sign />
                </p>
                <button type="button" className="btn btn-primary mt-2 w-full" onClick={onClose} autoFocus>
                    Keep going
                </button>
            </div>
        </Modal>
    );
};

LevelUpModal.propTypes = { levelUp: PropTypes.object, onClose: PropTypes.func.isRequired };

export default LevelUpModal;

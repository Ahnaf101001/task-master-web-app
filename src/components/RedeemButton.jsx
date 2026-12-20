import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaCheck } from 'react-icons/fa';
import { useGame } from '../context/contexts';
import Modal from './Modal';
import { Coins } from './ui';

/** Price, balance check and confirmation for anything that costs coins. */
const RedeemButton = ({ type, reward, gear, blocked }) => {
    const { state, run } = useGame();
    const { pathname } = useLocation();
    const [confirming, setConfirming] = useState(false);

    if (!state) return <Link to="/sign_in" state={{ from: pathname }} className="btn btn-ghost">Sign in to redeem</Link>;

    const unique = type === 'badge' || type === 'gear';
    if (unique && state.redemptions.some((r) => r.type === type && r.rewardId === reward.id)) {
        return <span className="flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-300"><FaCheck aria-hidden="true" /> Owned</span>;
    }
    if (blocked) return <span className="flex min-h-11 items-center text-sm font-semibold text-slate-400">{blocked}</span>;

    const short = reward.cost - state.coins;
    if (short > 0) return <span className="flex min-h-11 items-center text-sm text-slate-400">{short.toLocaleString()} more needed</span>;

    const confirm = () => {
        setConfirming(false);
        if (run('redeem', { type, id: reward.id, gear })) toast.success(`${reward.name} redeemed.`);
    };

    return (
        <>
            <button type="button" className="btn btn-primary" onClick={() => setConfirming(true)}>
                Redeem<span className="sr-only"> {reward.name}</span>
            </button>
            {confirming && (
                <Modal labelledBy="redeem-title" onClose={() => setConfirming(false)}>
                    <h2 id="redeem-title" className="heading text-3xl">Redeem {reward.name}?</h2>
                    <dl className="my-5 space-y-2">
                        <div className="flex justify-between"><dt>Cost</dt><dd><Coins value={reward.cost} /></dd></div>
                        <div className="flex justify-between"><dt>Balance after</dt><dd><Coins value={state.coins - reward.cost} /></dd></div>
                    </dl>
                    <div className="flex gap-3">
                        <button type="button" className="btn btn-ghost flex-1" onClick={() => setConfirming(false)}>Cancel</button>
                        <button type="button" className="btn btn-primary flex-1" onClick={confirm}>Confirm</button>
                    </div>
                </Modal>
            )}
        </>
    );
};

RedeemButton.propTypes = {
    type: PropTypes.oneOf(['badge', 'boost', 'gear', 'custom']).isRequired,
    reward: PropTypes.shape({ id: PropTypes.any, name: PropTypes.string, cost: PropTypes.number }).isRequired,
    gear: PropTypes.object,
    blocked: PropTypes.string,
};

export default RedeemButton;

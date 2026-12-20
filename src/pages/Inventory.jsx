import { Link } from 'react-router-dom';
import { BadgeIcon, Coins, EmptyState, PageHeader, SmartImage } from '../components/ui';
import { useGame } from '../context/contexts';
import { useCatalog, usePageTitle } from '../lib/hooks';

const TYPE_LABELS = { badge: 'Badge', boost: 'Boost', gear: 'Gear', custom: 'My reward' };

const Inventory = () => {
    usePageTitle('Inventory');
    const { state, run } = useGame();
    const { data } = useCatalog('shops');
    const badges = state.redemptions.filter((r) => r.type === 'badge');
    const gear = state.redemptions.filter((r) => r.type === 'gear');

    if (!state.redemptions.length) {
        return (
            <>
                <PageHeader title="Inventory" />
                <EmptyState title="Nothing redeemed yet" action={<Link to="/shop" className="btn btn-primary">Visit the shop</Link>}>
                    Badges, gear and rewards you redeem will appear here.
                </EmptyState>
            </>
        );
    }

    return (
        <div className="space-y-10">
            <PageHeader title="Inventory" />
            {badges.length > 0 && (
                <section aria-labelledby="badges">
                    <h2 id="badges" className="heading mb-4 text-2xl">Badges</h2>
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {badges.map((badge) => {
                            const equipped = state.equippedBadge === badge.rewardId;
                            return (
                                <li key={badge.id} className={`card flex flex-col items-center gap-3 p-4 ${equipped ? 'border-amber-300/60' : ''}`}>
                                    <BadgeIcon id={badge.rewardId} className="text-4xl text-amber-300" />
                                    <span className="font-semibold text-white">{badge.name}</span>
                                    <button
                                        type="button"
                                        className="btn btn-ghost w-full px-2 text-sm"
                                        onClick={() => run('equipBadge', { id: equipped ? null : badge.rewardId })}
                                    >
                                        {equipped ? 'Remove' : 'Equip'}<span className="sr-only"> {badge.name}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            )}
            {gear.length > 0 && (
                <section aria-labelledby="gear">
                    <h2 id="gear" className="heading mb-4 text-2xl">Gear</h2>
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {gear.map((item) => {
                            const image = data.find((g) => g.id === item.rewardId)?.image;
                            return (
                                <li key={item.id} className="card card-link overflow-hidden">
                                    <Link to={`/shop/${item.rewardId}`}>
                                        <SmartImage src={image} alt="" className={`h-32 w-full object-contain ${image ? 'bg-white p-2' : ''}`} />
                                        <span className="block p-3 text-sm font-semibold text-white">{item.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            )}
            <section aria-labelledby="history">
                <h2 id="history" className="heading mb-4 text-2xl">Redemption history</h2>
                <ul className="card divide-y divide-white/10">
                    {state.redemptions.map((r) => (
                        <li key={r.id} className="flex items-center justify-between gap-4 px-5 py-3">
                            <span className="min-w-0">
                                <span className="block break-words font-medium text-white">{r.name}</span>
                                <span className="text-sm text-slate-400">
                                    {TYPE_LABELS[r.type]}, {r.imported ? 'carried over from your old orders' : new Date(r.at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                                </span>
                            </span>
                            <Coins value={r.cost} />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default Inventory;

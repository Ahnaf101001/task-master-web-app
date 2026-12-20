import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGift, FaSnowflake, FaTrashAlt } from 'react-icons/fa';
import { Field } from '../components/AuthForm';
import RedeemButton from '../components/RedeemButton';
import { BadgeIcon, CardSkeletons, Coins, EmptyState, LoadError, PageHeader, SmartImage, Tabs } from '../components/ui';
import { useGame } from '../context/contexts';
import { BADGES, BOOSTS, MAX_FREEZES } from '../game/catalog';
import { gearCost } from '../game/engine';
import { useCatalog, usePageTitle } from '../lib/hooks';

const Rewards = () => {
    const { state } = useGame();
    const freezes = state?.streak.freezes ?? 0;
    return (
        <div className="card-grid">
            {BOOSTS.map((boost) => (
                <article key={boost.id} className="card flex flex-col p-5">
                    <FaSnowflake aria-hidden="true" className="mb-4 text-4xl text-sky-300" />
                    <h2 className="text-lg font-semibold text-white">{boost.name}</h2>
                    <p className="mb-4 mt-1 text-sm text-slate-400">
                        {boost.description}{state && ` You have ${freezes}.`}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                        <Coins value={boost.cost} />
                        <RedeemButton type="boost" reward={boost} blocked={freezes >= MAX_FREEZES ? 'Fully stocked' : undefined} />
                    </div>
                </article>
            ))}
            {BADGES.map((badge) => (
                <article key={badge.id} className="card flex flex-col p-5">
                    <BadgeIcon id={badge.id} className="mb-4 text-4xl text-amber-300" />
                    <h2 className="text-lg font-semibold text-white">{badge.name} badge</h2>
                    <p className="mb-4 mt-1 text-sm text-slate-400">{badge.description} Shows on your avatar.</p>
                    <div className="mt-auto flex items-center justify-between">
                        <Coins value={badge.cost} />
                        <RedeemButton type="badge" reward={badge} />
                    </div>
                </article>
            ))}
        </div>
    );
};

const Gear = () => {
    const { status, data, retry } = useCatalog('shops');
    const [search, setSearch] = useState('');
    const [brand, setBrand] = useState('');
    if (status === 'loading') return <CardSkeletons className="h-80" />;
    if (status === 'error') return <LoadError what="gear" onRetry={retry} />;

    const brands = [...new Set(data.map((g) => g.brand_name))].sort();
    const shown = data.filter(
        (g) => g.name.toLowerCase().includes(search.trim().toLowerCase()) && (!brand || g.brand_name === brand),
    );
    return (
        <>
            <p className="mb-4 text-sm text-slate-400">Virtual collectibles for your inventory. Nothing is shipped and no money is involved.</p>
            <div role="search" className="mb-6 grid grid-cols-2 gap-3 sm:max-w-xl">
                <input type="search" aria-label="Search gear" placeholder="Search gear" value={search} onChange={(e) => setSearch(e.target.value)} className="field" />
                <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="field">
                    <option value="">All brands</option>
                    {brands.map((b) => <option key={b}>{b}</option>)}
                </select>
            </div>
            {shown.length ? (
                <div className="card-grid xl:grid-cols-4">
                    {shown.map((gear) => (
                        <article key={gear.id} className="card card-link flex flex-col overflow-hidden">
                            <SmartImage src={gear.image} alt={gear.name} className={`h-44 w-full object-contain ${gear.image ? 'bg-white p-3' : ''}`} />
                            <div className="flex flex-1 flex-col p-4">
                                <p className="text-sm text-slate-400">{gear.brand_name}</p>
                                <h2 className="mb-3 font-semibold text-white">
                                    <Link to={`/shop/${gear.id}`} className="hover:text-teal-300">{gear.name}</Link>
                                </h2>
                                <div className="mt-auto flex items-center justify-between gap-2">
                                    <Coins value={gearCost(gear.price)} />
                                    <RedeemButton type="gear" gear={gear} reward={{ id: gear.id, name: gear.name, cost: gearCost(gear.price) }} />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <EmptyState title="No gear matches" />
            )}
        </>
    );
};

const MyRewards = () => {
    const { state, run } = useGame();
    if (!state) {
        return (
            <EmptyState title="Set your own rewards" action={<Link to="/sign_in" state={{ from: '/shop' }} className="btn btn-primary">Sign in</Link>}>
                Sign in to price your own treats, such as a film night, and buy them with coins you earn.
            </EmptyState>
        );
    }
    const handleAdd = (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (run('addCustomReward', Object.fromEntries(new FormData(form)))) form.reset();
    };
    return (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
            <form onSubmit={handleAdd} className="card space-y-4 p-5">
                <h2 className="heading text-2xl">Add a reward</h2>
                <Field label="Reward" name="name" maxLength={60} required placeholder="Film night" />
                <Field label="Cost in coins" name="cost" type="number" min="1" max="100000" step="1" required placeholder="100" />
                <button type="submit" className="btn btn-primary w-full">Add reward</button>
            </form>
            {state.customRewards.length ? (
                <ul className="space-y-3">
                    {state.customRewards.map((reward) => (
                        <li key={reward.id} className="card flex flex-wrap items-center gap-4 p-4">
                            <FaGift aria-hidden="true" className="text-2xl text-teal-300" />
                            <div className="min-w-0 flex-1">
                                <h3 className="break-words font-semibold text-white">{reward.name}</h3>
                                <Coins value={reward.cost} />
                            </div>
                            <RedeemButton type="custom" reward={reward} />
                            <button type="button" aria-label={`Delete ${reward.name}`} onClick={() => run('removeCustomReward', { id: reward.id })} className="p-2 text-slate-500 hover:text-rose-300">
                                <FaTrashAlt aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState title="No rewards yet">Name something you would enjoy and decide what it should cost.</EmptyState>
            )}
        </div>
    );
};

const TABS = [
    { id: 'rewards', label: 'Badges and boosts', Content: Rewards },
    { id: 'gear', label: 'Gear', Content: Gear },
    { id: 'custom', label: 'My rewards', Content: MyRewards },
];

const Shop = () => {
    usePageTitle('Rewards shop');
    const { state } = useGame();
    const [tab, setTab] = useState('rewards');
    const { Content } = TABS.find((t) => t.id === tab);
    return (
        <>
            <PageHeader
                title="Rewards shop"
                action={state && <p className="card px-5 py-3">Balance <Coins value={state.coins} className="ml-2 text-xl" /></p>}
            >
                Spend the coins you earn from workouts, tasks and challenges.
            </PageHeader>
            <Tabs label="Shop section" tabs={TABS} value={tab} onChange={setTab} />
            <Content />
        </>
    );
};

export default Shop;

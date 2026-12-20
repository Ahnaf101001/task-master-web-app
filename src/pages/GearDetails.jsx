import { Link, useParams } from 'react-router-dom';
import RedeemButton from '../components/RedeemButton';
import { Coins, EmptyState, LoadError, SmartImage } from '../components/ui';
import { gearCost } from '../game/engine';
import { useCatalog, usePageTitle } from '../lib/hooks';

const GearDetails = () => {
    const { id } = useParams();
    const { status, data, retry } = useCatalog('shops');
    const gear = data.find((g) => String(g.id) === id);
    usePageTitle(gear?.name ?? 'Gear');

    if (status === 'loading') return <div role="status" aria-label="Loading" className="skeleton h-96" />;
    if (status === 'error') return <LoadError what="this item" onRetry={retry} />;
    if (!gear) return <EmptyState title="Gear not found" action={<Link to="/shop" className="btn btn-primary">Back to shop</Link>} />;

    const cost = gearCost(gear.price);
    return (
        <div className="space-y-6">
            <Link to="/shop" className="link">Back to shop</Link>
            <article className="card grid overflow-hidden md:grid-cols-2">
                <SmartImage src={gear.image} alt={gear.name} className={`h-72 w-full object-contain md:h-[28rem] ${gear.image ? 'bg-white p-6' : ''}`} />
                <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
                    <p className="text-slate-400">{gear.brand_name}</p>
                    <h1 className="heading text-4xl">{gear.name}</h1>
                    <p className="text-slate-300">{gear.description}</p>
                    <Coins value={cost} className="text-2xl" />
                    <div><RedeemButton type="gear" gear={gear} reward={{ id: gear.id, name: gear.name, cost }} /></div>
                    <p className="text-sm text-slate-400">Virtual collectible. Nothing is shipped.</p>
                </div>
            </article>
        </div>
    );
};

export default GearDetails;

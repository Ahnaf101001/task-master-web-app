import { Link } from 'react-router-dom';
import { RANKS } from '../game/catalog';
import { useAuth } from '../context/contexts';
import { usePageTitle } from '../lib/hooks';
import { Coins, Difficulty, LevelBadge, ProgressBar, SmartImage } from '../components/ui';

const FEATURES = [
    {
        title: 'Build your board',
        body: 'Pick from 20 workouts or write your own tasks. Filter by category, difficulty and status.',
        image: '/images/event-2.webp',
        to: '/tasks',
        cta: 'Open tasks',
    },
    {
        title: 'Beat the challenges',
        body: 'Three fresh challenges every day and three bigger ones each week, all tracked for you.',
        image: '/images/ninja.webp',
        contain: true,
        to: '/challenges',
        cta: 'See challenges',
    },
    {
        title: 'Spend what you earn',
        body: 'Trade coins for badges, streak freezes, virtual gear, or treats you set for yourself.',
        image: '/images/sneakers.webp',
        to: '/shop',
        cta: 'Visit the shop',
    },
];

const Home = () => {
    usePageTitle();
    const { user } = useAuth();

    return (
        <div className="space-y-20 sm:space-y-28">
            <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <h1 className="heading text-6xl sm:text-7xl xl:text-8xl">
                        Train hard.<br />Finish tasks.<br /><span className="text-teal-300">Level up.</span>
                    </h1>
                    <p className="mt-6 max-w-lg text-lg text-slate-300">
                        TaskMaster turns workouts and daily tasks into XP, streaks and coins you can spend.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        {user ? (
                            <Link to="/dash_board" className="btn btn-primary text-lg">Go to dashboard</Link>
                        ) : (
                            <>
                                <Link to="/sign_up" className="btn btn-primary text-lg">Create free account</Link>
                                <Link to="/sign_in" className="btn btn-ghost text-lg">Sign in</Link>
                            </>
                        )}
                    </div>
                </div>
                <div className="relative pb-10">
                    <img
                        src="/images/training.webp"
                        alt="Athlete training with battle ropes"
                        width="1280"
                        height="872"
                        fetchPriority="high"
                        className="aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                    <div className="card absolute inset-x-4 bottom-0 flex items-center gap-4 bg-slate-900/90 p-4 sm:left-auto sm:w-80" aria-hidden="true">
                        <LevelBadge level={5} />
                        <div className="flex-1">
                            <div className="mb-2 flex items-center justify-between text-sm">
                                <span className="font-semibold text-white">Jump Rope</span>
                                <Difficulty value="Medium" />
                            </div>
                            <ProgressBar value={72} max={100} label="Example progress" />
                            <div className="mt-2 flex justify-between text-sm">
                                <span className="font-semibold text-teal-300">+80 XP</span><Coins value={20} sign />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section aria-labelledby="features">
                <h2 id="features" className="heading mb-8 text-4xl">How it works</h2>
                <div className="grid gap-5 md:grid-cols-3">
                    {FEATURES.map((feature) => (
                        <article key={feature.to} className="card flex flex-col overflow-hidden">
                            <SmartImage src={feature.image} alt="" className={`h-48 w-full ${feature.contain ? 'bg-[#020a0d] object-contain' : 'object-cover'}`} />
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="heading text-2xl">{feature.title}</h3>
                                <p className="mb-5 mt-3 text-slate-300">{feature.body}</p>
                                <Link to={feature.to} className="link mt-auto">{feature.cta}</Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section aria-labelledby="ranks">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
                    <h2 id="ranks" className="heading text-4xl">Climb from Rookie to Legend</h2>
                    <Link to="/leader_board" className="link">See all ranks</Link>
                </div>
                <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                    {RANKS.map((rank) => (
                        <li key={rank.title} className="card flex items-center gap-3 p-3 lg:flex-col lg:py-5">
                            <LevelBadge level={rank.level} />
                            <span className="font-semibold text-white">{rank.title}</span>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
};

export default Home;

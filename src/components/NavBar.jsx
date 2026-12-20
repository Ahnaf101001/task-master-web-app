import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaBars, FaTimes, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';
import { useAuth, useGame } from '../context/contexts';
import { authErrorMessage } from '../lib/authErrors';
import { Avatar, Coins, LevelBadge, ProgressBar, Streak } from './ui';

const PUBLIC_LINKS = [
    { to: '/events', label: 'Events' },
    { to: '/shop', label: 'Shop' },
    { to: '/leader_board', label: 'Ranks' },
];
const MEMBER_LINKS = [
    { to: '/dash_board', label: 'Dashboard' },
    { to: '/tasks', label: 'Tasks', also: '/task/' },
    { to: '/challenges', label: 'Challenges' },
    { to: '/shop', label: 'Shop' },
    { to: '/orders', label: 'Inventory' },
    { to: '/leader_board', label: 'Ranks' },
    { to: '/events', label: 'Events' },
];

const linkClass = (isActive) =>
    `rounded-lg px-3 py-2 font-medium transition-colors ${isActive ? 'bg-teal-400/10 text-teal-300' : 'text-slate-300 hover:text-white'}`;

const Hud = () => {
    const { state, level, streak, run } = useGame();
    const SoundIcon = state.sound ? FaVolumeUp : FaVolumeMute;
    return (
        <div className="border-t border-white/5 bg-slate-900/50">
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-sm sm:gap-5 sm:px-6">
                <Link to="/leader_board" className="flex items-center gap-2" title="See all ranks">
                    <LevelBadge level={level.level} />
                    <span className="hidden font-semibold text-white sm:inline">{level.rank}</span>
                </Link>
                <div className="flex min-w-0 flex-1 items-center gap-3">
                    <ProgressBar value={level.into} max={level.needed} label="XP to next level" className="h-2.5" />
                    <span className="hidden whitespace-nowrap tabular-nums text-slate-400 md:inline">
                        {level.into} / {level.needed} XP
                    </span>
                </div>
                <Streak count={streak} />
                <Link to="/shop" title="Spend your coins"><Coins value={state.coins} /></Link>
                <button
                    type="button"
                    onClick={() => run('setSound', { on: !state.sound })}
                    aria-label="Sound effects"
                    aria-pressed={state.sound}
                    className="-m-2 p-2 text-slate-400 hover:text-white"
                >
                    <SoundIcon aria-hidden="true" />
                </button>
            </div>
        </div>
    );
};

const NavBar = () => {
    const { user, loading, logOut } = useAuth();
    const { state } = useGame();
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    const toggle = useRef(null);
    const links = user ? MEMBER_LINKS : PUBLIC_LINKS;

    const navLinks = links.map(({ to, label, also }) => (
        <NavLink key={to} to={to} className={({ isActive }) => linkClass(isActive || Boolean(also && pathname.startsWith(also)))}>
            {label}
        </NavLink>
    ));

    useEffect(() => setOpen(false), [pathname]);

    const handleLogOut = () => logOut().catch((error) => toast.error(authErrorMessage(error)));

    const session = user ? (
        <>
            <Link to="/profile" aria-label={`Profile: ${user.name}`} className="rounded-full">
                <Avatar user={user} badge={state?.equippedBadge} />
            </Link>
            <button type="button" onClick={handleLogOut} className="btn btn-ghost hidden sm:inline-flex">Sign out</button>
        </>
    ) : (
        !loading && <Link to="/sign_in" className="btn btn-primary">Sign in</Link>
    );

    return (
        <header
            className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-md"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && open) {
                    setOpen(false);
                    toggle.current?.focus();
                }
            }}
        >
            <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
                <button
                    ref={toggle}
                    type="button"
                    className="-ml-2 p-2 text-xl text-white lg:hidden"
                    aria-label="Menu"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                </button>
                <Link to="/" className="flex items-center gap-2">
                    <img src="/favicon.svg" alt="" className="h-8 w-8" />
                    <span className="heading text-2xl">Task<span className="text-teal-300">Master</span></span>
                </Link>
                <div className="ml-6 hidden flex-1 gap-1 lg:flex">
                    {navLinks}
                </div>
                <div className="ml-auto flex items-center gap-3">{session}</div>
            </nav>
            {open && (
                <div id="mobile-menu" className="flex flex-col gap-1 border-t border-white/10 p-3 lg:hidden">
                    {navLinks}
                    {user && (
                        <button type="button" onClick={handleLogOut} className="rounded-lg px-3 py-2 text-left font-medium text-slate-300 hover:text-white sm:hidden">
                            Sign out
                        </button>
                    )}
                </div>
            )}
            {state && <Hud />}
        </header>
    );
};

export default NavBar;

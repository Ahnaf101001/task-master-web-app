import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaBolt, FaCoins, FaCrown, FaDumbbell, FaFire, FaGem, FaMountain, FaShieldAlt, FaStar } from 'react-icons/fa';

const DIFFICULTY_STYLE = {
    Easy: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    Medium: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    Hard: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
};

export const Difficulty = ({ value }) => <span className={`chip ${DIFFICULTY_STYLE[value] ?? ''}`}>{value}</span>;
Difficulty.propTypes = { value: PropTypes.string };

export const Coins = ({ value, sign = false, className = '' }) => (
    <span className={`inline-flex items-center gap-1.5 font-semibold tabular-nums text-amber-300 ${className}`}>
        <FaCoins aria-hidden="true" />
        {sign && '+'}{value.toLocaleString()}
        <span className="sr-only"> coins</span>
    </span>
);
Coins.propTypes = { value: PropTypes.number.isRequired, sign: PropTypes.bool, className: PropTypes.string };

export const Streak = ({ count }) => (
    <span
        title={count ? `${count}-day streak` : 'Complete something today to start a streak'}
        className={`inline-flex items-center gap-1.5 font-semibold tabular-nums ${count ? 'text-orange-300' : 'text-slate-400'}`}
    >
        <FaFire aria-hidden="true" />
        {count}
        <span className="sr-only"> day streak</span>
    </span>
);
Streak.propTypes = { count: PropTypes.number.isRequired };

export const LevelBadge = ({ level, size = 'sm' }) => (
    <span
        className={`hex inline-flex shrink-0 items-center justify-center bg-teal-400 font-display font-bold leading-none text-slate-950 ${
            size === 'lg' ? 'h-24 w-24 text-5xl' : 'h-9 w-9 text-lg'
        }`}
    >
        <span className="sr-only">Level </span>{level}
    </span>
);
LevelBadge.propTypes = { level: PropTypes.number.isRequired, size: PropTypes.oneOf(['sm', 'lg']) };

export const ProgressBar = ({ value, max, label, tone = 'bg-teal-400', className = 'h-3' }) => {
    const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={value}
            className={`track w-full ${className}`}
        >
            <div className={`h-full transition-[width] duration-700 ease-out ${tone}`} style={{ width: `${percent}%` }} />
        </div>
    );
};
ProgressBar.propTypes = {
    value: PropTypes.number.isRequired,
    max: PropTypes.number.isRequired,
    label: PropTypes.string.isRequired,
    tone: PropTypes.string,
    className: PropTypes.string,
};

const BADGE_ICONS = {
    'badge-spark': FaStar,
    'badge-bolt': FaBolt,
    'badge-summit': FaMountain,
    'badge-shield': FaShieldAlt,
    'badge-crown': FaCrown,
    'badge-diamond': FaGem,
};
export const BadgeIcon = ({ id, className }) => {
    const Icon = BADGE_ICONS[id] ?? FaStar;
    return <Icon aria-hidden="true" className={className} />;
};
BadgeIcon.propTypes = { id: PropTypes.string, className: PropTypes.string };

/** Image that degrades to a designed tile when it is missing or fails to load. */
export const SmartImage = ({ src, alt, className = '', icon: Icon = FaDumbbell }) => {
    const [failedSrc, setFailedSrc] = useState(null);
    if (!src || failedSrc === src) {
        return (
            <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-slate-800 to-teal-950 ${className}`}>
                <Icon aria-hidden="true" className="h-1/3 max-h-20 w-1/3 max-w-20 text-teal-400/60" />
            </div>
        );
    }
    return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(src)} className={className} />;
};
SmartImage.propTypes = {
    src: PropTypes.string,
    alt: PropTypes.string.isRequired,
    className: PropTypes.string,
    icon: PropTypes.elementType,
};

export const Avatar = ({ user, badge, size = 'h-9 w-9 text-sm' }) => {
    const [failedSrc, setFailedSrc] = useState(null);
    const initials = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    return (
        <span className="relative inline-flex shrink-0">
            {user.photoURL && failedSrc !== user.photoURL ? (
                <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setFailedSrc(user.photoURL)}
                    className={`${size} rounded-full object-cover ring-2 ring-teal-400/60`}
                />
            ) : (
                <span className={`${size} inline-flex items-center justify-center rounded-full bg-slate-700 font-semibold text-teal-200 ring-2 ring-teal-400/60`}>
                    {initials}
                </span>
            )}
            {badge && (
                <span className="absolute -bottom-1 -right-1 flex h-2/5 min-h-4 w-2/5 min-w-4 items-center justify-center rounded-full bg-amber-300 text-slate-950">
                    <BadgeIcon id={badge} className="h-3/5 w-3/5" />
                </span>
            )}
        </span>
    );
};
Avatar.propTypes = { user: PropTypes.object.isRequired, badge: PropTypes.string, size: PropTypes.string };

export const PageHeader = ({ title, children, action }) => (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
            <h1 className="heading text-4xl sm:text-5xl">{title}</h1>
            {children && <p className="mt-2 max-w-2xl text-slate-400">{children}</p>}
        </div>
        {action}
    </header>
);
PageHeader.propTypes = { title: PropTypes.node.isRequired, children: PropTypes.node, action: PropTypes.node };

export const EmptyState = ({ title, children, action }) => (
    <div className="rounded-2xl border border-dashed border-slate-700 px-6 py-12 text-center">
        <h3 className="heading text-2xl">{title}</h3>
        {children && <p className="mx-auto mt-2 max-w-md text-slate-400">{children}</p>}
        {action && <div className="mt-5">{action}</div>}
    </div>
);
EmptyState.propTypes = { title: PropTypes.string.isRequired, children: PropTypes.node, action: PropTypes.node };

export const CardSkeletons = ({ count = 6, className = 'h-56' }) => (
    <div role="status" className="card-grid">
        <span className="sr-only">Loading</span>
        {Array.from({ length: count }, (_, i) => (
            <div key={i} className={`skeleton ${className}`} />
        ))}
    </div>
);
CardSkeletons.propTypes = { count: PropTypes.number, className: PropTypes.string };

export const LoadError = ({ what, onRetry }) => (
    <EmptyState
        title={`Could not load ${what}`}
        action={<button type="button" className="btn btn-primary" onClick={onRetry}>Try again</button>}
    >
        Check your connection and try again.
    </EmptyState>
);
LoadError.propTypes = { what: PropTypes.string.isRequired, onRetry: PropTypes.func.isRequired };

export const Tabs = ({ tabs, value, onChange, label }) => (
    <div role="group" aria-label={label} className="mb-6 flex gap-1 overflow-x-auto rounded-xl bg-slate-900/70 p-1 sm:w-fit">
        {tabs.map((tab) => (
            <button
                key={tab.id}
                type="button"
                aria-pressed={tab.id === value}
                onClick={() => onChange(tab.id)}
                className={`flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tab.id === value ? 'bg-teal-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
            >
                {tab.label}
            </button>
        ))}
    </div>
);
Tabs.propTypes = {
    tabs: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string, label: PropTypes.string })).isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    label: PropTypes.string.isRequired,
};

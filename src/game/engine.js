// Pure game rules. Every action takes (state, payload, now) and returns
// { state, events }; nothing here touches React, storage or the network.

import {
    BADGES, BOOSTS, CATEGORIES, DAILY_TIERS, DIFFICULTIES, LEVEL_UP_BONUS,
    MAX_FREEZES, RANKS, WEEKLY_CHALLENGES, WORKOUT_CATEGORIES,
} from './catalog.js';
import { dayKey, dayNumber, daysBetween, isDayKey, keyFromNumber, weekStart } from './dates.js';

const STATE_VERSION = 1;
const MAX_XP = 10_000_000;
const MAX_COINS = 10_000_000;
const MAX_LOG = 3000;
const MAX_CLAIMS = 120;

/** A rule violation with a message that is safe to show to the user. */
export class GameError extends Error {}

/* ---------- levels ---------- */

/** Total XP needed to reach a level: 0, 200, 500, 900, 1400 ... */
export const xpForLevel = (level) => 50 * (level - 1) * (level + 2);

export const levelFromXp = (xp) => {
    let level = 1;
    while (xpForLevel(level + 1) <= xp) level += 1;
    return level;
};

export const rankForLevel = (level) =>
    RANKS.reduce((current, rank) => (level >= rank.level ? rank : current), RANKS[0]);

export const levelProgress = (xp) => {
    const level = levelFromXp(xp);
    const floor = xpForLevel(level);
    const needed = xpForLevel(level + 1) - floor;
    const into = xp - floor;
    return {
        level,
        into,
        needed,
        remaining: needed - into,
        percent: Math.min(100, (into / needed) * 100),
        rank: rankForLevel(level).title,
        nextRank: RANKS.find((rank) => rank.level > level) ?? null,
    };
};

/* ---------- state ---------- */

export const createState = () => ({
    version: STATE_VERSION,
    xp: 0,
    coins: 0,
    streak: { count: 0, best: 0, lastDay: null, freezes: 0 },
    board: [],
    log: [],
    totals: { completed: 0, workouts: 0, categories: {} },
    claims: [],
    redemptions: [],
    customRewards: [],
    equippedBadge: null,
    sound: true,
    pendingTaskIds: [],
    pendingGearIds: [],
});

const int = (value, max = Number.MAX_SAFE_INTEGER, min = 0) => {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};
const list = (value) => (Array.isArray(value) ? value : []);
const object = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const day = (value) => (isDayKey(value) ? value : null);
const uniqueBy = (items, key) => {
    const seen = new Set();
    return items.filter((item) => {
        const k = key(item);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
    });
};

const cleanItem = (raw) => {
    const item = object(raw);
    if (typeof item.id !== 'string' || !text(item.name, 80)) return null;
    const difficulty = DIFFICULTIES[item.difficulty] ? item.difficulty : 'Easy';
    return {
        id: item.id,
        catalogId: Number.isInteger(item.catalogId) ? item.catalogId : null,
        name: text(item.name, 80),
        category: CATEGORIES.includes(item.category) ? item.category : 'Wellness',
        difficulty,
        duration: text(item.duration, 40),
        repeat: item.repeat === 'once' ? 'once' : 'daily',
        xp: int(item.xp, 500) || DIFFICULTIES[difficulty].xp,
        coins: int(item.coins, 200) || DIFFICULTIES[difficulty].coins,
        lastDone: day(item.lastDone),
    };
};

const cleanLog = (raw) => {
    const entry = object(raw);
    if (!day(entry.day) || !text(entry.name, 80)) return null;
    return {
        id: String(entry.id),
        itemId: String(entry.itemId ?? ''),
        catalogId: Number.isInteger(entry.catalogId) ? entry.catalogId : null,
        name: text(entry.name, 80),
        category: CATEGORIES.includes(entry.category) ? entry.category : 'Wellness',
        difficulty: DIFFICULTIES[entry.difficulty] ? entry.difficulty : 'Easy',
        xp: int(entry.xp, 500),
        coins: int(entry.coins, 200),
        day: entry.day,
        at: int(entry.at),
    };
};

const cleanRedemption = (raw) => {
    const entry = object(raw);
    if (!text(entry.name, 80) || !['badge', 'boost', 'gear', 'custom'].includes(entry.type)) return null;
    return {
        id: String(entry.id),
        rewardId: entry.rewardId,
        type: entry.type,
        name: text(entry.name, 80),
        cost: int(entry.cost, MAX_COINS),
        at: int(entry.at),
        imported: entry.imported === true,
    };
};

const cleanCustomReward = (raw) => {
    const reward = object(raw);
    if (!text(reward.name, 60)) return null;
    return { id: String(reward.id), name: text(reward.name, 60), cost: int(reward.cost, 100000, 1) };
};

/** Rebuild a trustworthy state from anything: partial, tampered or NaN-ridden. */
export const sanitizeState = (raw) => {
    const s = object(raw);
    const streak = object(s.streak);
    const totals = object(s.totals);
    const categories = {};
    for (const name of CATEGORIES) {
        const n = int(object(totals.categories)[name]);
        if (n) categories[name] = n;
    }
    const lastDay = day(streak.lastDay);
    const count = lastDay ? int(streak.count, 100000) : 0;
    const redemptions = list(s.redemptions).map(cleanRedemption).filter(Boolean);
    const ownsBadge = redemptions.some((r) => r.type === 'badge' && r.rewardId === s.equippedBadge);
    return {
        version: STATE_VERSION,
        xp: int(s.xp, MAX_XP),
        coins: int(s.coins, MAX_COINS),
        streak: {
            count,
            best: Math.max(count, int(streak.best, 100000)),
            lastDay,
            freezes: int(streak.freezes, MAX_FREEZES),
        },
        board: uniqueBy(list(s.board).map(cleanItem).filter(Boolean), (i) => i.id),
        log: uniqueBy(list(s.log).map(cleanLog).filter(Boolean), (l) => l.id).slice(0, MAX_LOG),
        totals: { completed: int(totals.completed), workouts: int(totals.workouts), categories },
        claims: [...new Set(list(s.claims).filter((c) => typeof c === 'string'))].slice(-MAX_CLAIMS),
        redemptions,
        customRewards: uniqueBy(list(s.customRewards).map(cleanCustomReward).filter(Boolean), (r) => r.id),
        equippedBadge: ownsBadge ? s.equippedBadge : null,
        sound: s.sound !== false,
        pendingTaskIds: list(s.pendingTaskIds).filter(Number.isInteger),
        pendingGearIds: list(s.pendingGearIds).filter(Number.isInteger),
    };
};

/* ---------- derived values ---------- */

/** The streak as it stands today: 0 once a gap is wider than the freezes held. */
export const activeStreak = (streak, today) => {
    if (!streak.lastDay) return 0;
    return daysBetween(streak.lastDay, today) <= 1 + streak.freezes ? streak.count : 0;
};

export const isDone = (item, today) =>
    item.repeat === 'once' ? item.lastDone !== null : item.lastDone === today;

export const isWorkout = (category) => WORKOUT_CATEGORIES.includes(category);

/** Gear keeps its catalogue price ranking: $99.99 becomes 500 coins. */
export const gearCost = (price) => Math.max(50, Math.round((Number(price) || 0) / 2) * 10);

const METRICS = {
    count: (entries) => entries.length,
    xp: (entries) => entries.reduce((sum, e) => sum + e.xp, 0),
    categories: (entries) => new Set(entries.map((e) => e.category)).size,
    days: (entries) => new Set(entries.map((e) => e.day)).size,
    tough: (entries) => entries.filter((e) => e.difficulty !== 'Easy').length,
    workouts: (entries) => entries.filter((e) => isWorkout(e.category)).length,
};

export const getChallenges = (state, today) => {
    const build = (period, from, challenges) => {
        const entries = state.log.filter((e) => e.day >= from && e.day <= today);
        return challenges.map((challenge) => {
            const key = `${from}:${challenge.id}`;
            const value = Math.min(challenge.target, METRICS[challenge.metric](entries));
            return {
                ...challenge,
                key,
                period,
                value,
                complete: value >= challenge.target,
                claimed: state.claims.includes(key),
            };
        });
    };
    const n = dayNumber(today);
    return {
        daily: build('daily', today, DAILY_TIERS.map((tier) => tier[n % tier.length])),
        weekly: build('weekly', weekStart(today), WEEKLY_CHALLENGES),
    };
};

export const getStats = (state, today) => {
    const n = dayNumber(today);
    const week = Array.from({ length: 7 }, (_, i) => {
        const key = keyFromNumber(n - 6 + i);
        const entries = state.log.filter((e) => e.day === key);
        return { day: key, count: entries.length, xp: entries.reduce((sum, e) => sum + e.xp, 0) };
    });
    const categories = Object.entries(state.totals.categories)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
    return { week, categories };
};

/* ---------- actions ---------- */

let sequence = 0;
const newId = (now) => {
    sequence += 1;
    return `${now.getTime().toString(36)}-${sequence.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
};

const earn = (state, xp, coins) => {
    const before = levelFromXp(state.xp);
    const nextXp = int(state.xp + xp, MAX_XP);
    const after = levelFromXp(nextXp);
    const bonus = (after - before) * LEVEL_UP_BONUS;
    const events = [{ type: 'reward', xp, coins }];
    if (after > before) {
        const rank = rankForLevel(after).title;
        events.push({ type: 'levelUp', level: after, rank, newRank: rank !== rankForLevel(before).title, bonus });
    }
    return { state: { ...state, xp: nextXp, coins: int(state.coins + coins + bonus, MAX_COINS) }, events };
};

const advanceStreak = (streak, today) => {
    const gap = streak.lastDay ? daysBetween(streak.lastDay, today) : null;
    // Same day, or the device clock moved backwards: leave the streak alone.
    if (gap !== null && gap <= 0) return { streak, used: 0 };
    const missed = gap === null ? 0 : gap - 1;
    const kept = gap !== null && missed <= streak.freezes;
    const count = kept ? streak.count + 1 : 1;
    const used = kept ? missed : 0;
    return {
        streak: { count, best: Math.max(streak.best, count), lastDay: today, freezes: streak.freezes - used },
        used,
    };
};

const boardItemFromWorkout = (workout, state, now) => cleanItem({
    id: newId(now),
    catalogId: workout.id,
    name: workout.name,
    category: workout.type,
    difficulty: workout.difficulty,
    duration: workout.duration,
    repeat: 'daily',
    xp: workout.Exp,
    coins: DIFFICULTIES[workout.difficulty]?.coins,
    // Removing and re-adding a workout must not allow a second reward today.
    lastDone: state.log.find((e) => e.catalogId === workout.id)?.day ?? null,
});

const readTask = ({ name, category, difficulty, duration, repeat }) => {
    const clean = text(name, 80);
    if (!clean) throw new GameError('Give your task a name.');
    if (!CATEGORIES.includes(category)) throw new GameError('Choose a category.');
    if (!DIFFICULTIES[difficulty]) throw new GameError('Choose a difficulty.');
    return {
        name: clean,
        category,
        difficulty,
        duration: text(duration, 40),
        repeat: repeat === 'once' ? 'once' : 'daily',
        ...DIFFICULTIES[difficulty],
    };
};

const only = (state) => ({ state, events: [] });

export const actions = {
    addWorkout(state, { workout }, now) {
        if (state.board.some((i) => i.catalogId === workout.id)) {
            throw new GameError(`${workout.name} is already on your board.`);
        }
        return only({ ...state, board: [boardItemFromWorkout(workout, state, now), ...state.board] });
    },

    createTask(state, payload, now) {
        const item = { id: newId(now), catalogId: null, lastDone: null, ...readTask(payload) };
        return only({ ...state, board: [item, ...state.board] });
    },

    removeItem(state, { id }) {
        return only({ ...state, board: state.board.filter((i) => i.id !== id) });
    },

    completeItem(state, { id }, now) {
        const today = dayKey(now);
        const item = state.board.find((i) => i.id === id);
        if (!item) throw new GameError('That item is no longer on your board.');
        if (isDone(item, today)) throw new GameError(`${item.name} is already done.`);

        const { streak, used } = advanceStreak(state.streak, today);
        const entry = {
            id: newId(now), itemId: item.id, catalogId: item.catalogId, name: item.name,
            category: item.category, difficulty: item.difficulty, xp: item.xp, coins: item.coins,
            day: today, at: now.getTime(),
        };
        const { categories } = state.totals;
        const result = earn(
            {
                ...state,
                streak,
                board: state.board.map((i) => (i.id === id ? { ...i, lastDone: today } : i)),
                log: [entry, ...state.log].slice(0, MAX_LOG),
                totals: {
                    completed: state.totals.completed + 1,
                    workouts: state.totals.workouts + (isWorkout(item.category) ? 1 : 0),
                    categories: { ...categories, [item.category]: (categories[item.category] ?? 0) + 1 },
                },
            },
            item.xp,
            item.coins,
        );
        if (streak !== state.streak && streak.count > 1) result.events.push({ type: 'streak', count: streak.count });
        if (used > 0) result.events.push({ type: 'freezeUsed', used });
        return result;
    },

    claimChallenge(state, { key }, now) {
        const { daily, weekly } = getChallenges(state, dayKey(now));
        const challenge = [...daily, ...weekly].find((c) => c.key === key);
        if (!challenge) throw new GameError('That challenge has expired.');
        if (challenge.claimed) throw new GameError('You already claimed this reward.');
        if (!challenge.complete) throw new GameError('Finish the challenge to claim its reward.');
        return earn({ ...state, claims: [...state.claims, key].slice(-MAX_CLAIMS) }, challenge.xp, challenge.coins);
    },

    redeem(state, { type, id, gear }, now) {
        const reward = {
            badge: () => BADGES.find((b) => b.id === id),
            boost: () => BOOSTS.find((b) => b.id === id),
            gear: () => gear && { id: gear.id, name: gear.name, cost: gearCost(gear.price) },
            custom: () => state.customRewards.find((r) => r.id === id),
        }[type]?.();
        if (!reward) throw new GameError('That reward is not available.');
        const unique = type === 'badge' || type === 'gear';
        if (unique && state.redemptions.some((r) => r.type === type && r.rewardId === reward.id)) {
            throw new GameError(`You already own ${reward.name}.`);
        }
        if (type === 'boost' && state.streak.freezes >= MAX_FREEZES) {
            throw new GameError(`You can hold up to ${MAX_FREEZES} streak freezes.`);
        }
        if (state.coins < reward.cost) {
            throw new GameError(`You need ${reward.cost - state.coins} more coins for ${reward.name}.`);
        }
        const entry = {
            id: newId(now), rewardId: reward.id, type, name: reward.name,
            cost: reward.cost, at: now.getTime(), imported: false,
        };
        return {
            state: {
                ...state,
                coins: state.coins - reward.cost,
                streak: type === 'boost' ? { ...state.streak, freezes: state.streak.freezes + 1 } : state.streak,
                equippedBadge: type === 'badge' ? reward.id : state.equippedBadge,
                redemptions: [entry, ...state.redemptions],
            },
            events: [{ type: 'redeemed', name: reward.name }],
        };
    },

    addCustomReward(state, { name, cost }, now) {
        const clean = text(name, 60);
        const price = Number(cost);
        if (!clean) throw new GameError('Give your reward a name.');
        if (!Number.isInteger(price) || price < 1 || price > 100000) {
            throw new GameError('Set a whole-number cost between 1 and 100,000 coins.');
        }
        return only({ ...state, customRewards: [...state.customRewards, { id: newId(now), name: clean, cost: price }] });
    },

    removeCustomReward(state, { id }) {
        return only({ ...state, customRewards: state.customRewards.filter((r) => r.id !== id) });
    },

    equipBadge(state, { id }) {
        if (id !== null && !state.redemptions.some((r) => r.type === 'badge' && r.rewardId === id)) {
            throw new GameError('Redeem this badge before equipping it.');
        }
        return only({ ...state, equippedBadge: id });
    },

    setSound(state, { on }) {
        return only({ ...state, sound: Boolean(on) });
    },

    /** Turn ids carried over from the old storage format into real entries. */
    resolveImport(state, { workouts, gear }, now) {
        const onBoard = new Set(state.board.map((i) => i.catalogId));
        const owned = new Set(state.redemptions.filter((r) => r.type === 'gear').map((r) => r.rewardId));
        const items = workouts
            .filter((w) => state.pendingTaskIds.includes(w.id) && !onBoard.has(w.id))
            .map((w) => boardItemFromWorkout(w, state, now));
        const orders = gear
            .filter((g) => state.pendingGearIds.includes(g.id) && !owned.has(g.id))
            .map((g) => ({ id: newId(now), rewardId: g.id, type: 'gear', name: g.name, cost: 0, at: now.getTime(), imported: true }));
        return only({
            ...state,
            board: [...state.board, ...items],
            redemptions: [...state.redemptions, ...orders],
            pendingTaskIds: [],
            pendingGearIds: [],
        });
    },
};

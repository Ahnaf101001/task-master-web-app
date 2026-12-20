import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
    activeStreak, createState, GameError, gearCost, getChallenges, getStats, levelFromXp,
    levelProgress, rankForLevel, sanitizeState, xpForLevel,
} from '../src/game/engine.js';
import { CATEGORIES, DIFFICULTIES } from '../src/game/catalog.js';
import { dayKey, daysBetween, weekStart } from '../src/game/dates.js';
import { createGameStore, storageKey } from '../src/game/store.js';

const json = (name) => JSON.parse(readFileSync(new URL(`../public/${name}.json`, import.meta.url), 'utf8'));
const workouts = json('tasks');
const gear = json('shops');
const at = (d, h = 12) => new Date(2026, 2, d, h);

const fakeStorage = (seed = {}) => {
    const map = new Map(Object.entries(seed));
    return {
        getItem: (k) => (map.has(k) ? map.get(k) : null),
        setItem: (k, v) => map.set(k, String(v)),
    };
};
const seeded = (patch) => fakeStorage({ [storageKey('a')]: JSON.stringify({ ...createState(), ...patch }) });
const withTask = (store, when = at(1), extra = {}) => {
    store.dispatch('createTask', { name: 'Read', category: 'Learning', difficulty: 'Easy', repeat: 'daily', ...extra }, when);
    return store.getSnapshot().board[0].id;
};

test('level thresholds are deterministic and continuous', () => {
    assert.deepEqual([1, 2, 3, 4, 5].map(xpForLevel), [0, 200, 500, 900, 1400]);
    for (let l = 1; l < 60; l += 1) {
        assert.equal(levelFromXp(xpForLevel(l)), l);
        assert.equal(levelFromXp(xpForLevel(l + 1) - 1), l);
    }
    assert.equal(levelProgress(350).percent, 50);
    assert.equal(rankForLevel(4).title, 'Challenger');
});

test('completing pays once per day and survives a reload', () => {
    const storage = fakeStorage();
    const store = createGameStore('a', storage);
    const id = withTask(store);
    store.dispatch('completeItem', { id }, at(1));
    assert.throws(() => store.dispatch('completeItem', { id }, at(1, 23)), GameError);
    assert.equal(createGameStore('a', storage).getSnapshot().xp, 40);
    store.dispatch('completeItem', { id }, at(2));
    assert.equal(store.getSnapshot().xp, 80);
});

test('one-off tasks can never be repeated', () => {
    const store = createGameStore('a', fakeStorage());
    const id = withTask(store, at(1), { repeat: 'once' });
    store.dispatch('completeItem', { id }, at(1));
    assert.throws(() => store.dispatch('completeItem', { id }, at(5)), GameError);
});

test('re-adding a library workout does not allow a second reward that day', () => {
    const store = createGameStore('a', fakeStorage());
    const workout = workouts[0];
    store.dispatch('addWorkout', { workout }, at(1));
    assert.throws(() => store.dispatch('addWorkout', { workout }, at(1)), GameError);
    let { id } = store.getSnapshot().board[0];
    store.dispatch('completeItem', { id }, at(1));
    store.dispatch('removeItem', { id });
    store.dispatch('addWorkout', { workout }, at(1));
    ({ id } = store.getSnapshot().board[0]);
    assert.throws(() => store.dispatch('completeItem', { id }, at(1)), GameError);
});

test('streak grows daily, freezes cover a miss, and a gap resets it', () => {
    const store = createGameStore('a', fakeStorage());
    const id = withTask(store);
    for (let d = 1; d <= 10; d += 1) store.dispatch('completeItem', { id }, at(d, d % 2 ? 1 : 23));
    assert.equal(store.getSnapshot().streak.count, 10);
    assert.equal(activeStreak(store.getSnapshot().streak, dayKey(at(11))), 10);
    assert.equal(activeStreak(store.getSnapshot().streak, dayKey(at(12))), 0);

    store.dispatch('redeem', { type: 'boost', id: 'streak-freeze' }, at(10));
    const events = store.dispatch('completeItem', { id }, at(12));
    assert.ok(events.some((e) => e.type === 'freezeUsed'));
    assert.equal(store.getSnapshot().streak.count, 11);
    assert.equal(store.getSnapshot().streak.freezes, 0);

    store.dispatch('completeItem', { id }, at(20));
    assert.equal(store.getSnapshot().streak.count, 1);
    assert.equal(store.getSnapshot().streak.best, 11);
});

test('a clock moved backwards does not damage the streak', () => {
    const store = createGameStore('a', fakeStorage());
    const id = withTask(store);
    for (const d of [5, 6, 3]) store.dispatch('completeItem', { id }, at(d));
    assert.equal(store.getSnapshot().streak.count, 2);
    assert.equal(store.getSnapshot().streak.lastDay, dayKey(at(6)));
});

test('level-up fires once and pays its bonus', () => {
    const store = createGameStore('a', seeded({ xp: 190 }));
    const id = withTask(store);
    const events = store.dispatch('completeItem', { id }, at(1));
    assert.equal(events.filter((e) => e.type === 'levelUp').length, 1);
    assert.equal(store.getSnapshot().coins, 10 + 50);
});

test('challenges unlock, claim once, and reset with the period', () => {
    const store = createGameStore('a', fakeStorage());
    for (let i = 0; i < 4; i += 1) {
        const id = withTask(store, at(3), { name: `T${i}`, difficulty: 'Hard', category: CATEGORIES[i] });
        store.dispatch('completeItem', { id }, at(3));
    }
    const { daily } = getChallenges(store.getSnapshot(), dayKey(at(3)));
    assert.equal(daily.length, 3);
    assert.ok(daily.every((c) => c.complete && !c.claimed));
    store.dispatch('claimChallenge', { key: daily[0].key }, at(3));
    assert.throws(() => store.dispatch('claimChallenge', { key: daily[0].key }, at(3)), /already claimed/);
    assert.throws(() => store.dispatch('claimChallenge', { key: daily[1].key }, at(4)), /expired/);
    assert.ok(getChallenges(store.getSnapshot(), dayKey(at(4))).daily.every((c) => c.value === 0));
});

test('redemption never overdraws and never sells a unique item twice', () => {
    const store = createGameStore('a', seeded({ coins: 100 }));
    store.dispatch('redeem', { type: 'badge', id: 'badge-spark' });
    assert.equal(store.getSnapshot().coins, 40);
    assert.equal(store.getSnapshot().equippedBadge, 'badge-spark');
    assert.throws(() => store.dispatch('redeem', { type: 'badge', id: 'badge-spark' }), /already own/);
    assert.throws(() => store.dispatch('redeem', { type: 'badge', id: 'badge-bolt' }), /80 more coins/);
    assert.throws(() => store.dispatch('addCustomReward', { name: 'Free', cost: -5 }), GameError);
    assert.throws(() => store.dispatch('addCustomReward', { name: 'Free', cost: 'abc' }), GameError);
    store.dispatch('addCustomReward', { name: 'Film night', cost: 20 });
    const { id } = store.getSnapshot().customRewards[0];
    store.dispatch('redeem', { type: 'custom', id });
    store.dispatch('redeem', { type: 'custom', id });
    assert.throws(() => store.dispatch('redeem', { type: 'custom', id }), /more coins/);
    assert.equal(store.getSnapshot().coins, 0);
    assert.equal(store.getSnapshot().redemptions.length, 3);
});

test('damaged values are repaired, never shown as NaN or negative', () => {
    const s = sanitizeState({ xp: 'NaN', coins: -50, streak: { count: 9 }, board: [null, { id: 'x' }], log: 'no', claims: {} });
    assert.equal(s.xp, 0);
    assert.equal(s.coins, 0);
    assert.equal(s.streak.count, 0);
    assert.deepEqual(s.board, []);
    assert.deepEqual(s.log, []);
    assert.ok(getStats(s, '2026-03-01').week.every((d) => d.xp === 0));
});

test('unreadable storage is backed up and reported', () => {
    const storage = fakeStorage({ [storageKey('a')]: '{oops' });
    const store = createGameStore('a', storage);
    assert.match(store.getProblem(), /backup/);
    assert.equal(storage.getItem(`${storageKey('a')}:corrupt`), '{oops');
});

test('blocked storage falls back to memory', () => {
    const store = createGameStore('a', {
        getItem: () => null,
        setItem: () => { throw new Error('quota'); },
    });
    const id = withTask(store);
    store.dispatch('completeItem', { id }, at(1));
    assert.equal(store.getSnapshot().xp, 40);
    assert.match(store.getProblem(), /blocking storage/);
});

test('two tabs add to each other and two users stay separate', () => {
    const storage = fakeStorage();
    const tab1 = createGameStore('a', storage);
    const tab2 = createGameStore('a', storage);
    withTask(tab1, at(1), { name: 'One' });
    withTask(tab2, at(1), { name: 'Two' });
    assert.equal(tab2.getSnapshot().board.length, 2);
    assert.equal(createGameStore('b', storage).getSnapshot().board.length, 0);
});

test('legacy progress moves to the first account only and keeps its level', () => {
    const storage = fakeStorage({ level: '4', experience: '250', tasks_to_buy: '[1,2,2]', shops_to_buy: '[3]' });
    const store = createGameStore('a', storage);
    assert.equal(store.getSnapshot().xp, 3250);
    store.dispatch('resolveImport', { workouts, gear });
    const s = store.getSnapshot();
    assert.deepEqual(s.board.map((i) => i.name), ['Walking', 'Swimming']);
    assert.equal(s.redemptions[0].cost, 0);
    assert.equal(createGameStore('b', storage).getSnapshot().xp, 0);
    const veteran = createGameStore('c', fakeStorage({ level: '40', experience: '0' }));
    assert.ok(levelFromXp(veteran.getSnapshot().xp) >= 40);
    const broken = createGameStore('d', fakeStorage({ level: 'NaN', experience: 'NaN' }));
    assert.equal(broken.getSnapshot().xp, 0);
});

test('date helpers', () => {
    assert.equal(daysBetween('2026-02-28', '2026-03-01'), 1);
    assert.equal(weekStart('2026-03-01'), '2026-02-23');
    assert.equal(weekStart('2026-03-02'), '2026-03-02');
});

test('shipped catalog data is valid', () => {
    for (const w of workouts) {
        assert.ok(CATEGORIES.includes(w.type) && DIFFICULTIES[w.difficulty] && w.Exp > 0, w.name);
    }
    for (const g of gear) assert.ok(gearCost(g.price) >= 50, g.name);
    for (const set of [workouts, gear, json('events')]) {
        assert.equal(new Set(set.map((x) => x.id)).size, set.length);
    }
});

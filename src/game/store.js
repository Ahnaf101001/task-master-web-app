// Per-user persistence. Each dispatch re-reads storage before applying the
// action, so two open tabs add to each other instead of overwriting.

import { actions, createState, sanitizeState, xpForLevel } from './engine.js';

const LEGACY_OWNER = 'taskmaster:legacy-owner';
const BLOCKED = 'Your browser is blocking storage, so progress will be lost when you close this tab.';
const UNREADABLE = 'Your saved progress could not be read, so a fresh profile was started. A backup was kept in this browser.';

export const storageKey = (uid) => `taskmaster:v1:${uid}`;

const readIds = (storage, key) => {
    try {
        const ids = JSON.parse(storage.getItem(key) ?? '[]');
        return Array.isArray(ids) ? [...new Set(ids.filter(Number.isInteger))] : [];
    } catch {
        return [];
    }
};

/**
 * Earlier versions kept one shared, un-namespaced profile per browser. The first
 * account to sign in inherits it, never ending up below the level it had.
 */
const readLegacy = (storage) => {
    if (storage.getItem(LEGACY_OWNER)) return null;
    const level = Number.parseInt(storage.getItem('level'), 10);
    const experience = Number.parseInt(storage.getItem('experience'), 10);
    const pendingTaskIds = readIds(storage, 'tasks_to_buy');
    const pendingGearIds = readIds(storage, 'shops_to_buy');
    const oldLevel = level > 0 ? level : 1;
    const oldXp = experience > 0 ? experience : 0;
    if (oldLevel === 1 && !oldXp && !pendingTaskIds.length && !pendingGearIds.length) return null;
    return {
        ...createState(),
        xp: Math.max((oldLevel - 1) * 1000 + oldXp, xpForLevel(Math.min(oldLevel, 400))),
        pendingTaskIds,
        pendingGearIds,
    };
};

export const createGameStore = (uid, storage) => {
    const key = storageKey(uid);
    const subscribers = new Set();
    let problem = null;
    let memoryOnly = false;
    let lastRaw = null;
    let state = createState();

    const loseStorage = () => {
        memoryOnly = true;
        problem = BLOCKED;
    };

    const write = (next) => {
        state = next;
        if (memoryOnly) return;
        const raw = JSON.stringify(next);
        try {
            storage.setItem(key, raw);
            lastRaw = raw;
        } catch {
            loseStorage();
        }
    };

    const read = () => {
        if (memoryOnly) return;
        let raw;
        try {
            raw = storage.getItem(key);
        } catch {
            loseStorage();
            return;
        }
        if (raw === lastRaw) return;
        lastRaw = raw;
        if (raw === null) {
            state = createState();
            return;
        }
        try {
            state = sanitizeState(JSON.parse(raw));
        } catch {
            // Keep the unreadable data for recovery rather than destroying it.
            problem = UNREADABLE;
            try {
                storage.setItem(`${key}:corrupt`, raw);
            } catch {
                loseStorage();
            }
            write(createState());
        }
    };

    read();
    if (lastRaw === null && !memoryOnly) {
        const legacy = readLegacy(storage);
        if (legacy) {
            write(sanitizeState(legacy));
            if (!memoryOnly) storage.setItem(LEGACY_OWNER, uid);
        }
    }

    return {
        getSnapshot: () => state,
        getProblem: () => problem,
        subscribe(fn) {
            const onStorage = (event) => {
                // A null key means the whole storage area was cleared.
                if (event.key !== key && event.key !== null) return;
                read();
                fn();
            };
            subscribers.add(fn);
            globalThis.addEventListener?.('storage', onStorage);
            return () => {
                subscribers.delete(fn);
                globalThis.removeEventListener?.('storage', onStorage);
            };
        },
        /** Applies an action and returns its events. Throws GameError on rule violations. */
        dispatch(name, payload = {}, now = new Date()) {
            read();
            const result = actions[name](state, payload, now);
            write(result.state);
            subscribers.forEach((fn) => fn());
            return result.events;
        },
    };
};

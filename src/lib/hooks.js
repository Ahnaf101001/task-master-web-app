import { useCallback, useEffect, useState } from 'react';
import { dayKey } from '../game/dates';

export const usePageTitle = (title) => {
    useEffect(() => {
        document.title = title ? `${title} | TaskMaster` : 'TaskMaster | Train, level up, get rewarded';
    }, [title]);
};

/** Today's key, updated when midnight passes or a sleeping tab wakes up. */
export const useToday = () => {
    const [today, setToday] = useState(() => dayKey());
    useEffect(() => {
        const refresh = () => setToday(dayKey());
        const timer = setInterval(refresh, 30000);
        document.addEventListener('visibilitychange', refresh);
        return () => {
            clearInterval(timer);
            document.removeEventListener('visibilitychange', refresh);
        };
    }, []);
    return today;
};

const cache = new Map();

/** Loads one of the public JSON catalogues once per visit; failures can be retried. */
export const loadCatalog = (name) => {
    if (!cache.has(name)) {
        const request = fetch(`/${name}.json`)
            .then((response) => {
                if (!response.ok) throw new Error(`${name}.json returned ${response.status}`);
                return response.json();
            })
            .then((data) => {
                if (!Array.isArray(data)) throw new Error(`${name}.json is not a list`);
                return data;
            });
        request.catch(() => cache.delete(name));
        cache.set(name, request);
    }
    return cache.get(name);
};

export const useCatalog = (name) => {
    const [result, setResult] = useState({ status: 'loading', data: [] });
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let current = true;
        loadCatalog(name).then(
            (data) => current && setResult({ status: 'ready', data }),
            () => current && setResult({ status: 'error', data: [] }),
        );
        return () => {
            current = false;
        };
    }, [name, attempt]);

    const retry = useCallback(() => {
        setResult({ status: 'loading', data: [] });
        setAttempt((n) => n + 1);
    }, []);

    return { ...result, retry };
};

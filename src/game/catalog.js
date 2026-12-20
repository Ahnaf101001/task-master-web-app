// Static game data. Costs live here (not in the UI) so the engine stays the
// single authority on what anything is worth.

export const DIFFICULTIES = {
    Easy: { xp: 40, coins: 10 },
    Medium: { xp: 70, coins: 20 },
    Hard: { xp: 110, coins: 35 },
};

export const WORKOUT_CATEGORIES = [
    'Cardio', 'Strength', 'Resistance', 'Full body', 'Core', 'Flexibility', 'Low-impact',
];
export const TASK_CATEGORIES = ['Productivity', 'Wellness', 'Learning', 'Home'];
export const CATEGORIES = [...WORKOUT_CATEGORIES, ...TASK_CATEGORIES];

export const RANKS = [
    { level: 1, title: 'Rookie' },
    { level: 3, title: 'Challenger' },
    { level: 5, title: 'Athlete' },
    { level: 8, title: 'Contender' },
    { level: 12, title: 'Elite' },
    { level: 17, title: 'Champion' },
    { level: 25, title: 'Legend' },
];

export const LEVEL_UP_BONUS = 50;
export const MAX_FREEZES = 2;

export const BOOSTS = [
    {
        id: 'streak-freeze',
        name: 'Streak freeze',
        cost: 80,
        description: `Covers one missed day automatically. Hold up to ${MAX_FREEZES}.`,
    },
];

export const BADGES = [
    { id: 'badge-spark', name: 'Spark', cost: 60, description: 'For getting started.' },
    { id: 'badge-bolt', name: 'Bolt', cost: 120, description: 'Fast out of the blocks.' },
    { id: 'badge-summit', name: 'Summit', cost: 200, description: 'You keep climbing.' },
    { id: 'badge-shield', name: 'Iron shield', cost: 300, description: 'Steady under load.' },
    { id: 'badge-crown', name: 'Crown', cost: 500, description: 'Top of the podium.' },
    { id: 'badge-diamond', name: 'Diamond', cost: 800, description: 'Pressure made this.' },
];

// One challenge is drawn from each daily tier; the calendar day decides which,
// so every refresh shows the same three.
export const DAILY_TIERS = [
    [
        { id: 'd-count-1', name: 'First rep', description: 'Complete 1 task or workout', metric: 'count', target: 1, xp: 20, coins: 10 },
        { id: 'd-count-2', name: 'Double up', description: 'Complete 2 tasks or workouts', metric: 'count', target: 2, xp: 30, coins: 15 },
        { id: 'd-count-3', name: 'Hat-trick', description: 'Complete 3 tasks or workouts', metric: 'count', target: 3, xp: 40, coins: 20 },
    ],
    [
        { id: 'd-xp-100', name: 'Warm engine', description: 'Earn 100 XP from completions', metric: 'xp', target: 100, xp: 30, coins: 15 },
        { id: 'd-xp-150', name: 'Full throttle', description: 'Earn 150 XP from completions', metric: 'xp', target: 150, xp: 40, coins: 20 },
    ],
    [
        { id: 'd-variety-2', name: 'Cross-trainer', description: 'Finish 2 different categories', metric: 'categories', target: 2, xp: 40, coins: 20 },
        { id: 'd-tough-1', name: 'Step it up', description: 'Finish 1 Medium or Hard item', metric: 'tough', target: 1, xp: 35, coins: 20 },
        { id: 'd-workout-1', name: 'Get moving', description: 'Finish 1 workout', metric: 'workouts', target: 1, xp: 30, coins: 15 },
    ],
];

export const WEEKLY_CHALLENGES = [
    { id: 'w-count-10', name: 'Ten in the tank', description: 'Complete 10 tasks or workouts', metric: 'count', target: 10, xp: 120, coins: 60 },
    { id: 'w-xp-600', name: 'Volume week', description: 'Earn 600 XP from completions', metric: 'xp', target: 600, xp: 150, coins: 75 },
    { id: 'w-days-4', name: 'Show up', description: 'Be active on 4 different days', metric: 'days', target: 4, xp: 120, coins: 60 },
];

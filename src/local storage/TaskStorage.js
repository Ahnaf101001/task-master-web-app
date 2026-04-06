const getStoredTaskToAdd = () => {
    const storedTaskToAdd = localStorage.getItem('tasks_to_buy');
    if (storedTaskToAdd) {
        return JSON.parse(storedTaskToAdd);
    }
    return [];
};

const saveTaskToAdd = id => {
    const storedTasksToAdd = getStoredTaskToAdd();
    const exists = storedTasksToAdd.includes(id);
    if (!exists) {
        storedTasksToAdd.push(id);
        localStorage.setItem('tasks_to_buy', JSON.stringify(storedTasksToAdd));
    }
};

export { getStoredTaskToAdd, saveTaskToAdd };

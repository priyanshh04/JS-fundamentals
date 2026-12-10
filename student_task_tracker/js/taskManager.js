export let tasks = [];

// Store tasks received from the API
export const setTasks = (data) => {
    tasks = [...data];
};

// Add a new task
export const addTask = (title) => {

    const newTask = {
        id: Date.now(),
        title,
        completed: false
    };

    tasks = [...tasks, newTask];
};

// Delete a task
export const deleteTask = (id) => {

    tasks = tasks.filter(task => task.id !== id);
};

// Change completion status
export const toggleTask = (id) => {

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );
};

// Destructuring
export const getTaskDetails = ({ id, title, completed }) => {

    return `${id}: ${title} - ${completed}`;
};

// Filter and search tasks
export const filterTasks = (status, search = "") => {

    return tasks.filter(({ title, completed }) => {

        const matchesSearch = title.toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            status === "all" ||
            (status === "completed" && completed) ||
            (status === "pending" && !completed);

        return matchesSearch && matchesStatus;
    });
};

// Rest parameter
export const countTasks = (...taskArrays) => {

    return taskArrays.reduce(
        (total, arr) => total + arr.length, 0
    );
};

// Calculate statistics
export const getStatistics = () => {

    const completedTasks = tasks.filter(
        task => task.completed
    );

    const pendingTasks = tasks.filter(
        task => !task.completed
    );

    const total = countTasks(completedTasks, pendingTasks);

    const completed = completedTasks.length;
    const pending = pendingTasks.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return { total, completed, pending, percentage };
};
let tasks = [];

const getTasks = async () => {
    return [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const createTask = async (data) => {
    const task = {
        _id: Date.now().toString(),
        title: data.title,
        completed: Boolean(data.completed),
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    tasks.push(task);
    return task;
};

const findByIdAndUpdate = async (id, data) => {
    const task = tasks.find((item) => item._id === id);

    if (!task) return null;

    Object.assign(task, data, { updatedAt: new Date() });
    return task;
};

const findByIdAndDelete = async (id) => {
    const index = tasks.findIndex((item) => item._id === id);

    if (index === -1) return null;

    const [removedTask] = tasks.splice(index, 1);
    return removedTask;
};

module.exports = {
    find: getTasks,
    create: createTask,
    findByIdAndUpdate,
    findByIdAndDelete,
};
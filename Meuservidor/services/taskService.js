const { createTask } = require('../models/taskModel');

let tasks = [];
let idCounter = 1;

const taskService = {
    addTask: (title) => {
        const task = createTask(idCounter++, title);
        tasks.push(task);
        return task;
    },

    getAllTasks: () => {
        return tasks;
    },

    updateTask: (id, updates) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return null;
        
        if (updates.title !== undefined) task.title = updates.title;
        if (updates.completed !== undefined) task.completed = updates.completed;
        
        return task;
    },

    deleteTask: (id) => {
        const index = tasks.findIndex(t => t.id === id);
        if (index === -1) return false;
        
        tasks.splice(index, 1);
        return true;
    }
};

module.exports = taskService;
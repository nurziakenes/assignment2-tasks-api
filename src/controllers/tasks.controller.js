const model = require('../models/tasks.model');


async function getTasks(req, res) {
    const tasks = await model.getAll(req.query.status);

    res.status(200).json({
        count: tasks.length,
        data: tasks
    });
}


async function getTask(req, res) {
    const task = await model.getById(req.params.id);

    if (!task) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Task not found"
            }
        });
    }

    res.status(200).json({ data: task });
}


async function createTask(req, res) {
    const task = await model.create(req.body);

    res.set('Location', '/api/tasks/' + task.id);

    res.status(201).json({ data: task });
}


async function updateTask(req, res) {
    const partial = req.method === 'PATCH';

    const task = await model.update(
        req.params.id,
        req.body,
        partial
    );

    if (!task) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Task not found"
            }
        });
    }

    res.status(200).json({ data: task });
}


async function deleteTask(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Task not found"
            }
        });
    }

    res.status(204).end();
}


module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};
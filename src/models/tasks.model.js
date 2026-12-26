const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const filePath = path.join(__dirname, '../../data/tasks.json');


async function readAll() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.mkdir(path.dirname(filePath), {
                recursive: true
            });

            await fs.writeFile(filePath, '[]');
            return [];
        }

        throw error;
    }
}


async function writeAll(tasks) {
    await fs.writeFile(
        filePath,
        JSON.stringify(tasks, null, 2)
    );
}


async function getAll(status) {
    const tasks = await readAll();

    if (status === undefined) {
        return tasks;
    }

    if (typeof status !== 'string') {
        return [];
    }

    return tasks.filter(task =>
        task.status.toLowerCase() === status.toLowerCase()
    );
}


async function getById(id) {
    const tasks = await readAll();

    return tasks.find(task => task.id === id);
}


async function create(data) {
    const tasks = await readAll();
    const now = new Date().toISOString();

    const task = {
        ...cleanTask(data),
        id: randomUUID(),
        createdAt: now,
        updatedAt: now
    };

    tasks.push(task);

    await writeAll(tasks);

    return task;
}


async function update(id, data, partial = false) {
    const tasks = await readAll();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return null;
    }

    const oldTask = tasks[index];

    const task = {
        ...(partial ? oldTask : {}),
        ...cleanTask(data),
        id: oldTask.id,
        createdAt: oldTask.createdAt,
        updatedAt: new Date().toISOString()
    };

    tasks[index] = task;

    await writeAll(tasks);

    return task;
}


async function remove(id) {
    const tasks = await readAll();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);

    await writeAll(tasks);

    return true;
}


function validateTask(data, partial = false) {
    const errors = [];

    if (
        data === null ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        return ["Body must be a JSON object"];
    }

    if (!partial || data.title !== undefined) {
        if (data.title === undefined) {
            errors.push("title is required");
        } else if (
            typeof data.title !== 'string' ||
            data.title.trim().length < 1 ||
            data.title.length > 100
        ) {
            errors.push("title must be a string of 1-100 characters");
        }
    }

    if (!partial || data.status !== undefined) {
        if (data.status === undefined) {
            errors.push("status is required");
        } else if (
            !['todo', 'in-progress', 'done'].includes(data.status)
        ) {
            errors.push("status must be todo, in-progress or done");
        }
    }

    if (
        data.description !== undefined &&
        typeof data.description !== 'string'
    ) {
        errors.push("description must be a string");
    }

    if (data.dueDate !== undefined) {
        if (
            typeof data.dueDate !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(data.dueDate)
        ) {
            errors.push("dueDate must have YYYY-MM-DD format");
        } else {
            const date = new Date(data.dueDate);

            if (
                isNaN(date.getTime()) ||
                date.toISOString().slice(0, 10) !== data.dueDate
            ) {
                errors.push("dueDate must be a valid date");
            }
        }
    }

    return errors;
}


function cleanTask(data) {
    const task = {};

    const fields = [
        'title',
        'description',
        'status',
        'dueDate'
    ];

    for (const field of fields) {
        if (data[field] !== undefined) {
            task[field] = data[field];
        }
    }

    return task;
}


module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    validateTask
};
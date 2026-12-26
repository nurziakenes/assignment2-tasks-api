const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Tasks API with Express",
        variant: 0
    });
});
const taskRoutes = require('./routes/tasks.routes');

app.use('/api/tasks', taskRoutes);
module.exports = app;
const express = require('express');

const taskRoutes = require('./routes/tasks.routes');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const allowMethods = require('./middleware/allowMethods');

const app = express();


app.use(requestId);

app.use(logger);

app.use(express.json());


app.route('/')
    .all(allowMethods('GET'))
    .get((req, res) => {
        res.status(200).json({
            data: {
                name: "Kenes Nurziya",
                group: "SE-2536",
                variant: 0,
                resource: "Tasks",
                endpoints: [
                    "GET /",
                    "GET /api/tasks",
                    "GET /api/tasks/:id",
                    "POST /api/tasks",
                    "PUT /api/tasks/:id",
                    "PATCH /api/tasks/:id",
                    "DELETE /api/tasks/:id"
                ]
            }
        });
    });


app.use('/api/tasks', taskRoutes);

app.use(notFound);

app.use(errorHandler);


module.exports = app;
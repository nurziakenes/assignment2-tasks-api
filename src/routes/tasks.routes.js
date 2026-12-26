const express = require('express');

const controller = require('../controllers/tasks.controller');
const validate = require('../middleware/validate');
const allowMethods = require('../middleware/allowMethods');

const router = express.Router();


router.route('/')
    .all(allowMethods('GET', 'POST'))
    .get(controller.getTasks)
    .post(validate, controller.createTask);


router.route('/:id')
    .all(allowMethods('GET', 'PUT', 'PATCH', 'DELETE'))
    .get(controller.getTask)
    .put(validate, controller.updateTask)
    .patch(validate, controller.updateTask)
    .delete(controller.deleteTask);


module.exports = router;
const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/authMiddleware');

const { get_task, post_task, put_task, delete_task } = require('../controllers/taskController');


router.get('/tasks', requireAuth, get_task);

router.post('/tasks', requireAuth,post_task);


router.put('/tasks/:id', requireAuth,put_task);



router.delete('/tasks/:id', requireAuth,delete_task);

module.exports = router;

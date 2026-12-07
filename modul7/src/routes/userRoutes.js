const router = require('express').Router();
const users = require('../controllers/userController');
router.post('/', users.create);
router.get('/', users.list);
router.get('/:id', users.detail);
router.get('/:id/tasks', users.tasks);
module.exports = router;

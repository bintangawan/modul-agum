const router = require('express').Router();
const tasks = require('../controllers/taskController');
router.post('/', tasks.create);
router.get('/', tasks.list);
router.get('/:id', tasks.detail);
router.patch('/:id', tasks.update);
router.delete('/:id', tasks.remove);
module.exports = router;

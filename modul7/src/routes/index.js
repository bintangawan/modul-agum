const router = require('express').Router();
const tasks = require('../controllers/taskController');

router.use('/users', require('./userRoutes'));
router.use('/tasks', require('./taskRoutes'));

router.post('/catatan-tugas', tasks.create);
router.get('/catatan-tugas/:id', tasks.detail);
router.put('/catatan-tugas/:id', tasks.update);
router.delete('/catatan-tugas/:id', tasks.remove);

module.exports = router;

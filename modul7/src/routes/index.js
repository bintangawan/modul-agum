const router = require('express').Router();
router.use('/users', require('./userRoutes'));
router.use('/tasks', require('./taskRoutes'));
module.exports = router;

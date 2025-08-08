const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/tasks');

const router = express.Router();

const { protect } = require('../middleware/auth');

// Apply protection middleware to all routes
router.use(protect);

router.route('/stats').get(getTaskStats);
router.route('/').get(getTasks).post(createTask);
router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
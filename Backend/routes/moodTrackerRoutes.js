const express = require('express');
const router = express.Router();
const createMoodEntry = require('../controllers/moodTrackerController/createMoodEntry');
const getMoods = require('../controllers/moodTrackerController/getMoods');

router.post('/', createMoodEntry);
router.get('/', getMoods);

module.exports = router;

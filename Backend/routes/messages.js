const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getMessagesBetweenUsers } = require('../controllers/messageController');

router.get('/:otherUserId', authMiddleware(), getMessagesBetweenUsers);

module.exports = router;

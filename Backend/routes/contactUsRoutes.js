const express = require('express');
const router = express.Router();
const createMessage = require('../controllers/contactUsController/createMessage');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/create-message', authMiddleware(['user', 'doctor']), createMessage);


module.exports = router;

const express = require('express');
const router = express.Router();
const { createOrUpdateTestimonial, getRandomTestimonials } = require('../controllers/testimonialController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware(['user']), createOrUpdateTestimonial);
router.get('/', getRandomTestimonials); 

module.exports = router;

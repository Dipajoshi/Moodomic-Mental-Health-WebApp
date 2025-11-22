// Backend/routes/statsRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const statsController = require('../controllers/statsController/statsController');

// GET /api/stats/dashboard
// query parameters:
//  - startDate (ISO string) optional
//  - endDate (ISO string) optional
//  - timeframe (e.g. '7d', '30d') optional (used if startDate not provided)
//  - includeAI (true|false) optional -> calls your AI enrichment endpoints
//  - groupBy (day|month) optional
//  - topN optional (default 10)
router.get('/dashboard', authMiddleware(['user']), statsController.getDashboardStats);

module.exports = router;

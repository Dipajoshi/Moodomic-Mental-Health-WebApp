const express = require('express');
const router = express.Router();
const { createJournal, getMyJournals, deleteJournal } = require('../controllers/journalController/journalController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware(['user'])); 

router
  .route('/')
  .post(createJournal)  
  .get(getMyJournals);  

router
  .route('/:id')
  .delete(deleteJournal);  

module.exports = router;

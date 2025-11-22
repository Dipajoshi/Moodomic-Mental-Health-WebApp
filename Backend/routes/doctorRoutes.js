const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const isAdminVerifiedDoctor = require('../middleware/isAdminVerifiedDoctor');
const { getUserHistory } = require('../controllers/doctorController/doctorPatientController');

const {
   getDoctorProfile
} = require('../controllers/doctorController/doctorController');


router.get('/profile', authMiddleware(['doctor']), getDoctorProfile);


router.get(
  '/users/:userId/history',
  authMiddleware(['doctor']),
  isAdminVerifiedDoctor,
  getUserHistory
);

module.exports = router;

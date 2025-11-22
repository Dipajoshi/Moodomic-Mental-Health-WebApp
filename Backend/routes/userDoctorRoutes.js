const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const controller = require('../controllers/userDoctorController/userDoctorController');

// ─────────── USER ROUTES ───────────
router.get('/subscribed-doctor', authMiddleware(['user']), controller.getSubscribedDoctor);
router.post('/subscribe/:doctorId', authMiddleware(['user']), controller.subscribeDoctor);
router.delete('/unsubscribe/:doctorId', authMiddleware(['user']), controller.unsubscribeDoctor);
router.get('/explore-doctors', authMiddleware(['user']),controller.exploreDoctors);
router.get('/pending-doctors', authMiddleware(['user']), controller.getPendingDoctors);
router.delete('/cancel-request/:doctorId', authMiddleware(['user']), controller.cancelDoctorRequest);
router.get('/explore-doctors/search-name', authMiddleware(['user']), controller.searchDoctorsByName);
router.get('/explore-doctors/search-specialization', authMiddleware(['user']), controller.searchDoctorsBySpecialization);

router.get('/doctor-details/:doctorUserId', authMiddleware(['user']), controller.getDoctorDetailsByUserId);


// ─────────── DOCTOR ROUTES ───────────
router.get('/my-subscriptions', authMiddleware(['doctor']), controller.getSubscriptionRequests);
router.patch('/verify-subscription/:userId', authMiddleware(['doctor']), controller.verifySubscription);
router.get('/my-patients', authMiddleware(['doctor']), controller.getAcceptedPatients);
router.get('/patient/:userId', authMiddleware(['doctor']), controller.getPatientDetails);
router.delete('/remove-patient/:userId', authMiddleware(['doctor']), controller.removePatient);

module.exports = router;

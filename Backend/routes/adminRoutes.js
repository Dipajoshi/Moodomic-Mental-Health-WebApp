const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const dashboardStats = require('../controllers/adminController/dashboardStats');
const adminUserController = require('../controllers/adminController/userAdminController');
const adminController = require('../controllers/adminController/adminManagementController');
const doctorAdminController = require('../controllers/adminController/doctorAdminController');


//dashboard
router.get('/dashboard', authMiddleware(['admin']), dashboardStats);

//users
router.get('/users', adminUserController.getAllUsers);
router.get('/users/:id', adminUserController.getUserDetails);
router.delete('/users/:id', adminUserController.deleteUser);
router.delete('/users', adminUserController.deleteMultipleUsers);

//admins
router.get('/admins', adminController.getAllAdmins);
router.get('/admins/:id', adminController.getAdminById);
router.delete('/admins/:id', adminController.deleteAdmin);
router.delete('/admins', adminController.deleteMultipleAdmins);

//doctor
router.get('/doctors', doctorAdminController.getAllDoctors);
router.get('/doctors/:id', doctorAdminController.getDoctorById);
router.put('/doctors/verify/:id', doctorAdminController.verifyDoctor);
router.delete('/doctors/:id', doctorAdminController.deleteDoctorById);
router.post('/doctors/delete-many', doctorAdminController.deleteMultipleDoctors);


module.exports = router;


  





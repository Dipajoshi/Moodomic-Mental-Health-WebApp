const express = require('express');
const router = express.Router();

const register = require('../controllers/authController/register');
const login = require('../controllers/authController/login');
const verifyEmail = require('../controllers/authController/verifyEmail');
const googleLogin = require('../controllers/authController/googleLogin');
const verifyToken=require('../controllers/authController/verifyToken');
const forgotPassword=require('../controllers/authController/forgotPassword')
const resetPassword=require('../controllers/authController/resetPassword')
const registerDoctor = require('../controllers/authController/registerDoctor');
const registerAdmin =require('../controllers/authController/registerAdmin')
const multiUpload = require('../services/multiUploader');
const { uploadProfilePic } = require('../services/profilePicUploader');
const authMiddleware =require('../middleware/authMiddleware')
const getBasicUserInfo = require('../controllers/authController/getBasicUserInfo');


router.get('/basic-info/:id', getBasicUserInfo);
router.post('/register', register);
router.get('/verify/:token', verifyEmail);
router.post('/login',login);
router.post('/google',googleLogin);
router.post('/verify-token',verifyToken);
router.post('/forgot-password',forgotPassword);
router.post('/reset-password',resetPassword);
router.post('/register-doctor', multiUpload, registerDoctor);
router.post('/register-admin',authMiddleware(['admin']),uploadProfilePic,registerAdmin)
module.exports = router;
 
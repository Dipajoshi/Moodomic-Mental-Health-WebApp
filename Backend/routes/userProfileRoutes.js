const express = require('express');
const router = express.Router();
const { createOrUpdateProfile, getMyProfile, deleteProfile } = require('../controllers/userController/userProfileController');
const { uploadProfilePic } = require('../services/profilePicUploader');

router.route('/')
  .get(getMyProfile)
  .post(uploadProfilePic, createOrUpdateProfile)
  .put(uploadProfilePic, createOrUpdateProfile)
  .delete(deleteProfile);

router.get("/test",(req,res)=>{
  res.send('tested')
})
module.exports = router;

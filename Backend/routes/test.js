const express = require('express');
const router = express.Router();
const { uploadProfilePic } = require('../services/profilePicUploader');

router.post('/upload-profile', uploadProfilePic, (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  res.status(200).json({
    message: 'File uploaded successfully',
    fileUrl: req.file.path, 
    fileInfo: req.file,
  });
});

module.exports = router;

const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinaryConfig');

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const isImage = file.mimetype.startsWith('image/');
    return {
      folder: isImage ? 'profile_pictures' : 'doctor_cvs',
      allowed_formats: isImage ? ['jpg', 'jpeg', 'png'] : ['pdf'],
      resource_type: isImage ? 'image' : 'raw',
    };
  },
});

const upload = multer({ storage });

const multiUpload = upload.fields([
  { name: 'profilePicture', maxCount: 1 },
  { name: 'cv', maxCount: 1 }
]);

module.exports = multiUpload;

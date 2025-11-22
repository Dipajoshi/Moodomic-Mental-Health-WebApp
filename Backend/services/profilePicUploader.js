const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinaryConfig');

const profilePicStorage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'profile_pictures',
        allowed_formats: ['jpg', 'jpeg', 'png', 'gif'],
        transformation: [
            { width: 300, height: 300, crop: 'limit' },
        ],
    },
});

const uploadProfilePic = multer({ storage: profilePicStorage }).single('profilePicture');

module.exports = { uploadProfilePic };

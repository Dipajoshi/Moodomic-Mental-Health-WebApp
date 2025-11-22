// // scripts/createFirstAdmin.js
// require('dotenv').config();
// const mongoose = require('mongoose');
// const User = require('../models/User');
// const connectDB = require('../config/db');

// async function createAdmin() {
//   try {
//     await connectDB();

//     const existingAdmin = await User.findOne({ role: 'admin' });
//     if (existingAdmin) {
//       console.log('❌ Admin already exists:', existingAdmin.email);
//       return process.exit(1);
//     }

//     const adminData = {
//       name: 'Super Admin',
//       email: 'moodmate743@gmail.com',
//       password: 'testtest',
//             role: 'admin',
//       isVerified: true,
//       profilePicture: '',
//     };

//     const admin = new User(adminData);
//     await admin.save();

//     console.log('✅ Admin created successfully:', admin.email);
//     process.exit(0);
//   } catch (err) {
//     console.error('❌ Failed to create admin:', err.message);
//     process.exit(1);
//   }
// }

// createAdmin();

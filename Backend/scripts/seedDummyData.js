// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const User = require('../models/User');
// const UserProfile = require('../models/UserProfile');
// const Doctor = require('../models/Doctor');

// dotenv.config();

// // Replace with your MongoDB URI
// const MONGO_URI = process.env.MONGO_URI;

// const connectDB = async () => {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log('✅ MongoDB connected');
//   } catch (err) {
//     console.error(err);
//     process.exit(1);
//   }
// };

// const seedData = async () => {
//   try {
//     console.log('🧹 Clearing collections...');
//     await User.deleteMany({});
//     await UserProfile.deleteMany({});
//     await Doctor.deleteMany({});

//     // Create Users
//     const users = [];
//     for (let i = 1; i <= 30; i++) {
//       const user = new User({
//         name: `User ${i}`,
//         email: `user${i}@gmail.com`,
//         password: 'testtest',
//         role: 'user',
//         isVerified: true,
//       });
//       await user.save();

//       const profile = new UserProfile({
//         userId: user._id,
//         email: user.email,
//         fullName: user.name,
//       });
//       await profile.save();

//       users.push(user);
//     }

//     // Create Doctors
//     for (let i = 1; i <= 20; i++) {
//       const doctorUser = new User({
//         name: `Doctor ${i}`,
//         email: `doctor${i}@gmail.com`,
//         password: 'testtest',
//         role: 'doctor',
//         isVerified: true,
//       });
//       await doctorUser.save();

//       const doctor = new Doctor({
//         userId: doctorUser._id,
//         name: doctorUser.name,
//         email: doctorUser.email,
//         speciality: 'Psychology',
//         phoneNumber: '1234567890',
//         cv: 'cv.pdf',
//         isAdminVerified: true,
//         servicesOffered: [
//           {
//             title: 'General Counseling',
//             description: 'Helps with anxiety, stress and more.',
//           },
//         ],
//       });
//       await doctor.save();
//     }

//     console.log('✅ Dummy data seeded successfully!');
//     process.exit(0);
//   } catch (err) {
//     console.error(err);
//     process.exit(1);
//   }
// };

// connectDB().then(seedData);

# MoodMate

**MoodMate** is a mental wellness platform designed to help users track their mood, interact with others, and receive tailored emotional support and recommendations. It provides a secure and engaging platform where users can manage their emotional health.

This project is built using the **MERN** stack (MongoDB, Express.js, React.js, and Node.js), along with authentication via email verification, secure password handling, and role-based access control. Users can sign up, log in, verify their email addresses, and track their emotional well-being over time.

## Features

- **User Registration & Login**: Secure user authentication with password hashing and Google login.
- **Email Verification**: Users must verify their email addresses before they can log in.
- **Role-Based Access**: Different user roles (user, doctor, admin).
- **Mood Tracking**: Track moods and receive tailored suggestions based on user inputs.
- **Email Notifications**: Users receive an email to verify their account.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js, MongoDB (using MongoDB Atlas)
- **Authentication**: JSON Web Tokens (JWT), bcrypt.js for password hashing
- **Email Service**: Nodemailer for sending email verification links


## Folder Structure

```MOODMATE/
├── Backend/
│   ├── config/
│   │   ├── cloudinaryConfig.js
│   │   ├── db.js
│   ├── controllers/
│   │   ├── aiControllers/
│   │   │   └── geminiController.js
│   │
│   │   ├── authController/
│   │   │   ├── forgotPassword.js
│   │   │   ├── googleLogin.js
│   │   │   ├── login.js
│   │   │   ├── register.js
│   │   │   ├── registerDoctor.js
│   │   │   ├── resetPassword.js
│   │   │   ├── verifyEmail.js
│   │   │   └── verifyToken.js
│   │
│   │   ├── contactusController/
│   │   │   └── createMessage.js
│   │
│   │   ├── doctorController/
│   │   │   └── doctorController.js
│   │
│   │   ├── journalController/
│   │   │   └── journalController.js
│   │
│   │   ├── moodTrackerController/
│   │   │   ├── createMoodEntry.js
│   │   │   └── getMoods.js
│   │
│   │   ├── testimonialController/
│   │   │   └── index.js
│   │
│   │   └── userController/
│   │       └── userProfileController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Contact.js
│   │   ├── Doctor.js
│   │   ├── Group.js
│   │   ├── Journal.js
│   │   ├── Message.js
│   │   ├── MoodEntry.js
│   │   ├── Testimonial.js
│   │   ├── User.js
│   │   └── UserProfile.js
│   ├── node_modules/
│   ├── routes/
│   │   ├── aiRoutes.js
│   │   ├── authRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── contactUsRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── journalRoutes.js
│   │   ├── moodTrackerRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── userProfileRoutes.js
│   │   └── test.js
│   ├── services/
│   │   ├── multiUploader.js
│   │   ├── profilePicUploader.js
│   ├── utils/
│   │   ├── sendEmail.js
│   ├── .env
│   ├── .gitignore
│   ├── app.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── Frontend/
├── README.md
```

## Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account (for cloud database)
- A Gmail account for sending verification emails
## Project Setup

```bash
# Clone the repository
git clone https://github.com/your-username/moodmate.git

# Move into the project folder
cd moodmate

# Set up the backend
cd backend

# Install backend dependencies
npm install

# Create a .env file with necessary environment variables
# Replace <username>, <password>, and other placeholders with actual values
echo "PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/moodmate?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
BACKEND_URL=http://localhost:5000" > .env

# Start the backend server
npm run dev

# Set up the frontend
cd ../frontend

# Install frontend dependencies
npm install

# Start the frontend development server
npm start
```

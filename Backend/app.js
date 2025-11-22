const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const userProfileRoutes = require('./routes/userProfileRoutes');
const contactUsRoutes = require('./routes/contactUsRoutes');
const moodTrackerRoutes = require('./routes/moodTrackerRoutes');
const journalRoutes = require('./routes/journalRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const testRoutes = require('./routes/test');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userDoctorRoutes = require('./routes/userDoctorRoutes');
const messageRoutes = require('./routes/messages');

const doctorRoutes = require('./routes/doctorRoutes');
// const statsRoutes = require('./routes/statsRoutes');



const errorHandler = require('./middleware/errorHandler');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));


app.get('/', (req, res) => {
  res.send("Welcome to Moodmate Backend 🚀");
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user-profile', authMiddleware(['user']), userProfileRoutes);
app.use('/api/contact-us', contactUsRoutes);
app.use('/api/moods', authMiddleware(['user']), moodTrackerRoutes);
app.use('/api/journals', journalRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/ai', aiRoutes);

//
app.use('/api/user-doctor', userDoctorRoutes);
app.use('/api/messages', messageRoutes);

app.use('/api/doctors', doctorRoutes);
app.use('/api/admin', authMiddleware(['admin']), adminRoutes);
// app.use('/api/stats', statsRoutes);

app.use('/test', testRoutes);
app.use((req, res) => {
  res.status(404).send('Sorry, this route does not exist.');
});

app.use(errorHandler);

module.exports = app;

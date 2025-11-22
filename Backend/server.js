// const dotenv = require('dotenv');
// const mongoose = require('mongoose');
// const app = require('./app');
// const connectDB = require('./config/db');

// dotenv.config();
// const PORT = process.env.PORT || 5000;

// connectDB()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(`Server running on ${process.env.BACKEND_URL}`);
//     });
//   })
//   .catch((err) => {
//     console.error('Failed to start server:', err);
//   });

// const dotenv = require('dotenv');
// const mongoose = require('mongoose');
// const http = require('http'); 
// const { Server } = require('socket.io'); 
// const socketHandler = require('./socket'); 
// const app = require('./app');
// const connectDB = require('./config/db');

// dotenv.config();
// const PORT = process.env.PORT || 5000;

// const server = http.createServer(app); 
// const io = new Server(server, {
//   cors: {
//     origin: '*', 
//     methods: ['GET', 'POST'],
//   },
// });

// global.io = io; 

// //socket handling 
// io.on('connection', (socket) => {
//   socketHandler(socket, io); 
// });

// connectDB()
//   .then(() => {
//     server.listen(PORT, () => {
//       console.log(`Server running on ${process.env.BACKEND_URL}`);
//     });
//   })
//   .catch((err) => {
//     console.error('Failed to start server:', err);
//   });


const dotenv = require('dotenv');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
const socketHandler = require('./socket');
const app = require('./app');
const connectDB = require('./config/db');

dotenv.config();
const PORT = process.env.PORT || 5000;

// Create HTTP server from Express app
const server = http.createServer(app);

// Set up Socket.IO server
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Make Socket.IO globally accessible
global.io = io;

// Handle socket connections
io.on('connection', (socket) => {
  socketHandler(socket, io);
});

// Connect to MongoDB and start the server
connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server running on ${process.env.BACKEND_URL}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
  });


// 🚨 Graceful shutdown to prevent EADDRINUSE after Nodemon restarts
process.once('SIGUSR2', () => {
  server.close(() => {
    console.log('Server closed gracefully before Nodemon restart');
    process.kill(process.pid, 'SIGUSR2');
  });
});

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Server closed due to SIGINT');
    process.exit(0);
  });
});

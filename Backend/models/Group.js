// const groupSchema = new mongoose.Schema({
//     name: {
//       type: String,
//       required: true,
//     },
  
//     description: {
//       type: String,
//       default: '',
//     },
  
//     doctor: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'Doctor',
//       required: true,
//     },
  
//     members: [{
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//     }],
  
//     scheduledMeetings: [{
//       title: { type: String, required: true },
//       description: { type: String, default: '' },
//       startTime: { type: Date, required: true },
//       endTime: { type: Date, required: true },
//       meetingLink: { type: String, required: true },
//       isActive: { type: Boolean, default: false }, 
//     }],
  
//     currentLiveSession: {
//       title: { type: String, default: null },
//       description: { type: String, default: null },
//       meetingLink: { type: String, default: null },
//       startTime: { type: Date, default: null },
//       endTime: { type: Date, default: null },
//       isActive: { type: Boolean, default: false },
//     },
  
//     createdAt: {
//       type: Date,
//       default: Date.now,
//     }
//   });
  
require('dotenv').config();  

const accountSid = process.env.TWILIO_SID;  
const authToken = process.env.TWILIO_AUTH_TOKEN; 
const client = require('twilio')(accountSid, authToken);  

async function sendMessage(message) {
  try {
    const result = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER, 
      to: process.env.RECIPIENT_WHATSAPP_NUMBER,  
      body: message 
    });

    console.log('Message sent with SID:', result.sid);  
  } catch (error) {
    console.error('Error sending message:', error); 
  }
}

module.exports = sendMessage;

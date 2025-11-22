const Contact = require('../../models/Contact');

const createMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required.' });
        }
     
        const newMessage = new Contact({ 
            name, 
            email, 
            message, 
            userId: req.user._id  
        });

        await newMessage.save();
        
        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Error sending contact message:', error);
        res.status(500).json({ error: 'Something went wrong. Please try again later.' });
    }
};

module.exports = createMessage;

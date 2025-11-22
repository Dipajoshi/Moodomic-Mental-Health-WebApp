const User = require('../../models/User');


const getBasicUserInfo = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select('_id name email role profilePicture');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        console.error('Error fetching user basic info:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = getBasicUserInfo;

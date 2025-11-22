const UserProfile = require('../../models/UserProfile');
const User = require('../../models/User');
const Testimonial = require('../../models/Testimonial');

exports.createOrUpdateProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const profilePicture = req.file?.path;



        const allowedFields = [
            'email',
            'fullName',
            'assignedDoctor',
            'contactNumber',
            'dateOfBirth',
            'pronouns',
            'location',
            'preferredName',
            'bio',
            'diseases',
            'medications',
            'therapyHistory',
            'moodGoals',
            'interests',
            'favoriteThings',
            'vibeTags',
            'favoriteQuote',
            'emojiRepresentation',
            'allowDoctorViewJournal',
            'allowDoctorRecommendations',
            'moodReminder',
            'journalReminder',
            'followUpNotification',
            'aiTonePreference'
        ];

        const filteredBody = Object.fromEntries(
            Object.entries(req.body).filter(([key]) => allowedFields.includes(key))
        );

        const profileData = {
            ...filteredBody,
            userId,
        };



        if (profilePicture) {
            profileData.profilePicture = profilePicture;
        }

        const userUpdates = {};
        if (req.body.fullName) userUpdates.name = req.body.fullName;
        if (profilePicture) userUpdates.profilePicture = profilePicture;

        if (Object.keys(userUpdates).length > 0) {
            await User.findByIdAndUpdate(
                userId,
                { $set: userUpdates },
                { new: true }
            );
        }

        let userProfile = await UserProfile.findOne({ userId });

        if (userProfile) {
            userProfile = await UserProfile.findOneAndUpdate(
                { userId },
                { $set: profileData },
                { new: true }
            );
            return res.json({ message: 'Profile updated successfully', profile: userProfile });
        } else {
            userProfile = await UserProfile.create(profileData);
            return res.status(201).json({ message: 'Profile created successfully', profile: userProfile });
        }

    } catch (error) {
        console.error('Error in createOrUpdateProfile:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};


exports.getMyProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        let profile = await UserProfile.findOne({ userId }).populate('assignedDoctor', 'name email profilePicture');
        if (!profile) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(profile);
    } catch (error) {
        console.error('Error in getMyProfile:', error);
        res.status(500).json({ message: 'Error retrieving profile' });
    }
};


exports.deleteProfile = async (req, res) => {
    try {
        const userId = req.user._id;

        await UserProfile.findOneAndDelete({ userId });
        await User.findOneAndDelete({ _id :userId });
        await Testimonial.deleteMany({ userId });

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error in delete user:', error);
        res.status(500).json({ message: 'Error deleting User' });
    }
};

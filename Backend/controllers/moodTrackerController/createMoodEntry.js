const MoodEntry = require('../../models/MoodEntry');
const moodMap = require('../../utils/moodMap');

const createMoodEntry = async (req, res) => {
  try {
    const { primaryMood, subMood, intensity, description } = req.body;

    // Validate required fields
    if (!primaryMood || !subMood || !intensity || !description) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate mood hierarchy
    const validSubMoods = moodMap[primaryMood];
    if (!validSubMoods || !validSubMoods.includes(subMood)) {
      return res.status(400).json({ error: 'Invalid subMood for the selected primaryMood' });
    }

    const newEntry = new MoodEntry({
      user: req.user._id,
      primaryMood,
      subMood,
      intensity,
      description,
    });

    await newEntry.save();
    res.status(201).json({ message: 'Mood saved successfully', data: newEntry });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save mood' });
  }
};

module.exports = createMoodEntry;

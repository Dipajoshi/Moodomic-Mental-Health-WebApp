const MoodEntry = require('../../models/MoodEntry');

const getMoods = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const userId = req.user._id;

    const [totalDocs, moods] = await Promise.all([
      MoodEntry.countDocuments({ user: userId }),
      MoodEntry.find({ user: userId })
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(limit)
    ]);

    const totalPages = Math.ceil(totalDocs / limit);

    res.json({
      data: moods,
      pagination: {
        totalDocs,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch moods' });
  }
};

module.exports = getMoods;

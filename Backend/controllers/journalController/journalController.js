const Journal = require('../../models/Journal');

exports.createJournal = async (req, res) => {
  try {
    const { moods, text } = req.body;
    if (!Array.isArray(moods) || moods.length === 0) {
      return res.status(400).json({ message: 'Moods must be a non-empty array.' });
    }
    const journal = await Journal.create({
      userId: req.user._id,
      moods,
      text: text.trim(),
    });
    res.status(201).json({ message: 'Journal created successfully', journal });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating journal' });
  }
};



exports.getMyJournals = async (req, res) => {
  try {
    const journals = await Journal.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(journals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error retrieving journals' });
  }
};



exports.deleteJournal = async (req, res) => {
  try {
    const { id } = req.params;
    const journal = await Journal.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!journal) {
      return res.status(404).json({ message: 'Journal not found or unauthorized' });
    }
    res.json({ message: 'Journal deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting journal' });
  }
};

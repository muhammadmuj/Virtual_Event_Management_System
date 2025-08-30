const Activity = require('../models/Activity');

exports.getRecentActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .sort({ timestamp: -1 })
      .limit(20)
      .populate('user', 'name email')
      .populate('event', 'title');
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

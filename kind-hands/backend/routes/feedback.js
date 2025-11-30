const express = require('express');
const auth = require('../middleware/auth');
const Feedback = require('../models/Feedback');

const router = express.Router();

// Post feedback
router.post('/', auth, async (req, res) => {
  try {
    const newFeedback = new Feedback({
      ...req.body,
      recipientName: req.user.name
    });
    await newFeedback.save();
    res.json(newFeedback);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get feedback for target
router.get('/:target/:targetType', async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ deliveryId: req.params.target });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
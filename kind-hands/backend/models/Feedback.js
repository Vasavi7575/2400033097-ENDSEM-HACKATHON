const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  recipientName: { type: String, required: true },
  deliveryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Delivery' },
  rating: { type: Number, min: 1, max: 5 },
  comments: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', feedbackSchema);
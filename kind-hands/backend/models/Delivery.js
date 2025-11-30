const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  donationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation' },
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Request' },
  transportId: { type: mongoose.Schema.Types.ObjectId, ref: 'Transport' },
  destination: { type: String, required: true },
  status: { type: String, default: 'Processing' },
  deliveryDate: { type: Date },
  history: [{ status: String, timestamp: { type: Date, default: Date.now } }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Delivery', deliverySchema);
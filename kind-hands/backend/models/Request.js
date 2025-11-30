const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  requestedItem: { type: String, required: true },
  quantity: { type: Number, required: true },
  location: { type: String, required: true },
  requesterName: { type: String, required: true },
  urgency: { type: String, default: 'medium' },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Request', requestSchema);
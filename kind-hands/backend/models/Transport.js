const mongoose = require('mongoose');

const transportSchema = new mongoose.Schema({
  vehicle: { type: String, required: true },
  capacity: { type: Number, required: true },
  driver: { type: String, required: true },
  status: { type: String, default: 'available' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transport', transportSchema);
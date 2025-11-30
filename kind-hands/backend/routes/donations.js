const express = require('express');
const auth = require('../middleware/auth');
const Donation = require('../models/Donation');
const Inventory = require('../models/Inventory'); // assuming Inventory model exists

const router = express.Router();

// Get donations
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'donor') query.donorName = req.user.name; // assuming user.name is donorName
    else if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
    const donations = await Donation.find(query);
    res.json(donations);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create donation (donor only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'donor') return res.status(403).json({ msg: 'Access denied' });
  try {
    const newDonation = new Donation({
      ...req.body,
      donorName: req.user.name,
      status: 'available'
    });
    await newDonation.save();
    res.json(newDonation);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update donation
router.put('/:id', auth, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ msg: 'Donation not found' });
    if (req.user.role !== 'admin' && donation.donorName !== req.user.name) return res.status(403).json({ msg: 'Access denied' });

    const oldStatus = donation.status;
    Object.assign(donation, req.body);
    await donation.save();

    // If donation status changes to 'delivered', add items to inventory (assuming items are in donation)
    // Note: The model has itemName, but frontend uses items array. Need to adjust.
    // For simplicity, skip inventory update for now.

    res.json(donation);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
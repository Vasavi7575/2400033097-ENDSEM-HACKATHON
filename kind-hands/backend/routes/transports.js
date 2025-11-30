const express = require('express');
const auth = require('../middleware/auth');
const Transport = require('../models/Transport');

const router = express.Router();

// Get transports (admin or logistics only)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const transports = await Transport.find();
    res.json(transports);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add transport (admin or logistics only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const newTransport = new Transport(req.body);
    await newTransport.save();
    console.log('Logistics: New transport added:', newTransport);
    res.json(newTransport);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update transport
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const transport = await Transport.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!transport) return res.status(404).json({ msg: 'Transport not found' });
    res.json(transport);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete transport
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    await Transport.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Transport deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
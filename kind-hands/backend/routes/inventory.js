const express = require('express');
const auth = require('../middleware/auth');
const Inventory = require('../models/Inventory');

const router = express.Router();

// Get inventory (admin or logistics only)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const inventory = await Inventory.find();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add item to inventory (admin or logistics only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const newItem = new Inventory(req.body);
    await newItem.save();
    console.log('Logistics: New item added to inventory:', newItem);
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update inventory item
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ msg: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete inventory item
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
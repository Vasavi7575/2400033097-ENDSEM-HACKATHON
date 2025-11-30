const express = require('express');
const auth = require('../middleware/auth');
const { drives } = require('../mockData');

const router = express.Router();

// Get all drives
router.get('/', (req, res) => {
  res.json(drives);
});

// Create drive (admin only)
router.post('/', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Access denied' });
  const newDrive = { id: drives.length + 1, ...req.body, createdBy: req.user.id };
  drives.push(newDrive);
  res.json(newDrive);
});

// Update drive
router.put('/:id', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Access denied' });
  const drive = drives.find(d => d.id == req.params.id);
  if (!drive) return res.status(404).json({ msg: 'Drive not found' });
  Object.assign(drive, req.body);
  res.json(drive);
});

// Delete drive
router.delete('/:id', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Access denied' });
  const index = drives.findIndex(d => d.id == req.params.id);
  if (index === -1) return res.status(404).json({ msg: 'Drive not found' });
  drives.splice(index, 1);
  res.json({ msg: 'Drive deleted' });
});

module.exports = router;
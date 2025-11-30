const express = require('express');
const auth = require('../middleware/auth');
const Request = require('../models/Request');

const router = express.Router();

// Get requests
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'recipient') query.requesterName = req.user.name;
    else if (req.user.role !== 'admin' && req.user.role !== 'logistics' && req.user.role !== 'donor') return res.status(403).json({ msg: 'Access denied' });
    const requests = await Request.find(query);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create request (recipient only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'recipient') return res.status(403).json({ msg: 'Access denied' });
  try {
    const newRequest = new Request({
      ...req.body,
      requesterName: req.user.name,
      status: 'pending'
    });
    await newRequest.save();
    res.json(newRequest);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update request
router.put('/:id', auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ msg: 'Request not found' });
    if (req.user.role !== 'admin' && request.requesterName !== req.user.name) return res.status(403).json({ msg: 'Access denied' });

    Object.assign(request, req.body);
    await request.save();

    res.json(request);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
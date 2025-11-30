const express = require('express');
const auth = require('../middleware/auth');
const Delivery = require('../models/Delivery');
const Transport = require('../models/Transport');

const router = express.Router();

// Get deliveries (admin or logistics only)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const deliveries = await Delivery.find().populate('donationId').populate('requestId').populate('transportId');
    res.json(deliveries);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create delivery (admin or logistics only) - assign donation/request to transport
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  const { donationId, requestId, transportId, destination, deliveryDate } = req.body;
  try {
    // Check if transport is available
    const transport = await Transport.findById(transportId);
    if (!transport || transport.status !== 'available') return res.status(400).json({ msg: 'Transport not available' });

    const newDelivery = new Delivery({
      donationId,
      requestId,
      transportId,
      destination,
      status: 'Processing',
      deliveryDate,
      history: [{ status: 'Processing', timestamp: new Date() }]
    });
    await newDelivery.save();

    // Update transport status
    transport.status = 'in use';
    await transport.save();

    console.log('Logistics: New delivery created:', newDelivery);
    res.json(newDelivery);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update delivery status
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    const delivery = await Delivery.findById(req.params.id);
    if (!delivery) return res.status(404).json({ msg: 'Delivery not found' });

    if (req.body.status && req.body.status !== delivery.status) {
      delivery.history.push({ status: req.body.status, timestamp: new Date() });
    }
    Object.assign(delivery, req.body);
    await delivery.save();

    // If status is 'Delivered', free up transport
    if (req.body.status === 'Delivered') {
      const transport = await Transport.findById(delivery.transportId);
      if (transport) {
        transport.status = 'available';
        await transport.save();
      }
    }
    res.json(delivery);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete delivery
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'logistics') return res.status(403).json({ msg: 'Access denied' });
  try {
    await Delivery.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Delivery deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
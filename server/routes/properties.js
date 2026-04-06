const express = require('express');
const multer = require('multer');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Multer: store files in memory, convert to base64
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per image
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

// GET /api/v1/properties
router.get('/', async (req, res) => {
  try {
    const { city, minRent, maxRent, bedrooms, propertyType } = req.query;
    const filter = {};

    if (city) filter.city = { $regex: new RegExp(city, 'i') };
    if (bedrooms) filter.bedrooms = Number(bedrooms);
    if (propertyType) filter.propertyType = propertyType;
    if (minRent || maxRent) {
      filter.rent = {};
      if (minRent) filter.rent.$gte = Number(minRent);
      if (maxRent) filter.rent.$lte = Number(maxRent);
    }

    const properties = await Property.find(filter)
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/v1/properties
router.post('/', protect, upload.array('images', 10), async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  try {
    const {
      title,
      description,
      city,
      address,
      rent,
      bedrooms,
      bathrooms,
      availableFrom,
      amenities,
      propertyType,
      buildingName,
      roomNumber,
      roommatesNeeded,
    } = req.body;

    // Convert uploaded files to base64
    const images = req.files
      ? req.files.map(
          (f) => `data:${f.mimetype};base64,${f.buffer.toString('base64')}`
        )
      : [];

    const amenitiesArr =
      typeof amenities === 'string' ? JSON.parse(amenities) : amenities || [];
    const locationObj =
      typeof req.body.location === 'string'
        ? JSON.parse(req.body.location)
        : req.body.location || { lat: 28.6139, lng: 77.2090 };

    const property = await Property.create({
      title,
      description,
      city,
      address,
      buildingName,
      roomNumber,
      rent: Number(rent),
      bedrooms: Number(bedrooms),
      roommatesNeeded: Number(roommatesNeeded) || 0,
      bathrooms: Number(bathrooms),
      availableFrom: availableFrom || undefined,
      amenities: amenitiesArr,
      location: locationObj,
      images,
      propertyType: propertyType || 'apartment',
      owner: req.user._id,
    });

    await property.populate('owner', 'name email phone');
    res.status(201).json(property);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      console.error('❌ Property Validation Error:', messages);
      return res.status(400).json({ message: messages.join(', ') });
    }
    console.error('❌ Property Creation Failed:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/v1/properties/:id
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'owner',
      'name email phone college'
    );
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/v1/properties/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await property.deleteOne();
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;

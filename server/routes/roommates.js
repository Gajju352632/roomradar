const express = require('express');
const RoommatePost = require('../models/RoommatePost');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/roommates
router.get('/', async (req, res) => {
  try {
    const { city, genderPreference, maxBudget, foodHabits } = req.query;
    const filter = { isActive: true };

    if (city) filter.city = { $regex: new RegExp(city, 'i') };
    if (genderPreference) filter.genderPreference = genderPreference;
    if (foodHabits) filter.foodHabits = foodHabits;
    if (maxBudget) filter.budget = { $lte: Number(maxBudget) };

    const posts = await RoommatePost.find(filter)
      .populate('owner', 'name email college avatar')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/v1/roommates
router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      description,
      city,
      budget,
      genderPreference,
      foodHabits,
      lifestyle,
      college,
      contactEmail,
      contactPhone,
    } = req.body;

    const post = await RoommatePost.create({
      owner: req.user._id,
      title,
      description,
      city,
      budget: Number(budget),
      genderPreference: genderPreference || 'any',
      foodHabits: foodHabits || 'any',
      lifestyle: lifestyle || [],
      college,
      contactEmail: contactEmail || req.user.email,
      contactPhone,
    });

    await post.populate('owner', 'name email college avatar');
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/v1/roommates/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await RoommatePost.findById(req.params.id).populate(
      'owner',
      'name email college avatar'
    );
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/v1/roommates/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await RoommatePost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    if (post.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;

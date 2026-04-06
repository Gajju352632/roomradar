const mongoose = require('mongoose');

const roommatePostSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: 0,
    },
    genderPreference: {
      type: String,
      enum: ['male', 'female', 'any'],
      default: 'any',
    },
    foodHabits: {
      type: String,
      enum: ['vegetarian', 'non-vegetarian', 'vegan', 'any'],
      default: 'any',
    },
    lifestyle: {
      type: [String], // e.g. ['early-riser', 'non-smoker', 'pet-friendly', 'night-owl']
      default: [],
    },
    college: {
      type: String,
      trim: true,
    },
    contactEmail: {
      type: String,
      trim: true,
    },
    contactPhone: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RoommatePost', roommatePostSchema);

const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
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
    address: {
      type: String,
      trim: true,
    },
    buildingName: {
      type: String,
      trim: true,
    },
    roomNumber: {
      type: String,
      trim: true,
    },
    location: {
      lat: { type: Number, default: 28.6139 }, // Default New Delhi
      lng: { type: Number, default: 77.2090 },
    },
    rent: {
      type: Number,
      required: [true, 'Rent is required'],
      min: 0,
    },
    bedrooms: {
      type: Number,
      required: true,
      min: 1,
    },
    roommatesNeeded: {
      type: Number,
      default: 0,
      min: 0,
    },
    bathrooms: {
      type: Number,
      required: true,
      min: 1,
    },
    availableFrom: {
      type: Date,
    },
    amenities: {
      type: [String],
      default: [],
    },
    images: {
      type: [String], // base64 or URL strings
      default: [],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    propertyType: {
      type: String,
      enum: ['apartment', 'pg', 'hostel', 'house', 'studio'],
      default: 'apartment',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Property', propertySchema);

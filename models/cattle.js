const mongoose = require('mongoose');

const cattleSchema = new mongoose.Schema({
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    animalId: {
      type: String,
      unique: true,
      required: true,
    },
    breed: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    health: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
    },
    type: {
      type: String,
      required: true,
      enum: ['Cow', 'Buffalo'],
    },
    milk: {
      type: Number,
      required: true,
      min: 0,
    },
    fat: {
      type: Number,
      required: true,
      min: 0,
    },
    healthReadings: [
      {
        date: { type: Date, default: Date.now },
        temperature: Number,
        activity: String,
        notes: String
      }
    ],
    rationLogs: [
      {
        date: { type: Date, default: Date.now },
        dryMatter: Number,
        protein: Number,
        water: String,
        concentrate: Number,
        greenRoughage: Number,
        dryRoughage: Number
      }
    ]
  });
  

const Cattle = mongoose.model('Cattle', cattleSchema);

module.exports = Cattle;

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Define the User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  livestockCount: {
    cow: {
      type: Number,
      default: 0
    },
    buffalo: {
      type: Number,
      default: 0
    }
  }
});


// Generate Auth Token method
userSchema.methods.generateAuthToken = async function () {
  try {
    const secret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
    if (!process.env.JWT_SECRET) {
      console.warn('Warning: JWT_SECRET is not set. Using development fallback secret. Set JWT_SECRET in .env for production.');
    }
    const token = jwt.sign({ userId: this._id }, secret);
    return token;
  } catch (error) {
    console.error('Token generation error:', error);
    throw new Error('Error generating token');
  }
};

// Create and export the model
const User = mongoose.model('User', userSchema);
module.exports = User;

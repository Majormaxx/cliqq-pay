const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: false, // Not required if user logs in with social provider without email
    unique: true,
    sparse: true, // Allows multiple null values
    lowercase: true
  },
  privyUserId: {
    type: String,
    required: true,
    unique: true
  },
  smartAccountAddress: {
    type: String,
    required: true
  },
  isVerified: {
    type: Boolean,
    default: true // Privy users are implicitly verified
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
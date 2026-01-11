const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// Register a new user
const register = async (userData) => {
  const { username, email, password, role } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  // Create user
  const user = await User.create({
    username,
    email,
    password,
    role,
  });

  // Return user data and token
  return {
    user: {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    token: generateToken(user._id),
  };
};

// Login user
const login = async (email, password) => {
  // Check if email and password are provided
  if (!email || !password) {
    throw new Error('Please provide email and password');
  }

  // Find user and include password field
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check if password matches
  const isPasswordMatch = await user.matchPassword(password);

  if (!isPasswordMatch) {
    throw new Error('Invalid credentials');
  }

  // Return user data and token
  return {
    user: {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    token: generateToken(user._id),
  };
};

// Update user profile
const updateProfile = async (userId, updateData) => {
  const { username, email, currentPassword, newPassword } = updateData;

  // Find user with password field
  const user = await User.findById(userId).select('+password');

  if (!user) {
    throw new Error('User not found');
  }

  // If updating password, verify current password first
  if (newPassword) {
    if (!currentPassword) {
      throw new Error('Current password is required to set a new password');
    }

    const isPasswordMatch = await user.matchPassword(currentPassword);
    if (!isPasswordMatch) {
      throw new Error('Current password is incorrect');
    }

    user.password = newPassword;
  }

  // If updating email, check if it's already taken by another user
  if (email && email !== user.email) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email is already in use');
    }
    user.email = email;
  }

  // Update username if provided
  if (username && username !== user.username) {
    user.username = username;
  }

  // Save user (will trigger pre-save hook to hash password if modified)
  await user.save();

  // Return updated user data
  return {
    user: {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = {
  register,
  login,
  updateProfile,
};

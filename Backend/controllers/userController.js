const bcrypt = require('bcrypt');
const User = require('../models/User');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Register a new user and store hashed password in MongoDB.
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const normalizedEmail =
      typeof email === 'string' ? email.trim().toLowerCase() : '';
    const rawPassword = typeof password === 'string' ? password : '';

    if (!trimmedName || !normalizedEmail || !rawPassword) {
      return res.status(400).json({
        message: 'Name, email, and password are required.',
      });
    }

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: 'Please enter a valid email address.',
      });
    }

    if (rawPassword.length < 6) {
      return res.status(400).json({
        message: 'Password must be at least 6 characters.',
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        message: 'A user with this email is already registered.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(rawPassword, salt);

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: 'User registered successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'A user with this email is already registered.',
      });
    }

    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0];
      return res.status(400).json({
        message: firstError ? firstError.message : 'Validation failed.',
      });
    }

    console.error('Error registering user:', error);
    return res.status(500).json({
      message: 'Internal server error. Please try again later.',
    });
  }
};

module.exports = { registerUser };

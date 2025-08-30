const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    console.log('Registration request body:', req.body);
    console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
    
    const { name, email, password } = req.body;
    
    // Check if required fields are present
    if (!name || !email || !password) {
      console.log('Missing fields detected');
      return res.status(400).json({ 
        message: 'Missing required fields', 
        required: ['name', 'email', 'password'],
        received: { name: !!name, email: !!email, password: !!password }
      });
    }
    
    let user = await User.findOne({ email });
    if (user) {
      console.log('User already exists:', email);
      return res.status(400).json({ message: 'User already exists' });
    }

    console.log('Creating new user...');
    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ name, email, password: hashedPassword });
    await user.save();
    console.log('User saved successfully:', user._id);

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is missing!');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    console.log('Token generated successfully');
    
    const response = { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
    console.log('Sending response:', response);
    res.status(201).json(response);
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    console.log('Login request body:', req.body);
    console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
    
    const { email, password } = req.body;
    
    // Check if required fields are present
    if (!email || !password) {
      console.log('Missing fields detected');
      return res.status(400).json({ 
        message: 'Missing required fields', 
        required: ['email', 'password'],
        received: { email: !!email, password: !!password }
      });
    }
    
    console.log('Looking for user with email:', email);
    const user = await User.findOne({ email });
    if (!user) {
      console.log('User not found:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    console.log('User found:', user._id);

    console.log('Comparing passwords...');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password mismatch for user:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    console.log('Password matched successfully');

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is missing!');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    console.log('Token generated successfully');
    
    const response = { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
    console.log('Sending response:', response);
    res.json(response);
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
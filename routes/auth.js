const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Authentication  = require('../jwt');

const auth = express.Router();

auth.post('/register', async (req, res) => {
  const { name, mobile, email, password, state } = req.body;
  console.log(name,mobile,email,password,state);

  // Check missing fields
  if (!name || !mobile || !email || !password || !state) {
    return res.status(400).json({ success: false, msg: "Please enter all required fields" });
  }

  try {
    // Check if user already exists (by email or mobile)
    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });

    if (existingUser) {
      return res.status(409).json({ success: false, msg: "User already registered with this email or mobile" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user
    const newUser = new User({
      name,
      mobile,
      email,
      password: hashedPassword,
      state
    });

    await newUser.save();

    res.status(201).json({ 
      success: true, 
      msg: "Farmer registered successfully", 
      user: {
        id: newUser._id,
        name: newUser.name,
        mobile: newUser.mobile,
        email: newUser.email,
        state: newUser.state,
      }
    });

  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

auth.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
   
    return res.status(400).json({ msg: "Enter the data first" });
  }

  try {
    // Find user by email
    const user = await User.findOne({ email });

    // If user is not found
    if (!user) {
      console.log("Enter the data first");
      return res.status(404).json({ msg: "User not found,please register first" });
    }

    // Compare password with hashed password in the database
    const isMatch = await bcrypt.compare(password, user.password);

    // If passwords don't match
    if (!isMatch) {
      return res.status(401).json({ msg: "Incorrect password" });
    }

    // Generate JWT token
    const token = await user.generateAuthToken();

    // Return success with token in response
    if (token) {
      console.error("login successfully");
      return res.status(200).json({
        msg: "Success",  // This msg will be checked in Flutter
        token: token,
        email: email,  // Corrected the syntax by adding a comma
      });
    } else {
      return res.status(500).json({ msg: "Internal server error" });
    }
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

auth.get('/get',Authentication, async (req, res) => {
  const userId = req.userid;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

auth.put('/update_userprofile/:email', Authentication, async (req, res) => {
  const oldEmail = req.params.email;
  const { name, mobile, email, state, cow, buffalo } = req.body;

  try {
    const updatedUser = await User.findOneAndUpdate(
      { email: oldEmail }, 
      {
        $set: {
          name,
          mobile,
          email,
          state,
          cow,
          buffalo
        }
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User with email not found' });
      
    }

    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


module.exports = auth;

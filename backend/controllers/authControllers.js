const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");


const tempStorage = { users: [] };


exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

 
    const isMongoConnected = mongoose.connection.readyState === 1;

    if (isMongoConnected) {
    
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ msg: "User already exists" });

      const hashed = await bcrypt.hash(password, 10);
      user = new User({ name, email, password: hashed });
      await user.save();
    } else {
      const existingUser = tempStorage.users.find(u => u.email === email);
      if (existingUser) return res.status(400).json({ msg: "User already exists" });

      const hashed = await bcrypt.hash(password, 10);
      tempStorage.users.push({
        _id: Date.now().toString(),
        name,
        email,
        password: hashed
      });
    }

    res.json({ msg: "User registered successfully" });

  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};



exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;


    const isMongoConnected = mongoose.connection.readyState === 1;

    let user;
    if (isMongoConnected) {
    
      user = await User.findOne({ email });
    } else {
 
      user = tempStorage.users.find(u => u.email === email);
    }

    if (!user) return res.status(400).json({ msg: "Invalid email or password" });

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid email or password" });

  
    const token = jwt.sign(
      { 
        id: user._id || user.id, 
        name: user.name 
      }, 
      process.env.JWT_SECRET, 
      { expiresIn: "7d" }
    );

    res.json({ msg: "Login successful", token });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};



exports.logout = async (req, res) => {
  try {
   
    res.json({ msg: "User logged out (frontend token delete karega)" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

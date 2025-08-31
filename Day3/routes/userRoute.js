const express = require("express");
const router = express.Router();
const User = require("../model/userModel");

// POST /addUser → Add user
router.post("/addUser", async (req, res) => {
  try {
    const newUser = new User(req.body); // body should have {name, email, age}
    const existingUser=await User.findOne({email});
    if(existingUser){
        return res.status(400).json({ message: "User already exists" });
    }
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /users → Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

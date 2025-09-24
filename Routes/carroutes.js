const express = require("express");
const Car = require("../models/Car");
const router = express.Router();

// Add car
router.post("/add", async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.json({ message: "Car added successfully ✅", car });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all cars
router.get("/", async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

module.exports = router;

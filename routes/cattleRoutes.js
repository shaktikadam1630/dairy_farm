const express = require('express');
const cattleRoutes= express.Router();
const Cattle = require('../models/cattle');
const Authentication = require('../jwt');

cattleRoutes.post('/add', Authentication, async (req, res) => {
  try {
    const { animalId, breed, age, health, notes, type, milk, fat } = req.body;

    if (!animalId || !breed || !age || !health || !type || milk === undefined || fat === undefined) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    if (!['Cow', 'Buffalo'].includes(type)) {
      return res.status(400).json({ message: 'Type must be Cow or Buffalo only' });
    }

    const existing = await Cattle.findOne({ animalId });
    if (existing) {
      return res.status(409).json({ message: 'Animal ID already exists' });
    }

    const newCattle = new Cattle({
      userId: req.userid,
      animalId,
      breed,
      age,
      health,
      notes,
      type,
      milk,
      fat
    });

    await newCattle.save();

    res.status(201).json({ message: 'Cattle added successfully', cattle: newCattle });
  } catch (err) {
    console.error('Error adding cattle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.get('/list', Authentication, async (req, res) => {
  try {
    const cattle = await Cattle.find({ userId: req.userid }).sort({ animalId: 1 });
    res.status(200).json(cattle);
  } catch (err) {
    console.error('Error listing cattle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.get('/get/:animalId', Authentication, async (req, res) => {
  try {
    const animalId = req.params.animalId;
    const userId = req.userid;

    const cattle = await Cattle.findOne({ animalId, userId });
    if (!cattle) return res.status(404).json({ message: 'Cattle not found' });

    res.status(200).json(cattle);
  } catch (err) {
    console.error('Error fetching cattle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.put('/update/:animalId', Authentication, async (req, res) => {
  try {
    const userId = req.userid;
    const currentAnimalId = req.params.animalId;

    const { animalId: newAnimalId, breed, age, health, notes, milk, fat } = req.body;

    if (newAnimalId && newAnimalId !== currentAnimalId) {
      const exists = await Cattle.findOne({ animalId: newAnimalId });
      if (exists) return res.status(409).json({ message: 'New Animal ID already exists' });
    }

    const updated = await Cattle.findOneAndUpdate(
      { animalId: currentAnimalId, userId },
      { animalId: newAnimalId, breed, age, health, notes, milk, fat },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Cattle not found' });

    res.status(200).json({ message: 'Cattle updated successfully', cattle: updated });
  } catch (err) {
    console.error('Error updating cattle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.post('/health/:animalId', Authentication, async (req, res) => {
  try {
    const animalId = req.params.animalId;
    const userId = req.userid;
    const { temperature, activity, notes } = req.body;

    if (temperature === undefined || !activity) {
      return res.status(400).json({ message: 'Temperature and activity are required' });
    }

    const cattle = await Cattle.findOne({ animalId, userId });
    if (!cattle) return res.status(404).json({ message: 'Cattle not found' });

    cattle.healthReadings.push({ temperature, activity, notes, date: new Date() });
    await cattle.save();

    res.status(200).json({ message: 'Health data added', cattle });
  } catch (err) {
    console.error('Error saving health reading:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.post('/ration-log/:animalId', Authentication, async (req, res) => {
  try {
    const animalId = req.params.animalId;
    const userId = req.userid;
    const { dryMatter, protein, water, concentrate, greenRoughage, dryRoughage } = req.body;

    const cattle = await Cattle.findOne({ animalId, userId });
    if (!cattle) return res.status(404).json({ message: 'Cattle not found' });

    cattle.rationLogs.push({ dryMatter, protein, water, concentrate, greenRoughage, dryRoughage, date: new Date() });
    await cattle.save();

    res.status(200).json({ message: 'Ration log saved', cattle });
  } catch (err) {
    console.error('Error saving ration log:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

cattleRoutes.delete('/delete/:animalId', Authentication, async (req, res) => {
  try {
    const animalId = req.params.animalId;
    const userId = req.userid;

    const deleted = await Cattle.findOneAndDelete({ animalId, userId });

    if (!deleted) return res.status(404).json({ message: 'Cattle not found' });

    res.status(200).json({ message: 'Cattle deleted successfully' });
  } catch (err) {
    console.error('Error deleting cattle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = cattleRoutes;

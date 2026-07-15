const express = require('express');
const router = express.Router();
const Cattle = require('../models/cattle');
const Authentication = require('../jwt');

router.post('/calculate', Authentication, async (req, res) => {
  try {
    const { bodyWeight, milk, fat, concentrateType, greenType, dryType } = req.body;

    if (bodyWeight === undefined || milk === undefined || fat === undefined) {
      return res.status(400).json({ message: 'Required ration fields missing' });
    }

    const dmRequirement = Number((bodyWeight * 0.03 + milk * 0.35).toFixed(2));
    const proteinRequirement = Number((milk * 0.15 + fat * 0.17).toFixed(2));
    const waterMin = Number((bodyWeight * 0.1).toFixed(2));
    const waterMax = Number((bodyWeight * 0.155).toFixed(2));

    const concentrate = Number((dmRequirement * 0.67).toFixed(2));
    const greenRoughage = Number((dmRequirement * 0.11).toFixed(2));
    const dryRoughage = Number((dmRequirement * 0.22).toFixed(2));

    res.status(200).json({
      selectedConcentrate: concentrateType,
      selectedGreen: greenType,
      selectedDry: dryType,
      dmRequirement,
      proteinRequirement,
      waterIntake: `${waterMin} L to ${waterMax} L`,
      concentrate,
      greenRoughage,
      dryRoughage
    });
  } catch (err) {
    console.error('Ration calculate error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

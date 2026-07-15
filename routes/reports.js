const express = require('express');
const router = express.Router();
const Cattle = require('../models/cattle');
const Authentication = require('../jwt');

router.get('/summary', Authentication, async (req, res) => {
  try {
    const cattle = await Cattle.find({ userId: req.userid });
    const total = cattle.length;
    const milkTotal = cattle.reduce((sum, item) => sum + (item.milk || 0), 0);
    const avgMilk = total ? Number((milkTotal / total).toFixed(2)) : 0;

    res.status(200).json({
      totalCattle: total,
      averageMilkProduction: avgMilk,
      cattle
    });
  } catch (err) {
    console.error('Reports summary error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

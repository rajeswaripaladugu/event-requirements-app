const express = require('express');
const router = express.Router();
const Requirement = require('../models/Requirement');

// POST - Create new requirement
router.post('/', async (req, res) => {
  try {
    const { hireType, eventDetails, plannerRequirements, performerRequirements, crewRequirements, contactInfo } = req.body;

    // Validate required fields
    if (!hireType || !eventDetails || !contactInfo) {
      return res.status(400).json({ error: 'Missing required fields: hireType, eventDetails, contactInfo' });
    }

    // Validate that the correct requirements object is provided
    if (hireType === 'planner' && !plannerRequirements) {
      return res.status(400).json({ error: 'plannerRequirements required for planner hire type' });
    }
    if (hireType === 'performer' && !performerRequirements) {
      return res.status(400).json({ error: 'performerRequirements required for performer hire type' });
    }
    if (hireType === 'crew' && !crewRequirements) {
      return res.status(400).json({ error: 'crewRequirements required for crew hire type' });
    }

    const requirement = new Requirement({
      hireType,
      eventDetails,
      plannerRequirements: hireType === 'planner' ? plannerRequirements : undefined,
      performerRequirements: hireType === 'performer' ? performerRequirements : undefined,
      crewRequirements: hireType === 'crew' ? crewRequirements : undefined,
      contactInfo
    });

    const saved = await requirement.save();
    res.status(201).json({
      message: 'Requirement posted successfully',
      data: saved,
      id: saved._id
    });
  } catch (error) {
    console.error('Error creating requirement:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET - List all requirements (optionally filtered by hireType)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.hireType) filter.hireType = req.query.hireType;
    const requirements = await Requirement.find(filter).sort({ createdAt: -1 });
    res.json({ data: requirements, count: requirements.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Get single requirement by ID
router.get('/:id', async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id);
    if (!requirement) return res.status(404).json({ error: 'Not found' });
    res.json({ data: requirement });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

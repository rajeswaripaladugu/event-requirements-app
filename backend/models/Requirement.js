const mongoose = require('mongoose');

const eventDetailsSchema = new mongoose.Schema({
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  location: { type: String, required: true },
  venue: { type: String }
});

const plannerRequirementsSchema = new mongoose.Schema({
  planningScope: { type: String, enum: ['full', 'partial', 'day-of'], required: true },
  budget: { type: String },
  guestCount: { type: Number },
  specificServices: [String],
  additionalNotes: { type: String }
});

const performerRequirementsSchema = new mongoose.Schema({
  performerType: { type: String, required: true },
  performanceDuration: { type: String },
  genre: { type: String },
  technicalRequirements: { type: String },
  budget: { type: String },
  additionalNotes: { type: String }
});

const crewRequirementsSchema = new mongoose.Schema({
  crewRoles: [{ type: String }],
  crewCount: { type: Number },
  experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'any'] },
  setupTime: { type: String },
  budget: { type: String },
  additionalNotes: { type: String }
});

const requirementSchema = new mongoose.Schema({
  hireType: {
    type: String,
    required: true,
    enum: ['planner', 'performer', 'crew']
  },
  eventDetails: { type: eventDetailsSchema, required: true },
  plannerRequirements: { type: plannerRequirementsSchema },
  performerRequirements: { type: performerRequirementsSchema },
  crewRequirements: { type: crewRequirementsSchema },
  contactInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String }
  },
  status: { type: String, default: 'pending', enum: ['pending', 'active', 'closed'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Requirement', requirementSchema);

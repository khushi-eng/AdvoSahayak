const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  clientName: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'pending'],
    default: 'active',
  },
  documents: [{
    name: String,
    url: String,
    uploadedAt: { type: Date, default: Date.now },
  }],
  notes: [{
    content: String,
    createdAt: { type: Date, default: Date.now },
  }],
  hearings: [{
    date: Date,
    description: String,
    outcome: String,
  }],
  deadlines: [{
    date: Date,
    description: String,
    completed: { type: Boolean, default: false },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Case', caseSchema);
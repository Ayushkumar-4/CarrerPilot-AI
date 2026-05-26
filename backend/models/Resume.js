const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  originalFileName: { type: String, required: true },
  parsedText: { type: String },
  atsScore: { type: Number },
  missingSkills: [{ type: String }],
  improvementSuggestions: [{ type: String }],
  summary: { type: String },
  jobRolePrediction: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);

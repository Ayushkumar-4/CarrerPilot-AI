const mongoose = require('mongoose');

const coverLetterSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeText: { type: String },
  jobDescription: { type: String },
  tone: { type: String },
  generatedContent: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('CoverLetter', coverLetterSchema);

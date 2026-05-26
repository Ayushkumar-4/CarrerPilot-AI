const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, required: true },
  questionsAndAnswers: [{
    question: { type: String, required: true },
    userAnswer: { type: String },
    feedback: { type: String },
    score: { type: Number }
  }],
  overallConfidenceScore: { type: Number },
  overallFeedback: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);

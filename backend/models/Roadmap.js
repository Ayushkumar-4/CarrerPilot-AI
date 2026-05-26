const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  currentSkills: [{ type: String }],
  dreamCompany: { type: String },
  timeAvailable: { type: String },
  weeklyPlan: [{
    week: { type: Number },
    focus: { type: String },
    topics: [{ type: String }],
    dsaRecommendations: [{ type: String }],
    projects: [{ type: String }]
  }],
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);

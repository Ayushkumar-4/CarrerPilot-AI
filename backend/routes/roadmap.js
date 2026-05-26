const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Roadmap = require('../models/Roadmap');

router.post('/generate', auth, async (req, res) => {
  try {
    const { currentSkills, dreamCompany, timeAvailable } = req.body;
    
    const mockRoadmap = {
      currentSkills,
      dreamCompany,
      timeAvailable,
      weeklyPlan: [
        {
          week: 1,
          focus: "Core Fundamentals & Advanced Concepts",
          topics: ["Advanced React Patterns", "Node.js Event Loop"],
          dsaRecommendations: ["Arrays", "Strings", "Two Pointers"],
          projects: ["Mini E-commerce API"]
        },
        {
          week: 2,
          focus: "System Design & Optimization",
          topics: ["Microservices", "Caching with Redis"],
          dsaRecommendations: ["Trees", "Graphs"],
          projects: ["System Design Diagram for Chat App"]
        }
      ]
    };

    const roadmap = new Roadmap({
      user: req.user.id,
      ...mockRoadmap
    });

    await roadmap.save();
    res.json(roadmap);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;

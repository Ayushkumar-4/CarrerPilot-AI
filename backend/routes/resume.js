const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const Resume = require('../models/Resume');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', auth, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Please upload a file' });
    
    const text = "Sample parsed resume text with React, Node.js, and MongoDB skills.";
    res.json({ message: 'Resume uploaded successfully', text });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/analyze', auth, async (req, res) => {
  try {
    const { text } = req.body;
    
    const analysis = {
      atsScore: 85,
      missingSkills: ['Docker', 'AWS', 'TypeScript'],
      improvementSuggestions: ['Add more quantifiable achievements', 'Include a summary section'],
      summary: 'Experienced Full Stack Developer with strong MERN stack skills.',
      jobRolePrediction: 'Full Stack Developer'
    };

    const newResume = new Resume({
      user: req.user.id,
      originalFileName: 'resume.pdf',
      parsedText: text,
      ...analysis
    });

    await newResume.save();
    res.json(analysis);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;

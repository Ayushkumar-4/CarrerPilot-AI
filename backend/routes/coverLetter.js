const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const CoverLetter = require('../models/CoverLetter');

router.post('/generate', auth, async (req, res) => {
  try {
    const { resumeText, jobDescription, tone } = req.body;
    
    const mockCoverLetter = `Dear Hiring Manager,\n\nI am excited to apply for the position. With my background, I believe I am a great fit.\n\nBest,\n[Your Name]`;

    const coverLetter = new CoverLetter({
      user: req.user.id,
      resumeText,
      jobDescription,
      tone,
      generatedContent: mockCoverLetter
    });

    await coverLetter.save();
    res.json({ coverLetter: mockCoverLetter });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;

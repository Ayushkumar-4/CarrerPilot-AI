const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const InterviewSession = require('../models/InterviewSession');

router.post('/start', auth, async (req, res) => {
  try {
    const { role } = req.body;
    const mockQuestions = [
      "Tell me about a time you faced a difficult technical challenge.",
      `What are the core concepts of a ${role}?`,
      "How do you handle conflict in a team?"
    ];
    res.json({ questions: mockQuestions });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/evaluate', auth, async (req, res) => {
  try {
    const { role, answers } = req.body;
    
    const evaluation = {
      overallFeedback: "Good answers, but try to be more specific with examples.",
      overallConfidenceScore: 78,
      details: answers.map(a => ({
        question: a.question,
        userAnswer: a.answer,
        feedback: "Could elaborate more on the 'why'.",
        score: 7
      }))
    };

    const session = new InterviewSession({
      user: req.user.id,
      role,
      questionsAndAnswers: evaluation.details,
      overallConfidenceScore: evaluation.overallConfidenceScore,
      overallFeedback: evaluation.overallFeedback
    });

    await session.save();
    res.json(evaluation);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;

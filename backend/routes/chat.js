const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ChatHistory = require('../models/ChatHistory');

router.get('/history', auth, async (req, res) => {
  try {
    const history = await ChatHistory.findOne({ user: req.user.id });
    if (!history) {
      return res.json([]);
    }
    res.json(history.messages);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    let history = await ChatHistory.findOne({ user: req.user.id });
    
    if (!history) {
      history = new ChatHistory({ user: req.user.id, messages: [] });
    }

    history.messages.push({ role: 'user', content: message });
    
    const aiResponse = `This is a mock AI response to: "${message}". I am your AI Career Mentor!`;
    
    history.messages.push({ role: 'ai', content: aiResponse });
    await history.save();

    res.json({ reply: aiResponse });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;

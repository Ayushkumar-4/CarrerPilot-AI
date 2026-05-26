const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const passport = require('passport');
const crypto = require('crypto');

const generateOAuthResponse = (req, res) => {
  const payload = { user: { id: req.user.id } };
  jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' }, (err, token) => {
    if (err) {
      return res.redirect('http://localhost:5173/login?error=auth_failed');
    }
    res.redirect(`http://localhost:5173/auth/success?token=${token}&name=${encodeURIComponent(req.user.name)}`);
  });
};

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    user = new User({ name, email, password });
    await user.save();

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid Credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' });

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/stats/increment', auth, async (req, res) => {
  try {
    const { field } = req.body;
    const validFields = ['resumeScore', 'interviews', 'roadmapProgress', 'aiChats'];
    
    if (!validFields.includes(field)) {
      return res.status(400).json({ message: 'Invalid stat field' });
    }
    
    const updateQuery = {};
    updateQuery[`stats.${field}`] = 1;
    
    await User.findByIdAndUpdate(req.user.id, { $inc: updateQuery });
    res.json({ success: true });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/stats/set', auth, async (req, res) => {
  try {
    const { field, value } = req.body;
    const validFields = ['resumeScore', 'interviews', 'roadmapProgress', 'aiChats'];
    
    if (!validFields.includes(field)) {
      return res.status(400).json({ message: 'Invalid stat field' });
    }
    
    const updateQuery = {};
    updateQuery[`stats.${field}`] = value;
    
    await User.findByIdAndUpdate(req.user.id, { $set: updateQuery });
    res.json({ success: true });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
    
    // Log it instead of emailing since we don't have SMTP setup
    console.log('\n======================================================');
    console.log('PASSWORD RESET LINK GENERATED (NO SMTP CONFIGURED):');
    console.log(resetUrl);
    console.log('======================================================\n');
    
    res.json({ message: 'Reset link generated successfully. Please check the backend console.' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    // Let the pre-save hook hash the new password
    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Password has been reset successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: 'http://localhost:5173/login?error=auth_failed', session: false }), generateOAuthResponse);

router.get('/github', passport.authenticate('github', { scope: ['user:email'], session: false }));
router.get('/github/callback', passport.authenticate('github', { failureRedirect: 'http://localhost:5173/login?error=auth_failed', session: false }), generateOAuthResponse);

module.exports = router;

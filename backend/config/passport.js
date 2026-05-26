const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || 'dummy_id',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'dummy_secret',
    callbackURL: '/api/auth/google/callback',
    proxy: true
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      
      if (!user) {
        let existingUser = await User.findOne({ email: profile.emails[0].value });
        if (existingUser) {
           existingUser.googleId = profile.id;
           existingUser.avatar = existingUser.avatar || profile.photos[0].value;
           await existingUser.save();
           return done(null, existingUser);
        }

        user = new User({
          name: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
          avatar: profile.photos[0].value,
          authProvider: 'google'
        });
        await user.save();
      }
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID || 'dummy_id',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || 'dummy_secret',
    callbackURL: '/api/auth/github/callback',
    scope: ['user:email']
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ githubId: profile.id });
      
      const email = profile.emails && profile.emails.length > 0 
                    ? profile.emails[0].value 
                    : `${profile.username}@github.com`;

      if (!user) {
        let existingUser = await User.findOne({ email: email });
        if (existingUser) {
           existingUser.githubId = profile.id;
           existingUser.avatar = existingUser.avatar || (profile.photos && profile.photos[0].value);
           await existingUser.save();
           return done(null, existingUser);
        }

        user = new User({
          name: profile.displayName || profile.username,
          email: email,
          githubId: profile.id,
          avatar: profile.photos && profile.photos[0].value,
          authProvider: 'github'
        });
        await user.save();
      }
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));

module.exports = passport;

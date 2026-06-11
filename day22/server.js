const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/User');

const app = express();
const PORT = 4001;

// Setup View Engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Challenge 1: Form Handling (Body Parser)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Setup Session
app.use(session({
  secret: 'skillsphere_secret',
  resave: false,
  saveUninitialized: false
}));

// Setup Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport Local Strategy Configuration
passport.use(new LocalStrategy({
  usernameField: 'email'
}, async (email, password, done) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return done(null, false, { message: 'Incorrect email.' });
    }
    // In a real app, you would use bcrypt to compare passwords
    if (user.password !== password) {
      return done(null, false, { message: 'Incorrect password.' });
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

// Serialize and Deserialize User
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// Challenge 2: Database Integration
// Connect to MongoDB
mongoose.connect('mongodb+srv://lalithmr:lalithmr@cluster0.cxeqd1q.mongodb.net/skillsphere-lms')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));


// Routes

// Home route
app.get('/', (req, res) => {
  res.send('<h1>Welcome to SkillSphere LMS</h1><p><a href="/login">Login</a> or <a href="/register">Register</a></p>');
});

// Challenge 1: Registration Form
app.get('/register', (req, res) => {
  res.render('register');
});

app.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const newUser = new User({ name, email, password, role });
    await newUser.save();
    console.log('Data successfully saved for user:', email); // Challenge 2: Confirmed via console log
    res.send(`Registration successful for ${name}`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error during registration');
  }
});

// Login Form
app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', passport.authenticate('local', {
  failureRedirect: '/login'
}), (req, res) => {
  // Successful authentication
  if (req.user.role === 'admin') {
    res.redirect('/admin');
  } else {
    res.send('Logged in successfully! <br> <a href="/admin">Try to access Admin</a>');
  }
});

// Logout
app.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('/login');
  });
});

// Challenge 3: Authentication and RBAC
// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).send('Access Denied'); // Not logged in
  }
  if (req.user.role !== 'admin') {
    return res.status(403).send('Access Denied'); // Logged in but not admin
  }
  next();
};

app.get('/admin', isAdmin, (req, res) => {
  res.send('Welcome, Admin!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

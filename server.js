const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const dotenv = require('dotenv');
const methodOverride = require('method-override');

dotenv.config();

const app = express();

// Connect to MongoDB with simpler options
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Simple memory store fallback if MongoDB session store fails
let sessionStore;

try {
  sessionStore = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: 'sessions',
    ttl: 24 * 60 * 60, // 1 day
    autoRemove: 'native',
    touchAfter: 24 * 3600
  });
  console.log('✅ Using MongoDB session store');
} catch (error) {
  console.error('❌ Failed to create MongoDB session store:', error);
  console.log('⚠️ Falling back to memory store (sessions will not persist across restarts)');
  sessionStore = new session.MemoryStore();
}

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'davixhdm-fallback-secret',
  resave: false,
  saveUninitialized: false,
  store: sessionStore,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  },
  name: 'davixhdm.sid'
}));

// Make user available to all views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  console.log('📝 Session user:', req.session.user ? 'Logged in' : 'Not logged in');
  next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/admin', require('./routes/admin'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { user: req.session.user || null });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.stack);
  res.status(500).send('Something broke! Please check server logs.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`🔐 Admin: http://localhost:${PORT}/admin/login`);
});
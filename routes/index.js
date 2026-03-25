const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const Project = require('../models/Project');
const Photo = require('../models/Photo');
const Contact = require('../models/Contact');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
});

const upload = multer({ storage: storage });

// Home page
router.get('/', async (req, res) => {
  try {
    const services = await Service.find().sort('order');
    const projects = await Project.find().sort('-createdAt');
    const photos = await Photo.find().sort('-createdAt');
    
    res.render('index', {
      services,
      projects,
      photos,
      user: req.session.user || null  // Make sure user is passed
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// Contact form submission
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    await Contact.create({ name, email, message });
    res.redirect('/?message=Message sent successfully');
  } catch (error) {
    console.error(error);
    res.redirect('/?error=Failed to send message');
  }
});

// Get project details
router.get('/project/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    res.json(project);
  } catch (error) {
    res.status(404).json({ error: 'Project not found' });
  }
});

module.exports = router;
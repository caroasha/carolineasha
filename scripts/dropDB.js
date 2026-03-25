const mongoose = require('mongoose');
const Service = require('../models/Service');
const Project = require('../models/Project');
const Photo = require('../models/Photo');
const Contact = require('../models/Contact');
require('dotenv').config();

async function dropDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Delete all documents from each collection
    await Service.deleteMany({});
    console.log('🗑️ Services cleared');

    await Project.deleteMany({});
    console.log('🗑️ Projects cleared');

    await Photo.deleteMany({});
    console.log('🗑️ Photos cleared');

    await Contact.deleteMany({});
    console.log('🗑️ Contacts cleared');

    console.log('✅ All data dropped successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error dropping database:', error);
    process.exit(1);
  }
}

dropDB();
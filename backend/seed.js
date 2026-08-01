const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Workspace = require('./models/Workspace');
const Project = require('./models/Project');
const Task = require('./models/Task');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected!');

    console.log('Clearing existing data...');
    await User.deleteMany();
    await Workspace.deleteMany();
    await Project.deleteMany();
    await Task.deleteMany();
    console.log('Data cleared.');

    console.log('Seeding new data...');
    
    // Create User
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    // Password will be hashed by the pre-save hook
    await adminUser.save();
    console.log('Admin User created:', adminUser.email);

    const regularUser = new User({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'password123',
      role: 'user',
      isVerified: true
    });
    await regularUser.save();
    console.log('Regular User created:', regularUser.email);

    // Create Workspace
    const workspace = await Workspace.create({
      name: 'CodeAlpha Workspace',
      owner: adminUser._id,
      members: [
        { user: adminUser._id, role: 'owner' },
        { user: regularUser._id, role: 'member' }
      ]
    });
    console.log('Workspace created:', workspace.name);

    // Create Project
    const project = await Project.create({
      name: 'OmniPlan Alpha',
      description: 'The main project board for the OmniPlan release.',
      workspace: workspace._id,
      owner: adminUser._id,
      members: [adminUser._id, regularUser._id],
      color: '#4f46e5'
    });
    console.log('Project created:', project.name);

    // Create Tasks
    const tasks = [
      {
        title: 'Design UI Wireframes',
        description: 'Create low-fidelity wireframes for the dashboard.',
        status: 'done',
        priority: 'high',
        project: project._id,
        assignee: adminUser._id,
        createdBy: adminUser._id,
        position: 0
      },
      {
        title: 'Setup MongoDB Database',
        description: 'Initialize the Mongoose models and establish connection.',
        status: 'inprogress',
        priority: 'high',
        project: project._id,
        assignee: regularUser._id,
        createdBy: adminUser._id,
        position: 1
      },
      {
        title: 'Implement Dark Mode',
        description: 'Add Tailwind dark mode classes to all components.',
        status: 'todo',
        priority: 'medium',
        project: project._id,
        assignee: regularUser._id,
        createdBy: adminUser._id,
        position: 2
      },
      {
        title: 'Write Seed Script',
        description: 'Create a script to populate the database with initial data.',
        status: 'done',
        priority: 'low',
        project: project._id,
        assignee: adminUser._id,
        createdBy: adminUser._id,
        position: 3
      }
    ];

    await Task.insertMany(tasks);
    console.log('Tasks created.');

    console.log('Database Seeding Completed Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

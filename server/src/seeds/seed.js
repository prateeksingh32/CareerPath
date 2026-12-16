import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Career } from '../models/Career.js';
import { Simulation } from '../models/Simulation.js';
import { Roadmap } from '../models/Roadmap.js';
import { defaultCareers } from '../data/defaultCareers.js';
import { defaultSimulations } from '../data/defaultSimulations.js';
import { defaultRoadmaps } from '../data/defaultRoadmaps.js';

dotenv.config();

const seed = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/careerpath';
  console.log(`Connecting to ${uri} to seed database...`);

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully.');

    // Clear existing
    await Career.deleteMany({});
    await Simulation.deleteMany({});
    console.log('Cleared existing collections.');

    // Seed Careers
    await Career.insertMany(defaultCareers);
    console.log(`Successfully seeded ${defaultCareers.length} careers.`);

    // Seed Simulations
    await Simulation.insertMany(defaultSimulations);
    console.log(`Successfully seeded ${defaultSimulations.length} simulations.`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
};

seed();

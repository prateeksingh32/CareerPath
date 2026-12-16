import mongoose from 'mongoose';

const simulationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  careerId: { type: String, required: true },
  careerTitle: { type: String, required: true },
  industry: String,
  difficulty: String,
  estimatedMinutes: Number,
  scenario: { type: String, required: true },
  skillsAssessed: [String],
  contextData: mongoose.Schema.Types.Mixed,
  tasks: [{
    id: String,
    step: Number,
    title: String,
    instruction: String,
    type: { type: String, default: 'single-choice' },
    options: [{
      id: String,
      text: String,
      explanation: String,
      isCorrect: Boolean,
      skillPoints: mongoose.Schema.Types.Mixed,
    }],
  }],
}, { timestamps: true });

export const Simulation = mongoose.model('Simulation', simulationSchema);

import mongoose from 'mongoose';

const simulationAttemptSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  simulationId: { type: String, required: true },
  careerId: String,
  answers: [{
    taskId: String,
    selectedOptionId: String,
    isCorrect: Boolean,
  }],
  score: Number, // percentage
  passed: Boolean,
  totalTasks: Number,
  correctTasks: Number,
  skillBreakdown: mongoose.Schema.Types.Mixed,
  feedback: [String],
}, { timestamps: true });

export const SimulationAttempt = mongoose.model('SimulationAttempt', simulationAttemptSchema);

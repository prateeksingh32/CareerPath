import mongoose from 'mongoose';

const roadmapSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  careerId: { type: String, required: true },
  careerTitle: String,
  description: String,
  overallProgress: { type: Number, default: 0 },
  milestones: [{
    id: String,
    title: String,
    skill: String,
    learningObjective: String,
    resource: {
      title: String,
      url: String,
      type: { type: String },
      free: Boolean,
    },
    practiceActivity: String,
    estimatedEffort: String,
    completed: { type: Boolean, default: false },
    completedAt: Date,
  }],
}, { timestamps: true });

export const Roadmap = mongoose.model('Roadmap', roadmapSchema);

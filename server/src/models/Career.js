import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  industry: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  description: { type: String, required: true },
  overview: { type: String },
  responsibilities: [String],
  requiredSkills: [{
    name: String,
    level: String,
    category: String,
    weight: Number,
  }],
  preferredEducation: String,
  exampleTasks: [String],
  learningResources: [{
    title: String,
    url: String,
    type: { type: String },
    free: Boolean,
  }],
  simulationId: String,
  matchKeywords: [String],
}, { timestamps: true });

export const Career = mongoose.model('Career', careerSchema);

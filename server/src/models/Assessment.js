import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  academicBackground: String,
  interests: [String],
  workStyle: [String],
  currentSkills: [{
    name: String,
    level: String, // Beginner, Intermediate, Advanced
  }],
  targetIndustries: [String],
  learningGoals: [String],
  recommendations: [{
    careerId: String,
    title: String,
    matchScore: Number, // 0 - 100
    matchedSkills: [String],
    growthSkills: [String],
    explanation: String,
  }],
}, { timestamps: true });

export const Assessment = mongoose.model('Assessment', assessmentSchema);

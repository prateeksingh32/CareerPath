import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  academicBackground: {
    type: String,
    default: 'Undergraduate Student',
  },
  graduationYear: {
    type: Number,
    default: 2026,
  },
  totalPoints: {
    type: Number,
    default: 0,
  },
  savedCareers: [{
    type: String, // career ids
  }],
  completedSimulations: [{
    simulationId: String,
    careerId: String,
    level: String,
    score: Number,
    passed: Boolean,
    completedAt: { type: Date, default: Date.now },
  }],
  careerProgress: [{
    careerId: String,
    level: String,
    levelNumber: Number,
    score: Number,
    passed: Boolean,
    completedTasks: Number,
    rubricBreakdown: mongoose.Schema.Types.Mixed,
    savedAnswers: mongoose.Schema.Types.Mixed,
    lastActiveTask: Number,
    updatedAt: { type: Date, default: Date.now },
  }],
  assessmentCompleted: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model('User', userSchema);

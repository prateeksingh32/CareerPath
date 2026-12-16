import bcrypt from 'bcryptjs';
import { generateToken } from '../middleware/auth.js';
import { memoryDB } from '../models/store.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, academicBackground, graduationYear } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters.',
      });
    }

    const { isConnected } = getDbStatus();

    if (isConnected) {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        academicBackground,
        graduationYear: graduationYear ? Number(graduationYear) : 2026,
      });

      const token = generateToken(user._id);
      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          academicBackground: user.academicBackground,
          graduationYear: user.graduationYear,
          savedCareers: user.savedCareers,
          assessmentCompleted: user.assessmentCompleted,
        },
      });
    } else {
      // Memory fallback
      const existingUser = await memoryDB.findUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      const user = await memoryDB.createUser({
        name,
        email,
        password,
        academicBackground,
        graduationYear,
      });

      const token = generateToken(user.id);
      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          academicBackground: user.academicBackground,
          graduationYear: user.graduationYear,
          savedCareers: user.savedCareers,
          assessmentCompleted: user.assessmentCompleted,
        },
      });
    }
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const { isConnected } = getDbStatus();

    if (isConnected) {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = generateToken(user._id);
      return res.json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          academicBackground: user.academicBackground,
          graduationYear: user.graduationYear,
          savedCareers: user.savedCareers,
          assessmentCompleted: user.assessmentCompleted,
        },
      });
    } else {
      const user = await memoryDB.findUserByEmail(email);
      if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = generateToken(user.id);
      return res.json({
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          academicBackground: user.academicBackground,
          graduationYear: user.graduationYear,
          savedCareers: user.savedCareers,
          assessmentCompleted: user.assessmentCompleted,
        },
      });
    }
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, academicBackground, graduationYear } = req.body;
    const { isConnected } = getDbStatus();

    if (isConnected) {
      const user = await User.findByIdAndUpdate(
        req.user.id,
        { name, academicBackground, graduationYear: Number(graduationYear) },
        { new: true, runValidators: true }
      ).select('-password');

      return res.json({ success: true, user });
    } else {
      const updated = await memoryDB.updateUser(req.user.id, {
        name,
        academicBackground,
        graduationYear: Number(graduationYear),
      });
      return res.json({ success: true, user: updated });
    }
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide an email address.' });
    }
    // Simulation / safe response for student project password recovery interface
    return res.json({
      success: true,
      message: `Password reset instructions have been dispatched to ${email}. Check your inbox.`,
    });
  } catch (err) {
    next(err);
  }
};

import jwt from 'jsonwebtoken';
import { memoryDB } from '../models/store.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

const JWT_SECRET = process.env.JWT_SECRET || (
  process.env.NODE_ENV === 'production'
    ? (() => { throw new Error('FATAL: JWT_SECRET environment variable must be set in production.'); })()
    : 'careerpath_super_secret_jwt_key_2026_dev'
);

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '7d' });
};

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route. Please log in.',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const { isConnected } = getDbStatus();

    let user;
    if (isConnected) {
      user = await User.findById(decoded.id).select('-password');
    } else {
      user = await memoryDB.findUserById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists.',
      });
    }

    // Attach user to req
    req.user = {
      id: user.id || user._id,
      _id: user.id || user._id,
      name: user.name,
      email: user.email,
      role: user.role || 'user',
      academicBackground: user.academicBackground,
      graduationYear: user.graduationYear,
      savedCareers: user.savedCareers || [],
      completedSimulations: user.completedSimulations || [],
      assessmentCompleted: user.assessmentCompleted || false,
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token. Please log in again.',
    });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: Admin access required.',
    });
  }
  next();
};

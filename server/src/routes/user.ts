import express, { Response } from 'express';
import User from '../models/User';
import { protect, AuthRequest } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/user/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.userId).select('-password');
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/user/all
// @desc    Get all users except the current user
// @access  Private
router.get('/all', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await User.find({ _id: { $ne: req.user?.userId } }).select('-password');
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { 
      skills, 
      experienceLevel, 
      achievements, 
      github, 
      rating, 
      availability 
    } = req.body;

    const profileFields: any = {};
    if (skills) profileFields.skills = Array.isArray(skills) ? skills : skills.split(',').map((s: string) => s.trim());
    if (experienceLevel) profileFields.experienceLevel = experienceLevel;
    if (achievements) profileFields.achievements = Array.isArray(achievements) ? achievements : achievements.split('\n').filter((a: string) => a.trim() !== '');
    if (github) profileFields.github = github;
    if (rating !== undefined) profileFields.rating = rating;
    if (availability) profileFields.availability = availability;

    const user = await User.findByIdAndUpdate(
      req.user?.userId,
      { $set: profileFields },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

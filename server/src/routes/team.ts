import express, { Response } from 'express';
import Team from '../models/Team';
import { protect, AuthRequest } from '../middleware/auth';

const router = express.Router();

// @route   POST /api/team/create
// @desc    Create a new team
// @access  Private
router.post('/create', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name } = req.body;
    if (!name) {
      res.status(400).json({ message: 'Team name is required' });
      return;
    }

    const newTeam = new Team({
      name,
      createdBy: req.user?.userId,
      members: [req.user?.userId],
    });

    const team = await newTeam.save();
    res.json(team);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/team/my
// @desc    Get current user teams
// @access  Private
router.get('/my', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const teams = await Team.find({ members: req.user?.userId })
      .populate('members', 'name email skills')
      .populate('createdBy', 'name');
    res.json(teams);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

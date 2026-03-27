import express, { Response } from 'express';
import Invite from '../models/Invite';
import Team from '../models/Team';
import { protect, AuthRequest } from '../middleware/auth';

const router = express.Router();

// @route   POST /api/invite
// @desc    Send an invite
// @access  Private
router.post('/', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { toUser, teamId } = req.body;
    const fromUser = req.user?.userId;

    // Check if team exists and user is part of it
    const team = await Team.findById(teamId);
    if (!team || !team.members.includes(fromUser as any)) {
      res.status(403).json({ message: 'You must be a member of the team to invite others' });
      return;
    }

    // Prevent inviting self
    if (toUser === fromUser) {
      res.status(400).json({ message: 'You cannot invite yourself' });
      return;
    }

    // Prevent duplicate pending invites
    const existingInvite = await Invite.findOne({ toUser, teamId, status: 'pending' });
    if (existingInvite) {
      res.status(400).json({ message: 'An invite is already pending for this user and team' });
      return;
    }

    // Check if user is already in team
    if (team.members.includes(toUser as any)) {
      res.status(400).json({ message: 'User is already a member of this team' });
      return;
    }

    const invite = new Invite({ fromUser, toUser, teamId });
    await invite.save();
    res.json({ message: 'Invite sent successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/invite
// @desc    Get user's incoming invites
// @access  Private
router.get('/', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const invites = await Invite.find({ toUser: req.user?.userId, status: 'pending' })
      .populate('fromUser', 'name email')
      .populate('teamId', 'name');
    res.json(invites);
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/invite/accept
// @desc    Accept an invite
// @access  Private
router.post('/accept', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { inviteId } = req.body;
    const invite = await Invite.findById(inviteId);

    if (!invite || invite.toUser.toString() !== req.user?.userId) {
      res.status(404).json({ message: 'Invite not found or unauthorized' });
      return;
    }

    if (invite.status !== 'pending') {
      res.status(400).json({ message: 'Invite has already been processed' });
      return;
    }

    // Add user to team
    await Team.findByIdAndUpdate(invite.teamId, {
      $addToSet: { members: req.user?.userId }
    });

    invite.status = 'accepted';
    await invite.save();

    res.json({ message: 'Invite accepted and joined team' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/invite/reject
// @desc    Reject an invite
// @access  Private
router.post('/reject', protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { inviteId } = req.body;
    const invite = await Invite.findById(inviteId);

    if (!invite || invite.toUser.toString() !== req.user?.userId) {
      res.status(404).json({ message: 'Invite not found or unauthorized' });
      return;
    }

    invite.status = 'rejected';
    await invite.save();

    res.json({ message: 'Invite rejected' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

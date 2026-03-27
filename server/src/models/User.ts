import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  skills: { type: [String], default: [] },
  experienceLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  achievements: { type: [String], default: [] },
  github: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  availability: { type: String, enum: ['full-time', 'part-time', 'weekends'], default: 'full-time' },
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
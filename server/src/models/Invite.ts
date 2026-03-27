import { Schema, model, Document, Types } from 'mongoose';

export interface IInvite extends Document {
  fromUser: Types.ObjectId;
  toUser: Types.ObjectId;
  teamId: Types.ObjectId;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

const InviteSchema = new Schema<IInvite>({
  fromUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  toUser: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  teamId: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'rejected'], 
    default: 'pending' 
  },
  createdAt: { type: Date, default: Date.now },
});

export default model<IInvite>('Invite', InviteSchema);

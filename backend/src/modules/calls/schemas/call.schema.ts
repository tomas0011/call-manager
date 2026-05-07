import mongoose, { Document, Schema } from 'mongoose';

const CALL_STATES = ['pending', 'in-progress', 'completed', 'callback', 'cancelled'];

export interface ICall extends Document {
  isIn: boolean;
  callType: 'in' | 'out';
  subtype: string;
  clientType?: mongoose.Types.ObjectId;
  client?: mongoose.Types.ObjectId;
  reason: string;
  note: string;
  state: string;
  sell?: mongoose.Types.ObjectId;
  crosssell?: mongoose.Types.ObjectId;
  nextCallback?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CallSchema = new Schema<ICall>(
  {
    isIn: {
      type: Boolean,
      default: true,
    },
    callType: {
      type: String,
      enum: ['in', 'out'],
      default: 'in',
    },
    subtype: {
      type: String,
      required: true,
    },
    clientType: {
      type: Schema.Types.ObjectId,
      ref: 'ClientType',
    },
    client: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
    },
    reason: {
      type: String,
    },
    note: {
      type: String,
      default: '',
    },
    state: {
      type: String,
      enum: CALL_STATES,
      default: 'pending',
    },
    sell: {
      type: Schema.Types.ObjectId,
      ref: 'Sell',
    },
    crosssell: {
      type: Schema.Types.ObjectId,
      ref: 'Crosssell',
    },
    nextCallback: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

CallSchema.index({ client: 1 });
CallSchema.index({ state: 1 });
CallSchema.index({ createdAt: -1 });
CallSchema.index({ callType: 1 });
CallSchema.index({ subtype: 1 });

export const CallModel = mongoose.model<ICall>('Call', CallSchema);
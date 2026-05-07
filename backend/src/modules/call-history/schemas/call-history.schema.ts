import mongoose, { Document, Schema } from 'mongoose';

export interface ICallHistory extends Document {
  call: mongoose.Types.ObjectId;
  timestamp: Date;
  state: string;
  note?: string;
  createdAt: Date;
}

const CallHistorySchema = new Schema<ICallHistory>(
  {
    call: {
      type: Schema.Types.ObjectId,
      ref: 'Call',
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    state: {
      type: String,
      required: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: [500, 'La nota no puede exceder 500 caracteres'],
    },
  },
  {
    timestamps: true,
  }
);

CallHistorySchema.index({ call: 1, timestamp: -1 });

export const CallHistoryModel = mongoose.model<ICallHistory>('CallHistory', CallHistorySchema);
import mongoose, { Document, Schema } from 'mongoose';

export interface ISell extends Document {
  services: mongoose.Types.ObjectId[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SellSchema = new Schema<ISell>(
  {
    services: [{
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    }],
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Las notas no pueden exceder 500 caracteres'],
    },
  },
  {
    timestamps: true,
  }
);

export const SellModel = mongoose.model<ISell>('Sell', SellSchema);
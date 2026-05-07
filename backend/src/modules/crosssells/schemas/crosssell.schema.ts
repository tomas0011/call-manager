import mongoose, { Document, Schema } from 'mongoose';

export interface ICrosssell extends Document {
  services: mongoose.Types.ObjectId[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CrosssellSchema = new Schema<ICrosssell>(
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

export const CrosssellModel = mongoose.model<ICrosssell>('Crosssell', CrosssellSchema);
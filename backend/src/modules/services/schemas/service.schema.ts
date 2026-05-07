import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
  name: string;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del servicio es requerido'],
      trim: true,
      maxlength: [100, 'El nombre no puede exceder 100 caracteres'],
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

ServiceSchema.index({ name: 'text' });

export const ServiceModel = mongoose.model<IService>('Service', ServiceSchema);
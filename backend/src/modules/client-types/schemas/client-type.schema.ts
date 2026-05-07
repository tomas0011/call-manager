import mongoose, { Document, Schema } from 'mongoose';

export interface IClientType extends Document {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClientTypeSchema = new Schema<IClientType>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del tipo de cliente es requerido'],
      trim: true,
      maxlength: [50, 'El nombre no puede exceder 50 caracteres'],
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

ClientTypeSchema.index({ name: 1 });

export const ClientTypeModel = mongoose.model<IClientType>('ClientType', ClientTypeSchema);
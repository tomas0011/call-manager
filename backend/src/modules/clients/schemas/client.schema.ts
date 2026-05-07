import mongoose, { Document, Schema } from 'mongoose';

export interface IClient extends Document {
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del cliente es requerido'],
      trim: true,
      maxlength: [150, 'El nombre no puede exceder 150 caracteres'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [20, 'El teléfono no puede exceder 20 caracteres'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: [100, 'El email no puede exceder 100 caracteres'],
    },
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

// Índices para búsqueda
ClientSchema.index({ name: 'text', phone: 'text', email: 'text' });
ClientSchema.index({ name: 1 });
ClientSchema.index({ phone: 1 });
ClientSchema.index({ createdAt: -1 });

export const ClientModel = mongoose.model<IClient>('Client', ClientSchema);
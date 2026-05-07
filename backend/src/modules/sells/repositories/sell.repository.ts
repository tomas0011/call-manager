import { ISell, SellModel } from '../schemas/sell.schema.js';

export class SellRepository {
  async create(data: Partial<ISell>): Promise<ISell> {
    return SellModel.create(data);
  }

  async findById(id: string): Promise<ISell | null> {
    return SellModel.findById(id).populate('services').lean();
  }

  async findAll(): Promise<ISell[]> {
    return SellModel.find().populate('services').sort({ createdAt: -1 }).lean();
  }

  async update(id: string, data: Partial<ISell>): Promise<ISell | null> {
    return SellModel.findByIdAndUpdate(id, data, { new: true }).populate('services');
  }

  async delete(id: string): Promise<boolean> {
    const result = await SellModel.findByIdAndDelete(id);
    return result !== null;
  }
}

export const sellRepository = new SellRepository();
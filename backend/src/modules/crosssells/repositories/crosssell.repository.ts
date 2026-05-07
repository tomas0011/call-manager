import { ICrosssell, CrosssellModel } from '../schemas/crosssell.schema.js';

export class CrosssellRepository {
  async create(data: Partial<ICrosssell>): Promise<ICrosssell> {
    return CrosssellModel.create(data);
  }

  async findById(id: string): Promise<ICrosssell | null> {
    return CrosssellModel.findById(id).populate('services').lean();
  }

  async findAll(): Promise<ICrosssell[]> {
    return CrosssellModel.find().populate('services').sort({ createdAt: -1 }).lean();
  }

  async update(id: string, data: Partial<ICrosssell>): Promise<ICrosssell | null> {
    return CrosssellModel.findByIdAndUpdate(id, data, { new: true }).populate('services');
  }

  async delete(id: string): Promise<boolean> {
    const result = await CrosssellModel.findByIdAndDelete(id);
    return result !== null;
  }
}

export const crosssellRepository = new CrosssellRepository();
import { IClientType, ClientTypeModel } from '../schemas/client-type.schema.js';

export class ClientTypeRepository {
  async create(data: Partial<IClientType>): Promise<IClientType> {
    return ClientTypeModel.create(data);
  }

  async findById(id: string): Promise<IClientType | null> {
    return ClientTypeModel.findById(id).lean();
  }

  async findAll(): Promise<IClientType[]> {
    return ClientTypeModel.find().sort({ name: 1 }).lean();
  }

  async findByName(name: string): Promise<IClientType | null> {
    return ClientTypeModel.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } }).lean();
  }

  async update(id: string, data: Partial<IClientType>): Promise<IClientType | null> {
    return ClientTypeModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await ClientTypeModel.findByIdAndDelete(id);
    return result !== null;
  }
}

export const clientTypeRepository = new ClientTypeRepository();
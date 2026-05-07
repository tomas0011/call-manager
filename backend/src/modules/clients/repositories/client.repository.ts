import { FilterQuery, QueryOptions } from 'mongoose';
import { IClient, ClientModel } from '../schemas/client.schema.js';

export interface ClientSearchQuery {
  q?: string;
  limit?: number;
}

export class ClientRepository {
  async create(data: Partial<IClient>): Promise<IClient> {
    return ClientModel.create(data);
  }

  async findById(id: string): Promise<IClient | null> {
    return ClientModel.findById(id).lean();
  }

  async findAll(query: {
    page: number;
    limit: number;
    search?: string;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  }): Promise<{ clients: IClient[]; total: number }> {
    const { page, limit, search, sortBy, sortOrder } = query;
    const skip = (page - 1) * limit;

    const filter: FilterQuery<IClient> = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const sort: QueryOptions['sort'] = {
      [sortBy]: sortOrder === 'asc' ? 1 : -1,
    };

    const [clients, total] = await Promise.all([
      ClientModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      ClientModel.countDocuments(filter),
    ]);

    return { clients, total };
  }

  /**
   * Búsqueda para autocomplete - busca por nombre, teléfono o email
   */
  async search(query: ClientSearchQuery): Promise<IClient[]> {
    const { q, limit = 10 } = query;

    if (!q || q.trim().length === 0) {
      // Si no hay query, retornar los últimos clientes creados
      return ClientModel.find()
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
    }

    const filter: FilterQuery<IClient> = {
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
      ],
    };

    return ClientModel.find(filter)
      .sort({ name: 1 })
      .limit(limit)
      .lean();
  }

  async findByName(name: string): Promise<IClient | null> {
    return ClientModel.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } }).lean();
  }

  async update(id: string, data: Partial<IClient>): Promise<IClient | null> {
    return ClientModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await ClientModel.findByIdAndDelete(id);
    return result !== null;
  }
}

export const clientRepository = new ClientRepository();
import { FilterQuery, QueryOptions } from 'mongoose';
import { IService, ServiceModel } from '../schemas/service.schema.js';

export interface ServiceSearchQuery {
  q?: string;
  limit?: number;
}

export class ServiceRepository {
  async create(data: Partial<IService>): Promise<IService> {
    return ServiceModel.create(data);
  }

  async findById(id: string): Promise<IService | null> {
    return ServiceModel.findById(id);
  }

  async findAll(query: {
    page: number;
    limit: number;
    available?: boolean;
    search?: string;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  }): Promise<{ services: IService[]; total: number }> {
    const { page, limit, available, search, sortBy, sortOrder } = query;
    const skip = (page - 1) * limit;

    const filter: FilterQuery<IService> = {};

    if (available !== undefined) {
      filter.available = available;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
      ];
    }

    const sort: QueryOptions['sort'] = {
      [sortBy]: sortOrder === 'asc' ? 1 : -1,
    };

    const [services, total] = await Promise.all([
      ServiceModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      ServiceModel.countDocuments(filter),
    ]);

    return { services, total };
  }

  async findAvailable(): Promise<IService[]> {
    return ServiceModel.find({ available: true }).sort({ name: 1 }).lean();
  }

  /**
   * Búsqueda para autocomplete - solo servicios disponibles
   */
  async search(query: ServiceSearchQuery): Promise<IService[]> {
    const { q, limit = 10 } = query;

    const filter: FilterQuery<IService> = { available: true };

    if (q && q.trim().length > 0) {
      filter.name = { $regex: q, $options: 'i' };
    }

    return ServiceModel.find(filter)
      .sort({ name: 1 })
      .limit(limit)
      .lean();
  }

  async update(id: string, data: Partial<IService>): Promise<IService | null> {
    return ServiceModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const result = await ServiceModel.findByIdAndDelete(id);
    return result !== null;
  }

  async toggleAvailability(id: string): Promise<IService | null> {
    const service = await ServiceModel.findById(id);
    if (!service) return null;

    service.available = !service.available;
    return service.save();
  }
}

export const serviceRepository = new ServiceRepository();
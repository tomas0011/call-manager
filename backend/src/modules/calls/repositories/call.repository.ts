import { FilterQuery, QueryOptions, Types } from 'mongoose';
import { ICall, CallModel } from '../schemas/call.schema.js';
import { CallQueryDto } from '../dtos/call.dto.js';

export class CallRepository {
  async create(data: Partial<ICall>): Promise<ICall> {
    return CallModel.create(data);
  }

  async findById(id: string): Promise<ICall | null> {
    return CallModel.findById(id)
      .populate('clientType')
      .populate('client')
      .populate('sell')
      .populate('crosssell')
      .lean();
  }

  async findAll(query: CallQueryDto): Promise<{ calls: ICall[]; total: number }> {
    const { page, limit, state, reason, clientType, client, isIn, startDate, endDate, sortBy, sortOrder } = query;
    const skip = (page - 1) * limit;

    const filter: FilterQuery<ICall> = {};

    if (state) filter.state = state;
    if (reason) filter.reason = reason;
    if (clientType) filter.clientType = new Types.ObjectId(clientType);
    if (client) filter.client = new Types.ObjectId(client);
    if (isIn !== undefined) filter.isIn = isIn;

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const sort: QueryOptions['sort'] = {
      [sortBy]: sortOrder === 'asc' ? 1 : -1,
    };

    const [calls, total] = await Promise.all([
      CallModel.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('clientType')
        .populate('client')
        .lean(),
      CallModel.countDocuments(filter),
    ]);

    return { calls, total };
  }

  async findPendingCallbacks(): Promise<ICall[]> {
    const now = new Date();
    return CallModel.find({
      state: 'callback',
      nextCallback: { $lte: now },
    })
      .populate('client')
      .populate('clientType')
      .sort({ nextCallback: 1 })
      .lean();
  }

  async update(id: string, data: Partial<ICall>): Promise<ICall | null> {
    return CallModel.findByIdAndUpdate(id, data, { new: true })
      .populate('clientType')
      .populate('client');
  }

  async delete(id: string): Promise<boolean> {
    const result = await CallModel.findByIdAndDelete(id);
    return result !== null;
  }

  async countByState(): Promise<Record<string, number>> {
    const result = await CallModel.aggregate([
      { $group: { _id: '$state', count: { $sum: 1 } } },
    ]);
    return Object.fromEntries(result.map(r => [r._id, r.count]));
  }

  async countByReason(reason: string): Promise<number> {
    return CallModel.countDocuments({ reason });
  }

  async countToday(): Promise<number> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    return CallModel.countDocuments({ createdAt: { $gte: startOfDay } });
  }
}

export const callRepository = new CallRepository();
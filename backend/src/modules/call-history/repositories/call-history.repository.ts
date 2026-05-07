import { Types } from 'mongoose';
import { ICallHistory, CallHistoryModel } from '../schemas/call-history.schema.js';

export class CallHistoryRepository {
  async create(data: Partial<ICallHistory>): Promise<ICallHistory> {
    return CallHistoryModel.create(data);
  }

  async findByCallId(callId: string): Promise<ICallHistory[]> {
    return CallHistoryModel.find({ call: new Types.ObjectId(callId) })
      .sort({ timestamp: -1 })
      .lean();
  }

  async findAll(): Promise<ICallHistory[]> {
    return CallHistoryModel.find()
      .populate('call')
      .sort({ timestamp: -1 })
      .limit(100)
      .lean();
  }
}

export const callHistoryRepository = new CallHistoryRepository();
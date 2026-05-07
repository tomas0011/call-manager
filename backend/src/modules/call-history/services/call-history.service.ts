import { ApiError } from '../../../utils/api-error.js';
import { callHistoryRepository } from '../repositories/call-history.repository.js';
import { CreateCallHistoryDto, CallHistoryResponseDto } from '../dtos/call-history.dto.js';
import { logger } from '../../../config/logger.js';
import mongoose from 'mongoose';

export class CallHistoryService {
  async create(dto: CreateCallHistoryDto): Promise<CallHistoryResponseDto> {
    const history = await callHistoryRepository.create({
      call: new mongoose.Types.ObjectId(dto.call),
      state: dto.state,
      note: dto.note,
      timestamp: new Date(),
    });

    logger.info(`Historial creado para llamada ${dto.call}: ${dto.state}`);
    return this.toResponse(history);
  }

  async findByCallId(callId: string): Promise<CallHistoryResponseDto[]> {
    const history = await callHistoryRepository.findByCallId(callId);
    return history.map(h => this.toResponse(h));
  }

  async findAll(): Promise<CallHistoryResponseDto[]> {
    const history = await callHistoryRepository.findAll();
    return history.map(h => this.toResponse(h));
  }

  private toResponse(history: { _id: { toString: () => string }; call: { _id: { toString: () => string } }; timestamp: Date; state: string; note?: string; createdAt: Date }): CallHistoryResponseDto {
    return {
      id: history._id.toString(),
      call: history.call._id.toString(),
      timestamp: history.timestamp.toISOString(),
      state: history.state,
      note: history.note || null,
      createdAt: history.createdAt.toISOString(),
    };
  }
}

export const callHistoryService = new CallHistoryService();
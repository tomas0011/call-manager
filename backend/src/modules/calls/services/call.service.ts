import { ApiError } from '../../../utils/api-error.js';
import { callRepository } from '../repositories/call.repository.js';
import { CreateCallDto, UpdateCallDto, UpdateCallStateDto, CallQueryDto, CallResponseDto } from '../dtos/call.dto.js';
import { ICall } from '../schemas/call.schema.js';
import { logger } from '../../../config/logger.js';
import mongoose from 'mongoose';
import { callHistoryService } from '../../call-history/services/call-history.service.js';

export class CallService {
  async create(dto: CreateCallDto): Promise<CallResponseDto> {
    const call = await callRepository.create({
      note: dto.note,
      isIn: dto.isIn,
      callType: dto.callType,
      subtype: dto.subtype,
      reason: dto.reason,
      ...(dto.clientType && { clientType: new mongoose.Types.ObjectId(dto.clientType) }),
      ...(dto.client && { client: new mongoose.Types.ObjectId(dto.client) }),
      state: 'pending',
      ...(dto.sell && { sell: new mongoose.Types.ObjectId(dto.sell) }),
      ...(dto.crosssell && { crosssell: new mongoose.Types.ObjectId(dto.crosssell) }),
      ...(dto.nextCallback && { nextCallback: new Date(dto.nextCallback) }),
    });

    const populated = await callRepository.findById(call._id.toString());
    if (!populated) throw ApiError.internal('Error al crear llamada');

    await callHistoryService.create({
      call: call._id.toString(),
      state: 'pending',
      note: 'Llamada creada',
    });

    logger.info(`Llamada creada: ${call._id}`);
    return this.toResponse(populated);
  }

  async findById(id: string): Promise<CallResponseDto> {
    const call = await callRepository.findById(id);
    if (!call) throw ApiError.notFound('Llamada');
    return this.toResponse(call);
  }

  async findAll(query: CallQueryDto) {
    const { calls, total } = await callRepository.findAll(query);
    const totalPages = Math.ceil(total / query.limit);

    return {
      calls: calls.map(c => this.toResponse(c)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
      },
    };
  }

  async findPendingCallbacks(): Promise<CallResponseDto[]> {
    const calls = await callRepository.findPendingCallbacks();
    return calls.map(c => this.toResponse(c));
  }

  async update(id: string, dto: UpdateCallDto): Promise<CallResponseDto> {
    const updateData: {
      note?: string;
      isIn?: boolean;
      clientType?: mongoose.Types.ObjectId;
      client?: mongoose.Types.ObjectId;
      reason?: string;
      sell?: mongoose.Types.ObjectId;
      crosssell?: mongoose.Types.ObjectId;
      nextCallback?: Date;
    } = {};

    if (dto.note !== undefined) updateData.note = dto.note;
    if (dto.isIn !== undefined) updateData.isIn = dto.isIn;
    if (dto.clientType !== undefined) {
      updateData.clientType = dto.clientType ? new mongoose.Types.ObjectId(dto.clientType) : undefined;
    }
    if (dto.client !== undefined) {
      updateData.client = dto.client ? new mongoose.Types.ObjectId(dto.client) : undefined;
    }
    if (dto.reason) updateData.reason = dto.reason;
    if (dto.sell !== undefined) updateData.sell = dto.sell ? new mongoose.Types.ObjectId(dto.sell) : undefined;
    if (dto.crosssell !== undefined) updateData.crosssell = dto.crosssell ? new mongoose.Types.ObjectId(dto.crosssell) : undefined;
    if (dto.nextCallback !== undefined) updateData.nextCallback = dto.nextCallback ? new Date(dto.nextCallback) : undefined;

    const call = await callRepository.update(id, updateData);
    if (!call) throw ApiError.notFound('Llamada');

    logger.info(`Llamada actualizada: ${id}`);
    return this.toResponse(call);
  }

  async updateState(id: string, dto: UpdateCallStateDto): Promise<CallResponseDto> {
    const call = await callRepository.findById(id);
    if (!call) throw ApiError.notFound('Llamada');

    const previousState = call.state;
    const newState = dto.state;

    const updated = await callRepository.update(id, { state: newState });
    if (!updated) throw ApiError.internal('Error al actualizar estado');

    await callHistoryService.create({
      call: id,
      state: newState,
      note: dto.note || `Cambio de estado: ${previousState} → ${newState}`,
    });

    logger.info(`Llamada ${id} cambió de estado: ${previousState} → ${newState}`);
    return this.toResponse(updated);
  }

  async delete(id: string): Promise<void> {
    const deleted = await callRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Llamada');
    logger.info(`Llamada eliminada: ${id}`);
  }

  async getDashboardMetrics() {
    const [counts, pendingCallbacks, todayCalls, sellCount, nosellCount] = await Promise.all([
      callRepository.countByState(),
      callRepository.findPendingCallbacks(),
      callRepository.countToday(),
      callRepository.countByReason('sell'),
      callRepository.countByReason('nosell'),
    ]);

    return {
      total: Object.values(counts).reduce((a, b) => a + b, 0),
      pending: (counts.pending || 0) + (counts['in-progress'] || 0),
      completed: counts.completed || 0,
      callback: counts.callback || 0,
      pendingCallbacks: pendingCallbacks.length,
      todayCalls,
      sells: sellCount,
      nosells: nosellCount,
    };
  }

  private toResponse(call: { _id: { toString: () => string }; note: string; isIn: boolean; subtype: string; callType: string; clientType?: { _id: { toString: () => string } }; client?: { _id: { toString: () => string } }; state: string; reason: string; sell?: { _id: { toString: () => string } }; crosssell?: { _id: { toString: () => string } }; nextCallback?: Date; createdAt: Date; updatedAt: Date }): CallResponseDto {
    return {
      id: call._id.toString(),
      note: call.note,
      isIn: call.isIn,
      callType: call.callType,
      subtype: call.subtype,
      clientType: call.clientType?._id.toString() || null,
      client: call.client?._id.toString() || null,
      state: call.state,
      reason: call.reason,
      sell: call.sell?._id.toString() || null,
      crosssell: call.crosssell?._id.toString() || null,
      nextCallback: call.nextCallback?.toISOString() || null,
      createdAt: call.createdAt.toISOString(),
      updatedAt: call.updatedAt.toISOString(),
    };
  }
}

export const callService = new CallService();
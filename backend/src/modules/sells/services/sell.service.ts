import mongoose from 'mongoose';
import { ApiError } from '../../../utils/api-error.js';
import { sellRepository } from '../repositories/sell.repository.js';
import { CreateSellDto, UpdateSellDto, SellResponseDto } from '../dtos/sell.dto.js';
import { logger } from '../../../config/logger.js';

export class SellService {
  async create(dto: CreateSellDto): Promise<SellResponseDto> {
    const serviceIds = dto.services.map(s => {
      if (!s.match(/^[0-9a-fA-F]{24}$/)) {
        throw ApiError.badRequest('ID de servicio inválido');
      }
      return new mongoose.Types.ObjectId(s);
    });

    const sell = await sellRepository.create({
      services: serviceIds,
      notes: dto.notes,
    });

    const populatedSell = await sellRepository.findById(sell._id.toString());
    if (!populatedSell) throw ApiError.internal('Error al crear venta');

    logger.info(`Venta creada: ${populatedSell._id}`);
    return this.toResponse(populatedSell);
  }

  async findById(id: string): Promise<SellResponseDto> {
    const sell = await sellRepository.findById(id);
    if (!sell) throw ApiError.notFound('Venta');
    return this.toResponse(sell);
  }

  async findAll(): Promise<SellResponseDto[]> {
    const sells = await sellRepository.findAll();
    return sells.map(s => this.toResponse(s));
  }

  async update(id: string, dto: UpdateSellDto): Promise<SellResponseDto> {
    const updateData: Partial<{ services: mongoose.Types.ObjectId[]; notes: string }> = {};

    if (dto.services) {
      updateData.services = dto.services.map(s => new mongoose.Types.ObjectId(s));
    }
    if (dto.notes !== undefined) {
      updateData.notes = dto.notes;
    }

    const sell = await sellRepository.update(id, updateData);
    if (!sell) throw ApiError.notFound('Venta');
    logger.info(`Venta actualizada: ${id}`);
    return this.toResponse(sell);
  }

  async delete(id: string): Promise<void> {
    const deleted = await sellRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Venta');
    logger.info(`Venta eliminada: ${id}`);
  }

  private toResponse(sell: { _id: { toString: () => string }; services: { _id: { toString: () => string } }[]; notes?: string; createdAt: Date; updatedAt: Date }): SellResponseDto {
    return {
      id: sell._id.toString(),
      services: sell.services.map(s => s._id.toString()),
      notes: sell.notes || null,
      createdAt: sell.createdAt.toISOString(),
      updatedAt: sell.updatedAt.toISOString(),
    };
  }
}

export const sellService = new SellService();
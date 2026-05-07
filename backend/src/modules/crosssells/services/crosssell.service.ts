import { ApiError } from '../../../utils/api-error.js';
import { crosssellRepository } from '../repositories/crosssell.repository.js';
import { CreateCrosssellDto, UpdateCrosssellDto, CrosssellResponseDto } from '../dtos/crosssell.dto.js';
import { logger } from '../../../config/logger.js';
import mongoose from 'mongoose';

export class CrosssellService {
  async create(dto: CreateCrosssellDto): Promise<CrosssellResponseDto> {
    const serviceIds = dto.services.map(s => {
      if (!s.match(/^[0-9a-fA-F]{24}$/)) {
        throw ApiError.badRequest('ID de servicio inválido');
      }
      return new mongoose.Types.ObjectId(s);
    });

    const crosssell = await crosssellRepository.create({
      services: serviceIds,
      notes: dto.notes,
    });

    const populated = await crosssellRepository.findById(crosssell._id.toString());
    if (!populated) throw ApiError.internal('Error al crear cross-sell');

    logger.info(`Cross-sell creado: ${populated._id}`);
    return this.toResponse(populated);
  }

  async findById(id: string): Promise<CrosssellResponseDto> {
    const crosssell = await crosssellRepository.findById(id);
    if (!crosssell) throw ApiError.notFound('Cross-sell');
    return this.toResponse(crosssell);
  }

  async findAll(): Promise<CrosssellResponseDto[]> {
    const crosssells = await crosssellRepository.findAll();
    return crosssells.map(c => this.toResponse(c));
  }

  async update(id: string, dto: UpdateCrosssellDto): Promise<CrosssellResponseDto> {
    const updateData: Partial<{ services: mongoose.Types.ObjectId[]; notes: string }> = {};

    if (dto.services) {
      updateData.services = dto.services.map(s => new mongoose.Types.ObjectId(s));
    }
    if (dto.notes !== undefined) {
      updateData.notes = dto.notes;
    }

    const crosssell = await crosssellRepository.update(id, updateData);
    if (!crosssell) throw ApiError.notFound('Cross-sell');
    logger.info(`Cross-sell actualizado: ${id}`);
    return this.toResponse(crosssell);
  }

  async delete(id: string): Promise<void> {
    const deleted = await crosssellRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Cross-sell');
    logger.info(`Cross-sell eliminado: ${id}`);
  }

  private toResponse(crosssell: { _id: { toString: () => string }; services: { _id: { toString: () => string } }[]; notes?: string; createdAt: Date; updatedAt: Date }): CrosssellResponseDto {
    return {
      id: crosssell._id.toString(),
      services: crosssell.services.map(s => s._id.toString()),
      notes: crosssell.notes || null,
      createdAt: crosssell.createdAt.toISOString(),
      updatedAt: crosssell.updatedAt.toISOString(),
    };
  }
}

export const crosssellService = new CrosssellService();
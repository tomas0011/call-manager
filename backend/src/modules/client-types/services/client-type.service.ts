import { ApiError } from '../../../utils/api-error.js';
import { clientTypeRepository } from '../repositories/client-type.repository.js';
import { CreateClientTypeDto, UpdateClientTypeDto, ClientTypeResponseDto } from '../dtos/client-type.dto.js';
import { logger } from '../../../config/logger.js';

export class ClientTypeService {
  async create(dto: CreateClientTypeDto): Promise<ClientTypeResponseDto> {
    const existing = await clientTypeRepository.findByName(dto.name);
    if (existing) {
      throw ApiError.conflict('Ya existe un tipo de cliente con ese nombre');
    }

    const clientType = await clientTypeRepository.create(dto);
    logger.info(`Tipo de cliente creado: ${clientType.name} (${clientType._id})`);
    return this.toResponse(clientType);
  }

  async findById(id: string): Promise<ClientTypeResponseDto> {
    const clientType = await clientTypeRepository.findById(id);
    if (!clientType) throw ApiError.notFound('Tipo de cliente');
    return this.toResponse(clientType);
  }

  async findAll(): Promise<ClientTypeResponseDto[]> {
    const clientTypes = await clientTypeRepository.findAll();
    return clientTypes.map(c => this.toResponse(c));
  }

  async update(id: string, dto: UpdateClientTypeDto): Promise<ClientTypeResponseDto> {
    const clientType = await clientTypeRepository.update(id, dto);
    if (!clientType) throw ApiError.notFound('Tipo de cliente');
    logger.info(`Tipo de cliente actualizado: ${id}`);
    return this.toResponse(clientType);
  }

  async delete(id: string): Promise<void> {
    const deleted = await clientTypeRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Tipo de cliente');
    logger.info(`Tipo de cliente eliminado: ${id}`);
  }

  private toResponse(clientType: { _id: { toString: () => string }; name: string; createdAt: Date; updatedAt: Date }): ClientTypeResponseDto {
    return {
      id: clientType._id.toString(),
      name: clientType.name,
      createdAt: clientType.createdAt.toISOString(),
      updatedAt: clientType.updatedAt.toISOString(),
    };
  }
}

export const clientTypeService = new ClientTypeService();
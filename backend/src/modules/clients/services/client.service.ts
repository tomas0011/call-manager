import { ApiError } from '../../../utils/api-error.js';
import { clientRepository, type ClientSearchQuery } from '../repositories/client.repository.js';
import { CreateClientDto, UpdateClientDto, ClientQueryDto, ClientResponseDto } from '../dtos/client.dto.js';
import { logger } from '../../../config/logger.js';

export class ClientService {
  async create(dto: CreateClientDto): Promise<ClientResponseDto> {
    const existing = await clientRepository.findByName(dto.name);
    if (existing) {
      throw ApiError.conflict('Ya existe un cliente con ese nombre');
    }

    const client = await clientRepository.create(dto);
    logger.info(`Cliente creado: ${client.name} (${client._id})`);
    return this.toResponse(client);
  }

  async search(query: ClientSearchQuery): Promise<ClientResponseDto[]> {
    const clients = await clientRepository.search(query);
    return clients.map(c => this.toResponse(c));
  }

  async findById(id: string): Promise<ClientResponseDto> {
    const client = await clientRepository.findById(id);
    if (!client) throw ApiError.notFound('Cliente');
    return this.toResponse(client);
  }

  async findAll(query: ClientQueryDto) {
    const { clients, total } = await clientRepository.findAll(query);
    const totalPages = Math.ceil(total / query.limit);

    return {
      clients: clients.map(c => this.toResponse(c)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
      },
    };
  }

  async update(id: string, dto: UpdateClientDto): Promise<ClientResponseDto> {
    const client = await clientRepository.update(id, dto);
    if (!client) throw ApiError.notFound('Cliente');
    logger.info(`Cliente actualizado: ${id}`);
    return this.toResponse(client);
  }

  async delete(id: string): Promise<void> {
    const deleted = await clientRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Cliente');
    logger.info(`Cliente eliminado: ${id}`);
  }

  private toResponse(client: { _id: { toString: () => string }; name: string; phone?: string; email?: string; notes?: string; createdAt: Date; updatedAt: Date }): ClientResponseDto {
    return {
      id: client._id.toString(),
      name: client.name,
      phone: client.phone || null,
      email: client.email || null,
      notes: client.notes || null,
      createdAt: client.createdAt.toISOString(),
      updatedAt: client.updatedAt.toISOString(),
    };
  }
}

export const clientService = new ClientService();
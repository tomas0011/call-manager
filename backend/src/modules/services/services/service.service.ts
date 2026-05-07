import { ApiError } from '../../../utils/api-error.js';
import { serviceRepository, type ServiceSearchQuery } from '../repositories/service.repository.js';
import { CreateServiceDto, UpdateServiceDto, ServiceQueryDto, ServiceResponseDto } from '../dtos/service.dto.js';
import { logger } from '../../../config/logger.js';

export class ServiceService {
  async create(dto: CreateServiceDto): Promise<ServiceResponseDto> {
    const existing = await serviceRepository.findAll({ page: 1, limit: 1, search: dto.name });
    if (existing.services.some(s => s.name.toLowerCase() === dto.name.toLowerCase())) {
      throw ApiError.conflict('Ya existe un servicio con ese nombre');
    }

    const service = await serviceRepository.create(dto);
    logger.info(`Servicio creado: ${service.name} (${service._id})`);
    return this.toResponse(service);
  }

  async search(query: ServiceSearchQuery): Promise<ServiceResponseDto[]> {
    const services = await serviceRepository.search(query);
    return services.map(s => this.toResponse(s));
  }

  async findById(id: string): Promise<ServiceResponseDto> {
    const service = await serviceRepository.findById(id);
    if (!service) throw ApiError.notFound('Servicio');
    return this.toResponse(service);
  }

  async findAll(query: ServiceQueryDto) {
    const { services, total } = await serviceRepository.findAll(query);
    const totalPages = Math.ceil(total / query.limit);

    return {
      services: services.map(s => this.toResponse(s)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
      },
    };
  }

  async findAvailable(): Promise<ServiceResponseDto[]> {
    const services = await serviceRepository.findAvailable();
    return services.map(s => this.toResponse(s));
  }

  async update(id: string, dto: UpdateServiceDto): Promise<ServiceResponseDto> {
    const service = await serviceRepository.update(id, dto);
    if (!service) throw ApiError.notFound('Servicio');
    logger.info(`Servicio actualizado: ${service.name} (${id})`);
    return this.toResponse(service);
  }

  async delete(id: string): Promise<void> {
    const deleted = await serviceRepository.delete(id);
    if (!deleted) throw ApiError.notFound('Servicio');
    logger.info(`Servicio eliminado: ${id}`);
  }

  async toggleAvailability(id: string): Promise<ServiceResponseDto> {
    const service = await serviceRepository.toggleAvailability(id);
    if (!service) throw ApiError.notFound('Servicio');
    logger.info(`Servicio toggled: ${service.name} - available: ${service.available}`);
    return this.toResponse(service);
  }

  private toResponse(service: { _id: { toString: () => string }; name: string; available: boolean; createdAt: Date; updatedAt: Date }): ServiceResponseDto {
    return {
      id: service._id.toString(),
      name: service.name,
      available: service.available,
      createdAt: service.createdAt.toISOString(),
      updatedAt: service.updatedAt.toISOString(),
    };
  }
}

export const serviceService = new ServiceService();
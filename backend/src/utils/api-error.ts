export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    message: string,
    code?: string,
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code || `ERR_${statusCode}`;
    this.isOperational = isOperational;

    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message: string, code = 'BAD_REQUEST'): ApiError {
    return new ApiError(400, message, code);
  }

  static unauthorized(message = 'No autorizado'): ApiError {
    return new ApiError(401, message, 'UNAUTHORIZED');
  }

  static forbidden(message = 'Acceso prohibido'): ApiError {
    return new ApiError(403, message, 'FORBIDDEN');
  }

  static notFound(resource: string): ApiError {
    return new ApiError(404, `${resource} no encontrado`, 'NOT_FOUND');
  }

  static conflict(message: string): ApiError {
    return new ApiError(409, message, 'CONFLICT');
  }

  static unprocessable(message: string): ApiError {
    return new ApiError(422, message, 'UNPROCESSABLE');
  }

  static internal(message = 'Error interno del servidor'): ApiError {
    return new ApiError(500, message, 'INTERNAL_ERROR', false);
  }

  static serviceUnavailable(message = 'Servicio no disponible'): ApiError {
    return new ApiError(503, message, 'SERVICE_UNAVAILABLE');
  }
}
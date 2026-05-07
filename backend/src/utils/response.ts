import { Response } from 'express';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  meta: PaginationMeta;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  statusCode = 200,
  message?: string
): Response<ApiResponse<T>> => {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
  });
};

export const sendCreated = <T>(
  res: Response,
  data: T,
  message = 'Recurso creado exitosamente'
): Response<ApiResponse<T>> => {
  return res.status(201).json({
    success: true,
    data,
    message,
  });
};

export const sendPaginated = <T>(
  res: Response,
  data: T[],
  meta: PaginationMeta
): Response<PaginatedResponse<T>> => {
  return res.status(200).json({
    success: true,
    data,
    meta,
  });
};

export const sendMessage = (
  res: Response,
  message: string,
  statusCode = 200
): Response<ApiResponse<null>> => {
  return res.status(statusCode).json({
    success: true,
    message,
  });
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  code?: string
): Response<ApiResponse<null>> => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(code && { code }),
  });
};
import { Request, Response, NextFunction } from 'express';
import { callHistoryService } from '../services/call-history.service.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { sendSuccess } from '../../../utils/response.js';

export const getCallHistory = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const history = await callHistoryService.findByCallId(req.params.callId);
  return sendSuccess(res, history);
});

export const getAllHistory = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const history = await callHistoryService.findAll();
  return sendSuccess(res, history);
});
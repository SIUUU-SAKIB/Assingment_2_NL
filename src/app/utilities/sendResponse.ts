
import { Response } from "express";

interface IMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

interface IApiResponse {
  statusCode: number;
  success: boolean;
  message?: string;
  data?: any;
  meta?: IMeta;
}

export const sendResponse = (res: Response, payload: IApiResponse) => {
  const { statusCode, success, message, data, meta } = payload;

  return res.status(statusCode).json({
    success,
    message: message ?? null,
    ...(meta && { meta }),
    data: data ?? null,
  });
};
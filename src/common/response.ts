import { HttpStatus } from '@nestjs/common';

export function successResponse(message: string, payload: any = null) {
  return {
    statusCode: HttpStatus.OK,
    message,
    error: null,
    payload,
  };
}

export function errorResponse(
  message: string,
  error: string,
  statusCode: number = HttpStatus.BAD_REQUEST,
) {
  return {
    statusCode,
    message,
    error,
    payload: null,
  };
}

import { HttpStatus } from '@nestjs/common';
import { GlobalApiResponse } from '../filters/all-exceptions/interfaces/global-api-response.interface';

export const buildResponse = <T>(data: T, path: string, statusMessage = 'Success', statusCode = HttpStatus.OK): GlobalApiResponse<T> => {
  return {
    statusCode,
    path,
    statusMessage,
    data,
  };
};

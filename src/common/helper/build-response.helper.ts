import { HttpStatus } from '@nestjs/common';
import { GlobalApiResponse } from '../filters/all-exceptions/interfaces/global-api-response.interface';

export const buildResponse = <T>(data: T, path: string, message = 'Success', statusCode: HttpStatus = HttpStatus.OK): GlobalApiResponse<T> => {
  return {
    statusCode,
    path,
    message,
    data,
  };
};

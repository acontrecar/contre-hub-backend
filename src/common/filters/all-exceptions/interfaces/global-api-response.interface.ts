export interface GlobalApiResponse<T = unknown> {
  path: string;
  statusCode: number;
  message: string;
  data: T;
}

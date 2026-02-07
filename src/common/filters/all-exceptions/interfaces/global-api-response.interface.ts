export interface GlobalApiResponse<T = any> {
  path: string;
  statusCode: number;
  statusMessage: string;
  data: T;
}

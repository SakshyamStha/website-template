export interface ApiListResponse<T> {
  success: boolean;
  statusCode: number;
  statusMessage: string;
  message: string;
  count: number;
  data: T[];
}

export interface ApiItemResponse<T> {
  success: boolean;
  statusCode: number;
  statusMessage: string;
  message: string;
  data: T;
}

export interface ListRequest {
  page: number;
  limit: number;
  sort: 'ASC' | 'DESC';
  sort_field: string;
}

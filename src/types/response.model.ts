export interface ResModel {
  responseTime: number;
  success: boolean;
  statusCode: number;
  data: any;
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

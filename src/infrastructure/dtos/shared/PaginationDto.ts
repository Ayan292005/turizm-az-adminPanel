export type PaginationDto<T> = {
  totalItems: number;
  currentPage: number;
  totalPages: number;
  currentLimit: number;
  data: T[];
};

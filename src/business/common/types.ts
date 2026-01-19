import { HttpError } from '@infrastructure/api/HttpError.ts';
import { QueryObserverResult, RefetchOptions } from '@tanstack/react-query';

// export type Refetch<T> = (
//   options?: RefetchOptions | undefined,
// ) => Promise<QueryObserverResult<T, HttpError>>;

export interface HotelQueryParams {
  page: number;
  limit: number;
}

export type Refetch<T> = {
  (options?: RefetchOptions & { queryParams?: HotelQueryParams }): Promise<
    QueryObserverResult<T, HttpError>
  >;
};


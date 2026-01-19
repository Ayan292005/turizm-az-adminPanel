import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetDirectionDto } from '@infrastructure/dtos/directions/GetDirectionsDto';
import { getDirections } from '@infrastructure/repositories/directions';
import { useQuery } from '@tanstack/react-query';

type UseGetDirectionsReturn = {
  loading: boolean;
  directions: GetDirectionDto[] | undefined;
  error: HttpError | null;
  refetch: Refetch<GetDirectionDto[]>;
};

const useGetDirections = (): UseGetDirectionsReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    GetDirectionDto[],
    HttpError,
    GetDirectionDto[]
  >({
    queryFn: getDirections,
    queryKey: ['directions'],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    directions: data,
  };
};

export default useGetDirections;

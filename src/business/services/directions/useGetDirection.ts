import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetDirectionDto } from '@infrastructure/dtos/directions/GetDirectionsDto';
import { getDirectionById } from '@infrastructure/repositories/directions';
import { useQuery } from '@tanstack/react-query';

type UseGetDirectionReturn = {
  loading: boolean;
  direction: GetDirectionDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetDirectionDto>;
};

const useGetDirection = (id: string): UseGetDirectionReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    GetDirectionDto,
    HttpError,
    GetDirectionDto
  >({
    queryFn: () => getDirectionById(id),
    queryKey: ['directions', `${id}`],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    direction: data,
  };
};

export default useGetDirection;

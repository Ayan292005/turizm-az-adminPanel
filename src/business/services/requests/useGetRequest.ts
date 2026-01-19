import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetTourDto } from '@infrastructure/dtos/tours/GetTourDto';
import { getTourById } from '@infrastructure/repositories/tours';
import { useQuery } from '@tanstack/react-query';

type UseGetTourReturn = {
  loading: boolean;
  tour: GetTourDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetTourDto>;
};

const useGetTour = (slug: string): UseGetTourReturn => {
  const { isFetching, refetch, error, data } = useQuery<GetTourDto, HttpError, GetTourDto>({
    queryFn: () => getTourById(slug),
    queryKey: ['tours', `${slug}`],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    tour: data,
  };
};

export default useGetTour;

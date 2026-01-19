import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetTourDto } from '@infrastructure/dtos/tours/GetTourDto';
import { GetTourParamsDto } from '@infrastructure/dtos/tours/GetTourParamsDto';
import { getTours } from '@infrastructure/repositories/tours';
import { useQuery } from '@tanstack/react-query';

type UseGetToursReturn = {
  loading: boolean;
  tours: PaginationDto<GetTourDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetTourDto>>;
};

const useGetTours = ({
  page = 1,
  limit = 15,
  search = '',
}: GetTourParamsDto): UseGetToursReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    PaginationDto<GetTourDto>,
    HttpError,
    PaginationDto<GetTourDto>
  >({
    queryFn: () => getTours({ page, limit, search }),
    queryKey: ['tours', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    tours: data,
  };
};

export default useGetTours;

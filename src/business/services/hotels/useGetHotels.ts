import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetHotelDto } from '@infrastructure/dtos/hotels/GetHotelDto';
import { GetHotelParamsDto } from '@infrastructure/dtos/hotels/GetHotelParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { getHotels } from '@infrastructure/repositories/hotels';
import { useQuery } from '@tanstack/react-query';

type UseGetHotelsReturn = {
  loading: boolean;
  hotels: PaginationDto<GetHotelDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetHotelDto>>;
};

const useGetHotels = ({
  page = 1,
  limit = 15,
  search = '',
}: GetHotelParamsDto): UseGetHotelsReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    PaginationDto<GetHotelDto>,
    HttpError,
    PaginationDto<GetHotelDto>
  >({
    queryFn: () => getHotels({ page, limit, search }),
    queryKey: ['hotels', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    hotels: data,
  };
};

export default useGetHotels;

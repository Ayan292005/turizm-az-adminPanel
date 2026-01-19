import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetHotelDto } from '@infrastructure/dtos/hotels/GetHotelDto';
import { getHotelById } from '@infrastructure/repositories/hotels';
import { useQuery } from '@tanstack/react-query';

type UseGetHotelReturn = {
  loading: boolean;
  hotel: GetHotelDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetHotelDto>;
};

const useGetHotel = (id: string): UseGetHotelReturn => {
  const { isFetching, refetch, error, data } = useQuery<GetHotelDto, HttpError, GetHotelDto>({
    queryFn: () => getHotelById(id),
    queryKey: ['hotels', `${id}`],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    hotel: data,
  };
};

export default useGetHotel;

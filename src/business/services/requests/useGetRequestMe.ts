import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetRequestMeResponseDto } from '@infrastructure/dtos/requests/GetRequestMeResponseDto';
import { GetRequestsParamsDto } from '@infrastructure/dtos/requests/GetRequestsParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { getRequestMe } from '@infrastructure/repositories/requests';
import { useQuery } from '@tanstack/react-query';

type UseGetRequestMeReturn = {
  loading: boolean;
  me: PaginationDto<GetRequestMeResponseDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetRequestMeResponseDto>>;
};

const useGetRequestMe = ({
  page = 1,
  limit = 15,
  search = '',
}: GetRequestsParamsDto): UseGetRequestMeReturn => {

  const { isFetching, refetch, error, data } = useQuery<
  PaginationDto<GetRequestMeResponseDto>,
    HttpError,
    PaginationDto<GetRequestMeResponseDto>
  >({
    queryFn: () => getRequestMe({ page, limit, search }),
    queryKey: ['requests', 'me', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    me: data,
  };
};

export default useGetRequestMe;

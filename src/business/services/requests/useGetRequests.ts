import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetRequestDto } from '@infrastructure/dtos/requests/GetRequestDto';
import { GetRequestsParamsDto } from '@infrastructure/dtos/requests/GetRequestsParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { getRequests } from '@infrastructure/repositories/requests';
import { useQuery } from '@tanstack/react-query';

type UseGetRequestsReturn = {
  loading: boolean;
  requests: PaginationDto<GetRequestDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetRequestDto>>;
};

const useGetRequests = ({
  page = 1,
  limit = 15,
  search = '',
}: GetRequestsParamsDto): UseGetRequestsReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    PaginationDto<GetRequestDto>,
    HttpError,
    PaginationDto<GetRequestDto>
  >({
    queryFn: () => getRequests({ page, limit, search }),
    queryKey: ['requests', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    requests: data,
  };
};

export default useGetRequests;

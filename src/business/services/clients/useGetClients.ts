import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetClientDto } from '@infrastructure/dtos/clients/GetClientDto';
import { GetClientsParamsDto } from '@infrastructure/dtos/clients/GetClientsParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetClients } from '@infrastructure/repositories/clients';
import { useQuery } from '@tanstack/react-query';

type UseGetClientsReturn = {
  loading: boolean;
  clients: PaginationDto<GetClientDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetClientDto>>;
};

const useGetClients = ({
  page = 1,
  limit = 15,
  search = '',
}: GetClientsParamsDto): UseGetClientsReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    PaginationDto<GetClientDto>,
    HttpError,
    PaginationDto<GetClientDto>
  >({
    queryFn: () => GetClients({ page, limit, search }),
    queryKey: ['clients', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    clients: data,
  };
};

export default useGetClients;

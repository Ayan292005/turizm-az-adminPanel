import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetClientDto } from '@infrastructure/dtos/clients/GetClientDto';
import { getClientById } from '@infrastructure/repositories/clients';
import { useQuery } from '@tanstack/react-query';

type UseGetClientReturn = {
  loading: boolean;
  client: GetClientDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetClientDto>;
};

const useGetClient = (id: string): UseGetClientReturn => {
  const { isFetching, refetch, error, data } = useQuery<GetClientDto, HttpError, GetClientDto>({
    queryFn: () => getClientById(id),
    queryKey: ['clients', `${id}`],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    client: data,
  };
};

export default useGetClient;

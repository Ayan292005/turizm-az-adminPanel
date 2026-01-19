import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetUserDto } from '@infrastructure/dtos/user/GetUserDto';
import { getUserById } from '@infrastructure/repositories/user';
import { useQuery } from '@tanstack/react-query';

type UseGetUserReturn = {
  loading: boolean;
  user: GetUserDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetUserDto>;
};

const useGetUser = (id: string): UseGetUserReturn => {
  const { isFetching, refetch, error, data } = useQuery<GetUserDto, HttpError, GetUserDto>({
    queryFn: () => getUserById(id),
    queryKey: ['users', `${id}`],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    user: data,
  };
};

export default useGetUser;

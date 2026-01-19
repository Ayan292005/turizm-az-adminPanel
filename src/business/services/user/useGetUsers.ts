import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetUserDto } from '@infrastructure/dtos/user/GetUserDto';
import { GetUsersParamsDto } from '@infrastructure/dtos/user/GetUsersParamsDto';
import { getUsers } from '@infrastructure/repositories/user';
import { useQuery } from '@tanstack/react-query';

type UseGetUsersReturn = {
  loading: boolean;
  users: PaginationDto<GetUserDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetUserDto>>;
};

const useGetUsers = ({
  page = 1,
  limit = 15,
  search = '',
}: GetUsersParamsDto): UseGetUsersReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    PaginationDto<GetUserDto>,
    HttpError,
    PaginationDto<GetUserDto>
  >({
    queryFn: () => getUsers({ page, limit, search }),
    queryKey: ['users', page, limit, search],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    users: data,
  };
};

export default useGetUsers;

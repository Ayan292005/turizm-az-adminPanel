import { Refetch } from '@business/common/types.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { GetMeResponseDto } from '@infrastructure/dtos/user/GetMeResponseDto';
import { getMe } from '@infrastructure/repositories/user';
import { useQuery } from '@tanstack/react-query';

type UseGetMeReturn = {
  loading: boolean;
  me: GetMeResponseDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetMeResponseDto>;
};

const useGetMe = (): UseGetMeReturn => {
  const { isFetching, refetch, error, data } = useQuery<
    GetMeResponseDto,
    HttpError,
    GetMeResponseDto
  >({
    queryFn: getMe,
    queryKey: ['users', 'me'],
    retry: 0,
  });

  return {
    error,
    refetch,
    loading: isFetching,
    me: data,
  };
};

export default useGetMe;

import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { deleteUsers } from '@infrastructure/repositories/user';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UseDeleteUserReturn = {
  loading: boolean;
  error: string;
  deleteUser: (id: string) => Promise<void>;
};

const useDeleteUser = (): UseDeleteUserReturn => {
  const queryClient = useQueryClient();

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, string>({
    mutationFn: deleteUsers,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['users'],
        exact: false,
      });

      showToasts('User deleted successfully', 'success');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  return {
    loading: isPending,
    deleteUser: mutateAsync,
    error: isError ? error?.message : '',
  };
};

export default useDeleteUser;

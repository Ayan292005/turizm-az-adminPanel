import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { deleteDirections } from '@infrastructure/repositories/directions';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UseDeleteDirectionReturn = {
  loading: boolean;
  error: string;
  deleteDirection: (id: string) => Promise<void>;
};

const useDeleteDirection = (): UseDeleteDirectionReturn => {
  const queryClient = useQueryClient();

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, string>({
    mutationFn: deleteDirections,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['directions'],
        exact: false,
      });

      showToasts('Direction deleted successfully', 'success');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  return {
    loading: isPending,
    deleteDirection: mutateAsync,
    error: isError ? error?.message : '',
  };
};

export default useDeleteDirection;

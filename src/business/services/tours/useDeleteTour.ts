import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { deleteTour } from '@infrastructure/repositories/tours';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UseDeleteTourReturn = {
  loading: boolean;
  error: string;
  deleteTour: (id: string) => Promise<void>;
};

const useDeleteTour = (): UseDeleteTourReturn => {
  const queryClient = useQueryClient();

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, string>({
    mutationFn: deleteTour,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['tours'],
        exact: false,
      });

      showToasts('Tour deleted successfully', 'success');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  return {
    loading: isPending,
    deleteTour: mutateAsync,
    error: isError ? error?.message : '',
  };
};

export default useDeleteTour;

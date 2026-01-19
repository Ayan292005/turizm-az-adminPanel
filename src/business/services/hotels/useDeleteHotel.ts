import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { deleteHotel } from '@infrastructure/repositories/hotels';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type UseDeleteHotelReturn = {
  loading: boolean;
  error: string;
  deleteHotel: (id: string) => Promise<void>;
};

const useDeleteHotel = (): UseDeleteHotelReturn => {
  const queryClient = useQueryClient();

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, string>({
    mutationFn: deleteHotel,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['hotels'],
        exact: false,
      });

      showToasts('Hotel deleted successfully', 'success');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  return {
    loading: isPending,
    deleteHotel: mutateAsync,
    error: isError ? error?.message : '',
  };
};

export default useDeleteHotel;

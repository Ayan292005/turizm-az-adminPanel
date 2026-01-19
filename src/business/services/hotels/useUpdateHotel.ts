import { showToasts } from '@business/utils/showToasts.ts';
import { MutateHotelSchemaValid } from '@business/validations/MutateHotelShemaValid';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { MutateHotelDto } from '@infrastructure/dtos/hotels/MutateHotelDto';
import { updateHotel } from '@infrastructure/repositories/hotels';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseUpdateHotelReturn = {
  loading: boolean;
  error: string;
  updateHotel: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateHotelDto>;
};

const useUpdateHotel = (id: string): UseUpdateHotelReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<MutateHotelDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(MutateHotelSchemaValid),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, MutateHotelDto>({
    mutationFn: dto => updateHotel(id, dto),
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['hotels'],
        exact: false,
      });

      showToasts('Hotel updated successfully', 'success');
      navigate('/hotels');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  const handleSubmit = form.handleSubmit(async data => {
    console.log('hello');

    await mutateAsync(data);
  });

  return {
    form,
    loading: isPending,
    updateHotel: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useUpdateHotel;

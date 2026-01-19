import { MutateTourFormDto } from '@business/dtos/tour/MutateTourFormDto';
import { showToasts } from '@business/utils/showToasts.ts';
import { MutateTourSchema } from '@business/validations/MutateTourValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { MutateTourDto } from '@infrastructure/dtos/tours/MutateTourDto';
import { updateTour } from '@infrastructure/repositories/tours';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';


type UseUpdateTourReturn = {
  loading: boolean;
  error: string;
  updateTour: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateTourFormDto>;
};

const useUpdateTour = (slug: string): UseUpdateTourReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<MutateTourFormDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(MutateTourSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, MutateTourDto>({
    mutationFn: dto => updateTour(slug, dto),
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['tours'],
        exact: false,
      });

      showToasts('Tour updated successfully', 'success');
      navigate('/tours');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  const handleSubmit = form.handleSubmit(async data => {
    console.log('hello');

    await mutateAsync({
      ...data,
      startDate: dayjs(data.startDate).toISOString(),
      endDate: dayjs(data.endDate).toISOString(),
    });
  });

  return {
    form,
    loading: isPending,
    updateTour: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useUpdateTour;

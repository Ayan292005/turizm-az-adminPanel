import { MutateTourFormDto } from '@business/dtos/tour/MutateTourFormDto.ts';
import { showToasts } from '@business/utils/showToasts.ts';
import { MutateTourSchema } from '@business/validations/MutateTourValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { MutateTourDto } from '@infrastructure/dtos/tours/MutateTourDto';
import { createTour } from '@infrastructure/repositories/tours';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseCreateTourReturn = {
  loading: boolean;
  error: string;
  createTour: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateTourFormDto>;
};

const useCreateTour = (): UseCreateTourReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<MutateTourFormDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(MutateTourSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, MutateTourDto>({
    mutationFn: createTour,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['tours'],
        exact: false,
      });

      showToasts('Tour created successfully', 'success');
      navigate('/tours');
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
    },
  });

  const handleSubmit = form.handleSubmit(async data => {
    const mutateTourDto: MutateTourDto = {
      ...data,
      startDate: dayjs(data.startDate).toISOString(),
      endDate: dayjs(data.endDate).toISOString(),
    };
    await mutateAsync(mutateTourDto);
  });

  return {
    form,
    loading: isPending,
    createTour: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useCreateTour;

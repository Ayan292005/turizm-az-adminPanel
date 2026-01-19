import { showToasts } from '@business/utils/showToasts.ts';
import { MutateDirectionSchema } from '@business/validations/MutateDirectionValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { MutateDirectionsDto } from '@infrastructure/dtos/directions/MutateDirectionsDto';
import { updateDirections } from '@infrastructure/repositories/directions';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseUpdateDirectionReturn = {
  loading: boolean;
  error: string;
  updateDirection: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateDirectionsDto>;
};

const useUpdateDirection = (id: string): UseUpdateDirectionReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<MutateDirectionsDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(MutateDirectionSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<
    void,
    HttpError,
    MutateDirectionsDto
  >({
    mutationFn: dto => updateDirections(id, dto),
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['directions'],
        exact: false,
      });

      showToasts('Direction updated successfully', 'success');
      navigate('/directions');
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
    updateDirection: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useUpdateDirection;

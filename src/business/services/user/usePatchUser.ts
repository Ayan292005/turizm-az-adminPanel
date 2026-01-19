import { showToasts } from '@business/utils/showToasts.ts';
import { PatchUserSchema } from '@business/validations/PatchUserValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { PatchUserDto } from '@infrastructure/dtos/user/PatchUserDto';
import { patchUsers } from '@infrastructure/repositories/user';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UsePatchUserReturn = {
  loading: boolean;
  error: string;
  patchUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<PatchUserDto>;
};

const usePatchUser = (id: string): UsePatchUserReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<PatchUserDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(PatchUserSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, PatchUserDto>({
    mutationFn: dto => patchUsers(id, dto),
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['users'],
        exact: false,
      });

      showToasts('User patched successfully', 'success');
      navigate('/users');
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
    patchUser: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default usePatchUser;

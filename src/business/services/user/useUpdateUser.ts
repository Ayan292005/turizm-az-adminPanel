import { showToasts } from '@business/utils/showToasts.ts';
import { UpdateUserSchema } from '@business/validations/UpdateUserValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { UpdateUserDto } from '@infrastructure/dtos/user/UpdateUserDto';
import { updateUsers } from '@infrastructure/repositories/user';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseUpdateUserReturn = {
  loading: boolean;
  error: string;
  updateUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<UpdateUserDto>;
};

const useUpdateUser = (id: string): UseUpdateUserReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<UpdateUserDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(UpdateUserSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, UpdateUserDto>({
    mutationFn: dto => updateUsers(id, dto),
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['users'],
        exact: false,
      });

      showToasts('User updated successfully', 'success');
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
    updateUser: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useUpdateUser;

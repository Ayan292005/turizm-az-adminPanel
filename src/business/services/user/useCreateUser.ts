import { showToasts } from '@business/utils/showToasts.ts';
import { CreateUserSchema } from '@business/validations/CreateUserValidationSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { CreateUsersDto } from '@infrastructure/dtos/user/CreateUserDto';
import { createUser } from '@infrastructure/repositories/user';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseCreateUserReturn = {
  loading: boolean;
  error: string;
  createUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<CreateUsersDto>;
};

const useCreateUser = (): UseCreateUserReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<CreateUsersDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(CreateUserSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<void, HttpError, CreateUsersDto>({
    mutationFn: createUser,
    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: ['users'],
        exact: false,
      });

      showToasts('User created successfully', 'success');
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
    createUser: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useCreateUser;

import { setAccessToken } from '@business/utils/setAccessToken.ts';
import { showToasts } from '@business/utils/showToasts.ts';
import { LoginValidationSchema } from '@business/validations/LoginValidationSchema.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { SignInDto } from '@infrastructure/dtos/auth/SignInDto.ts';
import { SignInResponseDto } from '@infrastructure/dtos/auth/SignInResponseDto.ts';
import { signIn } from '@infrastructure/repositories/auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BaseSyntheticEvent } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

type UseLoginReturn = {
  loading: boolean;
  error: string;
  signIn: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<SignInDto>;
};

const useLogin = (redirectUrl: string = '/'): UseLoginReturn => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const form = useForm<SignInDto>({
    mode: 'all',
    reValidateMode: 'onChange',
    resolver: zodResolver(LoginValidationSchema),
  });

  const { error, isPending, mutateAsync, isError } = useMutation<
    SignInResponseDto,
    HttpError,
    SignInDto
  >({
    mutationFn: signIn,
    onSuccess: async data => {
      setAccessToken(data.accessToken);
      await queryClient.refetchQueries({
        queryKey: ['users', 'me'],
        exact: false,
      });

      showToasts('Siz hesabınıza uğurla daxil oldunuz', 'success');
      navigate(redirectUrl);
    },
    onError: async resError => {
      showToasts(resError.message, 'error');
      form.setValue('password', '');
    },
  });

  const handleSubmit = form.handleSubmit(async data => {
    console.log('hello');

    await mutateAsync(data);
  });

  return {
    form,
    loading: isPending,
    signIn: handleSubmit,
    error: isError ? error?.message : '',
  };
};

export default useLogin;

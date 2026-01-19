import { http } from '@infrastructure/api';
import { SignInDto } from '@infrastructure/dtos/auth/SignInDto.ts';
import { SignInResponseDto } from '@infrastructure/dtos/auth/SignInResponseDto.ts';

export const signIn = async (signInDto: SignInDto) => {
  return http<SignInResponseDto>({
    url: '/auth/login',
    method: 'POST',
    data: signInDto,
  });
};

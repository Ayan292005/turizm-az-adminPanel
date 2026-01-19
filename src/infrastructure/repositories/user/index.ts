import { http } from '@infrastructure/api';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { CreateUsersDto } from '@infrastructure/dtos/user/CreateUserDto';
import { GetMeResponseDto } from '@infrastructure/dtos/user/GetMeResponseDto';
import { GetUserDto } from '@infrastructure/dtos/user/GetUserDto';
import { GetUsersParamsDto } from '@infrastructure/dtos/user/GetUsersParamsDto';
import { PatchUserDto } from '@infrastructure/dtos/user/PatchUserDto';
import { UpdateUserDto } from '@infrastructure/dtos/user/UpdateUserDto';

export const getMe = async () => {
  return http<GetMeResponseDto>({
    url: '/users/me',
    method: 'GET',
  });
};

export const getUsers = async (dto: GetUsersParamsDto) => {
  return http<PaginationDto<GetUserDto>>({
    url: '/users',
    method: 'GET',
    params: dto,
  });
};
export const getUserById = async (id: string) => {
  return http<GetUserDto>({
    url: `/users/${id}`,
    method: 'GET',
  });
};

export const createUser = async (dto: CreateUsersDto) => {
  return http<void>({
    url: '/users/tour-manager',
    method: 'POST',
    data: dto,
  });
};

export const deleteUsers = async (id: string) => {
  return http<void>({
    url: `/users/${id}`,
    method: 'DELETE',
  });
};

export const updateUsers = async (id: string, dto: UpdateUserDto) => {
  return http<void>({
    url: `/users/tour-manager/${id}`,
    method: 'PUT',
    data: dto,
  });
};

export const patchUsers = async (id: string, dto: PatchUserDto) => {
  return http<void>({
    url: `/users/tour-manager/${id}/password`,
    method: 'PATCH',
    data: dto,
  });
};

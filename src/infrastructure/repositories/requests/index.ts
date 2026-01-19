import { http } from '@infrastructure/api';
import { GetRequestDto } from '@infrastructure/dtos/requests/GetRequestDto';
import { GetRequestMeResponseDto } from '@infrastructure/dtos/requests/GetRequestMeResponseDto';
import { GetRequestsParamsDto } from '@infrastructure/dtos/requests/GetRequestsParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';

export const getRequests = async (dto: GetRequestsParamsDto) => {
  return http<PaginationDto<GetRequestDto>>({
    url: '/requests',
    method: 'GET',
    params: dto,
  });
};
export const getRequestMe = async (dto: GetRequestsParamsDto) => {
  return http<PaginationDto<GetRequestMeResponseDto>>({
    url: '/requests/me',
    method: 'GET',
    params: dto,
  });
};
export const getRequestById = async (id: string) => {
  return http<GetRequestDto>({
    url: `/requests/client/${id}`,
    method: 'GET',
  });
};

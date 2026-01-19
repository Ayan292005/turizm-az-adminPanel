import { http } from '@infrastructure/api';
import { GetClientDto } from '@infrastructure/dtos/clients/GetClientDto';
import { GetClientsParamsDto } from '@infrastructure/dtos/clients/GetClientsParamsDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';

export const GetClients = async (dto: GetClientsParamsDto) => {
  return http<PaginationDto<GetClientDto>>({
    url: '/clients',
    method: 'GET',
    params: dto,
  });
};
export const getClientById = async (id: string) => {
  return http<GetClientDto>({
    url: `/clients/${id}`,
    method: 'GET',
  });
};

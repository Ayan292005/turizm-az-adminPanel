import { http } from '@infrastructure/api';
import { GetDirectionDto } from '@infrastructure/dtos/directions/GetDirectionsDto';
import { MutateDirectionsDto } from '@infrastructure/dtos/directions/MutateDirectionsDto';

export const getDirections = async () => {
  return http<GetDirectionDto[]>({
    url: '/directions',
    method: 'GET',
  });
};
export const getDirectionById = async (id: string) => {
  return http<GetDirectionDto>({
    url: `/directions/${id}`,
    method: 'GET',
  });
};

export const createDirection = async (dto: MutateDirectionsDto) => {
  return http<void>({
    url: '/directions',
    method: 'POST',
    data: dto,
  });
};

export const deleteDirections = async (id: string) => {
  return http<void>({
    url: `/directions/${id}`,
    method: 'DELETE',
  });
};

export const updateDirections = async (id: string, dto: MutateDirectionsDto) => {
  return http<void>({
    url: `/directions/${id}`,
    method: 'PUT',
    data: dto,
  });
};

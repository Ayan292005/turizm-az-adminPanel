import { http } from '@infrastructure/api';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetTourDto } from '@infrastructure/dtos/tours/GetTourDto';
import { GetTourParamsDto } from '@infrastructure/dtos/tours/GetTourParamsDto';
import { MutateTourDto } from '@infrastructure/dtos/tours/MutateTourDto';

export const getTours = async (dto: GetTourParamsDto) => {
  return http<PaginationDto<GetTourDto>>({
    url: '/tours',
    method: 'GET',
    params: dto,
  });
};
export const getTourById = async (slug: string) => {
  return http<GetTourDto>({
    url: `/tours/${slug}/dashboard`,
    method: 'GET',
  });
};

export const createTour = async (dto: MutateTourDto) => {
  return http<void>({
    url: '/tours',
    method: 'POST',
    data: dto,
  });
};

export const deleteTour = async (id: string) => {
  return http<void>({
    url: `/tours/${id}`,
    method: 'DELETE',
  });
};

export const updateTour = async (slug: string, dto: MutateTourDto) => {
  return http<void>({
    url: `/tours/${slug}`,
    method: 'PUT',
    data: dto,
  });
};

import { http } from '@infrastructure/api';
import { GetHotelDto } from '@infrastructure/dtos/hotels/GetHotelDto';
import { GetHotelParamsDto } from '@infrastructure/dtos/hotels/GetHotelParamsDto';
import { MutateHotelDto } from '@infrastructure/dtos/hotels/MutateHotelDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';

export const getHotels = async (dto: GetHotelParamsDto) => {
  return http<PaginationDto<GetHotelDto>>({
    url: '/hotels',
    method: 'GET',
    params: dto,
  });
};
export const getHotelById = async (id: string) => {
  return http<GetHotelDto>({
    url: `/hotels/${id}/dashboard`,
    method: 'GET',
  });
};

export const createHotel = async (dto: MutateHotelDto) => {
  return http<void>({
    url: '/hotels',
    method: 'POST',
    data: dto,
  });
};

export const deleteHotel = async (id: string) => {
  return http<void>({
    url: `/hotels/${id}`,
    method: 'DELETE',
  });
};

export const updateHotel = async (id: string, dto: MutateHotelDto) => {
  return http<void>({
    url: `/hotels/${id}`,
    method: 'PUT',
    data: dto,
  });
};

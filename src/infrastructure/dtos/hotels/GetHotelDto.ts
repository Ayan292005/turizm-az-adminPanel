import { BaseGetDto } from '../shared/BaseGetDto';

export type GetHotelDto = BaseGetDto & {
  hotelName: string;
  hotelNameNormalized: string;
  hotelDescription: string;
  stars: number;
  primaryImage: string;
  hotelImages: string[];
  country: string;
  city: string;
  address: string;
  hotelDescriptionAz: string;
  hotelDescriptionEn: string;
  hotelDescriptionRu: string;
};

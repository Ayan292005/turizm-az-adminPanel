import { CurrencyEnum } from '@infrastructure/enums/CurrencyEnum.ts';

export type MutateTourHotelDto = {
  hotelId: string;
  price: number;
  currency: CurrencyEnum;
  isBreakfastIncluded: boolean;
  roomType: string;
  additionalInfo?: string;
};

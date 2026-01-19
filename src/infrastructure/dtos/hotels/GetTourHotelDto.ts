import { CurrencyEnum } from "@infrastructure/enums/CurrencyEnum";
import { GetHotelDto } from "./GetHotelDto";

export type GetTourHotelDto = {
  hotel: GetHotelDto;
  price: number;
  currency: CurrencyEnum;
  isBreakfastIncluded: boolean;
  roomType: string;
  additionalInfo?: string;
};

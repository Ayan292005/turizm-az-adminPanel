import { CurrencyEnum } from '@infrastructure/enums/CurrencyEnum.ts';
import { z } from 'zod';

export const MutateHotelSchema = z.object({
  hotelId: z.string().min(1, 'Hotel ID is required'),
  price: z.preprocess(val => Number(val), z.number().min(1, 'Price must be at least 1').max(999999, 'Price cannot exceed 999,999')),
  currency: z.nativeEnum(CurrencyEnum),
  isBreakfastIncluded: z.boolean(),
  roomType: z
    .string()
    .min(1, 'Room type is required')
    .max(255, 'Room type cannot exceed 255 characters'),
  additionalInfo: z.string().max(1000).optional(),
  
});

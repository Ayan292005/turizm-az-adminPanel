import { CurrencyEnum } from '@infrastructure/enums/CurrencyEnum.ts';
import { TourTypeEnum } from '@infrastructure/enums/TourTypeEnum';
import { z } from 'zod';
import dayjs, { Dayjs } from 'dayjs';
import { MutateHotelSchema } from './MutateHotelValidationSchema';

export const MutateTourSchema = z.object({
  tourNameAz: z.string().min(3).max(255),
  tourNameEn: z.string().min(3).max(255),
  tourNameRu: z.string().min(3).max(255),

  descriptionAz: z.string().min(3).max(4000),
  descriptionEn: z.string().min(3).max(4000),
  descriptionRu: z.string().min(3).max(4000),

  startDate: z.instanceof(dayjs as unknown as new (...args: any) => Dayjs, {
    message: 'Invalid date format',
  }),

  endDate: z.instanceof(dayjs as unknown as new (...args: any) => Dayjs, {
    message: 'Invalid date format',
  }),

  tourMap: z.string().min(3).max(255).optional(),

  country: z.string().min(3).max(255),
  city: z.string().min(3).max(255),

  tourPrimaryImage: z.string().url(),

  tourImages: z.array(z.string().url()).min(1).max(10),

  isHot: z.boolean(),
  isAirTicketIncluded: z.boolean(),

  currency: z.nativeEnum(CurrencyEnum),

  duration: z.number().int().min(1).max(999),

  price: z.preprocess(val => Number(val), z.number().min(1).max(999999.99)),

  tourType: z.nativeEnum(TourTypeEnum),

  includedServicesAz: z.array(z.string()).min(1).max(20),
  includedServicesEn: z.array(z.string()).min(1).max(20),
  includedServicesRu: z.array(z.string()).min(1).max(20),

  tagsAz: z.array(z.string()).min(1).max(20),
  tagsEn: z.array(z.string()).min(1).max(20),
  tagsRu: z.array(z.string()).min(1).max(20),

  directionId: z.string().uuid(),

  tourHotels: z.array(MutateHotelSchema).min(1).max(20),
});

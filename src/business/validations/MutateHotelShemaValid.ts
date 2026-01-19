
import { z } from 'zod';

export const MutateHotelSchemaValid = z.object({
  hotelName: z
  .string()
  .min(1, 'Hotel name is required')
  .max(255, 'Hotel name must be at most 255 characters'),

hotelDescriptionAz: z
  .string()
  .min(1, 'Azerbaijani description is required')
  .max(4000, 'Azerbaijani description must be at most 4000 characters'),

hotelDescriptionEn: z
  .string()
  .min(1, 'English description is required')
  .max(4000, 'English description must be at most 4000 characters'),

hotelDescriptionRu: z
  .string()
  .min(1, 'Russian description is required')
  .max(4000, 'Russian description must be at most 4000 characters'),

stars: z
  .number()
  .int()
  .min(1, 'Minimum star rating is 1')
  .max(5, 'Maximum star rating is 5'),

primaryImage: z
  .string()
  .url('Primary image must be a valid URL'),

hotelImages: z
  .array(z.string().url('Each image must be a valid URL'))
  .min(1, 'At least one hotel image is required')
  .max(10, 'No more than 10 hotel images allowed'),

country: z
  .string()
  .min(1, 'Country is required')
  .max(255, 'Country name must be at most 255 characters'),

city: z
  .string()
  .min(1, 'City is required')
  .max(255, 'City name must be at most 255 characters'),

address: z
  .string()
  .min(1, 'Address is required')
  .max(255, 'Address must be at most 255 characters'),

  
});
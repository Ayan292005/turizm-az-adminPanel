import { z } from 'zod';

export const MutateDirectionSchema = z.object({
  name: z.string().min(1).max(255),
  image: z.string().url().min(1),
});

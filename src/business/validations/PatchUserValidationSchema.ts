import { z } from 'zod';

export const PatchUserSchema = z.object({
  password: z
    .string()
    .min(8, 'Пароль должен содержать минимум 8 символов')
    .max(50, 'Пароль не может быть длиннее 50 символов'),
});

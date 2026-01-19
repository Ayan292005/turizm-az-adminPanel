import { z } from 'zod';

import { UpdateUserSchema } from './UpdateUserValidationSchema';

export const CreateUserSchema = UpdateUserSchema.extend({
  password: z
    .string()
    .min(8, 'Пароль должен содержать минимум 8 символов')
    .max(50, 'Пароль не может быть длиннее 50 символов'),
});

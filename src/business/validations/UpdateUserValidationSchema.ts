import { z } from 'zod';

// Zod schema for UpdateUserDto
export const UpdateUserSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Полное имя пользователя не может быть пустым')
    .max(255, 'Полное имя пользователя не может быть больше 255 символов'),

  email: z
    .string()
    .email('Неверный формат email')
    .min(1, 'Email пользователя не может быть пустым')
    .max(255, 'Email пользователя не может быть больше 255 символов'),

  phoneNumber: z
    .string()
    .min(1, 'Номер телефона не может быть пустым')
    .max(255, 'Номер телефона не может быть больше 255 символов'),

  directions: z
    .array(z.string().uuid('Неверный формат UUID'))
    .min(0, 'Список направлений не может быть пустым')
    .max(10, 'Список направлений не может содержать более 10 элементов'),
});

import { UpdateUserDto } from './UpdateUserDto';

export type CreateUsersDto = UpdateUserDto & {
  password: string;
};

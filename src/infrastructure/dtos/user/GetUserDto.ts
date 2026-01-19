import { RoleEnum } from '@infrastructure/enums/RoleEnum';

import { GetDirectionDto } from '../directions/GetDirectionsDto';
import { BaseGetDto } from '../shared/BaseGetDto';

export type GetUserDto = BaseGetDto & {
  fullName: string;
  email: string;
  phoneNumber: string;
  roles: RoleEnum[];
  directions: GetDirectionDto[];
};

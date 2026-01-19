import { RoleEnum } from '@infrastructure/enums/RoleEnum';

import { GetDirectionDto } from '../directions/GetDirectionsDto';
import { BaseGetDto } from '../shared/BaseGetDto';

export type GetMeResponseDto = BaseGetDto & {
  fullName: string;
  normalizedFullName: string;
  email: string;
  phoneNumber: string;
  roles: RoleEnum[];
  directions: GetDirectionDto[];
};

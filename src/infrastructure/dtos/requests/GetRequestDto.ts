import { GetClientDto } from '../clients/GetClientDto';
import { BaseGetDto } from '../shared/BaseGetDto';
import { GetTourDto } from '../tours/GetTourDto';
import { GetUserDto } from '../user/GetUserDto';

export type GetRequestDto = BaseGetDto & {
  tour: GetTourDto;
  client: GetClientDto;
  agent: GetUserDto;
};

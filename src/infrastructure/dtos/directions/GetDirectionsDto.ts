import { BaseGetDto } from '../shared/BaseGetDto';

export type GetDirectionDto = BaseGetDto & {
  name: string;
  image: string;
};

import { BaseGetDto } from '../shared/BaseGetDto';

export type GetClientDto = BaseGetDto & {
  fullName: string;
  fullNameNormalized: string;
  email: string;
  normalizedEmail: string;
  phone: string;
  isSubscribedToAdds: boolean;
};

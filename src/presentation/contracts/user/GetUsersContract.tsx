import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetUserDto } from '@infrastructure/dtos/user/GetUserDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetUsersContract = {
  loading: boolean;
  users: PaginationDto<GetUserDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetUserDto>>;
};

const GetUsersContractContext = createContext<GetUsersContract | null>(null);

interface GetUsersContractProviderProps extends GetUsersContract {
  children: ReactNode;
}

export const GetUsersContractProvider = memo(
  ({ children, ...value }: GetUsersContractProviderProps) => {
    return (
      <GetUsersContractContext.Provider value={value}>{children}</GetUsersContractContext.Provider>
    );
  },
);

export const useGetUsersContract = () => {
  const context = useContext(GetUsersContractContext);

  if (!context) {
    throw new Error('useGetUsersContract must be used within a GetUsersContractProvider');
  }

  return context;
};

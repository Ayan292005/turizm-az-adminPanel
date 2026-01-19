import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetUserDto } from '@infrastructure/dtos/user/GetUserDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetUserContract = {
  loading: boolean;
  user: GetUserDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetUserDto>;
};

const GetUserContractContext = createContext<GetUserContract | null>(null);

interface GetUserContractProviderProps extends GetUserContract {
  children: ReactNode;
}

export const GetUserContractProvider = memo(
  ({ children, ...value }: GetUserContractProviderProps) => {
    return (
      <GetUserContractContext.Provider value={value}>{children}</GetUserContractContext.Provider>
    );
  },
);

export const useGetUserContract = () => {
  const context = useContext(GetUserContractContext);

  if (!context) {
    throw new Error('useGetUserContract must be used within a GetUserContractProvider');
  }

  return context;
};

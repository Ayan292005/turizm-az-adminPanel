import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetClientDto } from '@infrastructure/dtos/clients/GetClientDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetClientContract = {
  loading: boolean;
  client: GetClientDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetClientDto>;
};

const GetClientContractContext = createContext<GetClientContract | null>(null);

interface GetClientContractProviderProps extends GetClientContract {
  children: ReactNode;
}

export const GetClientContractProvider = memo(
  ({ children, ...value }: GetClientContractProviderProps) => {
    return (
      <GetClientContractContext.Provider value={value}>
        {children}
      </GetClientContractContext.Provider>
    );
  },
);

export const useGetClientContract = () => {
  const context = useContext(GetClientContractContext);

  if (!context) {
    throw new Error('useGetClientContract must be used within a GetClientContractProvider');
  }

  return context;
};

import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetClientDto } from '@infrastructure/dtos/clients/GetClientDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetClientsContract = {
  loading: boolean;
  clients: PaginationDto<GetClientDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetClientDto>>;
};

const GetClientsContractContext = createContext<GetClientsContract | null>(null);

interface GetClientsContractProviderProps extends GetClientsContract {
  children: ReactNode;
}

export const GetClientsContractProvider = memo(
  ({ children, ...value }: GetClientsContractProviderProps) => {
    return (
      <GetClientsContractContext.Provider value={value}>
        {children}
      </GetClientsContractContext.Provider>
    );
  },
);

export const useGetClientsContract = () => {
  const context = useContext(GetClientsContractContext);

  if (!context) {
    throw new Error('useGetClientsContract must be used within a GetClientsContractProvider');
  }

  return context;
};

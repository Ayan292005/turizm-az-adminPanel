import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetRequestDto } from '@infrastructure/dtos/requests/GetRequestDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetRequestsContract = {
  loading: boolean;
  requests: PaginationDto<GetRequestDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetRequestDto>>;
};

const GetRequestsContractContext = createContext<GetRequestsContract | null>(null);

interface GetRequestsContractProviderProps extends GetRequestsContract {
  children: ReactNode;
}

export const GetRequestsContractProvider = memo(
  ({ children, ...value }: GetRequestsContractProviderProps) => {
    return (
      <GetRequestsContractContext.Provider value={value}>{children}</GetRequestsContractContext.Provider>
    );
  },
);

export const useGetRequestsContract = () => {
  const context = useContext(GetRequestsContractContext);

  if (!context) {
    throw new Error('useGetRequestsContract must be used within a GetRequestsContractProvider');
  }

  return context;
};

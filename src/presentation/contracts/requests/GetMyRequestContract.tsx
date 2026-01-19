import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetRequestMeResponseDto } from '@infrastructure/dtos/requests/GetRequestMeResponseDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetMyRequestsContract = {
  loading: boolean;
  me: PaginationDto<GetRequestMeResponseDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetRequestMeResponseDto>>;
};

const GetMyRequestsContractContext = createContext<GetMyRequestsContract| null>(null);

interface GetMyRequestsContractProviderProps extends GetMyRequestsContract {
  children: ReactNode;
}

export const GetMyRequestsContractProvider = memo(
  ({ children, ...value }: GetMyRequestsContractProviderProps) => {
    return (
      <GetMyRequestsContractContext.Provider value={value}>{children}</GetMyRequestsContractContext.Provider>
    );
  },
);

export const useGetMyRequestsContract = () => {
  const context = useContext(GetMyRequestsContractContext);

  if (!context) {
    throw new Error('useGetMyRequestsContract must be used within a GetMyRequestsContractProvider');
  }

  return context;
};

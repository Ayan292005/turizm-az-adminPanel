import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { GetTourDto } from '@infrastructure/dtos/tours/GetTourDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetToursContract = {
  loading: boolean;
  tours: PaginationDto<GetTourDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetTourDto>>;
};

const GetToursContractContext = createContext<GetToursContract | null>(null);

interface GetToursContractProviderProps extends GetToursContract {
  children: ReactNode;
}

export const GetToursContractProvider = memo(
  ({ children, ...value }: GetToursContractProviderProps) => {
    return (
      <GetToursContractContext.Provider value={value}>{children}</GetToursContractContext.Provider>
    );
  },
);

export const useGetToursContract = () => {
  const context = useContext(GetToursContractContext);

  if (!context) {
    throw new Error('useGetToursContract must be used within a GetToursContractProvider');
  }

  return context;
};

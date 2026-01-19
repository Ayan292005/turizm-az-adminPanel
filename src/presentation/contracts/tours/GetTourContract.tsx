import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetTourDto } from '@infrastructure/dtos/tours/GetTourDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetTourContract = {
  loading: boolean;
  tour: GetTourDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetTourDto>;
};

const GetTourContractContext = createContext<GetTourContract | null>(null);

interface GetTourContractProviderProps extends GetTourContract {
  children: ReactNode;
}

export const GetTourContractProvider = memo(
  ({ children, ...value }: GetTourContractProviderProps) => {
    return (
      <GetTourContractContext.Provider value={value}>{children}</GetTourContractContext.Provider>
    );
  },
);

export const useGetTourContract = () => {
  const context = useContext(GetTourContractContext);

  if (!context) {
    throw new Error('useGetTourContract must be used within a GetTourContractProvider');
  }

  return context;
};

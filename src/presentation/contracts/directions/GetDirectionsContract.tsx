import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetDirectionDto } from '@infrastructure/dtos/directions/GetDirectionsDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetDirectionsContract = {
  loading: boolean;
  directions: GetDirectionDto[] | undefined;
  error: HttpError | null;
  refetch: Refetch<GetDirectionDto[]>;
};

const GetDirectionsContractContext = createContext<GetDirectionsContract | null>(null);

interface GetDirectionsContractProviderProps extends GetDirectionsContract {
  children: ReactNode;
}

export const GetDirectionsContractProvider = memo(
  ({ children, ...value }: GetDirectionsContractProviderProps) => {
    return (
      <GetDirectionsContractContext.Provider value={value}>
        {children}
      </GetDirectionsContractContext.Provider>
    );
  },
);

export const useGetDirectionsContract = () => {
  const context = useContext(GetDirectionsContractContext);

  if (!context) {
    throw new Error('useGetDirectionsContract must be used within a GetDirectionsContractProvider');
  }

  return context;
};

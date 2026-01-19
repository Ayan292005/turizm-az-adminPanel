import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetDirectionDto } from '@infrastructure/dtos/directions/GetDirectionsDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetDirectionContract = {
  loading: boolean;
  direction: GetDirectionDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetDirectionDto>;
};

const GetDirectionContractContext = createContext<GetDirectionContract | null>(null);

interface GetDirectionContractProviderProps extends GetDirectionContract {
  children: ReactNode;
}

export const GetDirectionContractProvider = memo(
  ({ children, ...value }: GetDirectionContractProviderProps) => {
    return (
      <GetDirectionContractContext.Provider value={value}>
        {children}
      </GetDirectionContractContext.Provider>
    );
  },
);

export const useGetDirectionContract = () => {
  const context = useContext(GetDirectionContractContext);

  if (!context) {
    throw new Error('useGetDirectionContract must be used within a GetDirectionContractProvider');
  }

  return context;
};

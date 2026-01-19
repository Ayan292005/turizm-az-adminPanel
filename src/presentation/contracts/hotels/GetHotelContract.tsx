import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetHotelDto } from '@infrastructure/dtos/hotels/GetHotelDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetHotelContract = {
  loading: boolean;
  hotel: GetHotelDto | undefined;
  error: HttpError | null;
  refetch: Refetch<GetHotelDto>;
};

const GetHotelContractContext = createContext<GetHotelContract | null>(null);

interface GetHotelContractProviderProps extends GetHotelContract {
  children: ReactNode;
}

export const GetHotelContractProvider = memo(
  ({ children, ...value }: GetHotelContractProviderProps) => {
    return (
      <GetHotelContractContext.Provider value={value}>{children}</GetHotelContractContext.Provider>
    );
  },
);

export const useGetHotelContract = () => {
  const context = useContext(GetHotelContractContext);

  if (!context) {
    throw new Error('useGetHotelContract must be used within a GetHotelContractProvider');
  }

  return context;
};

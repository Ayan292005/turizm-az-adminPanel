import { Refetch } from '@business/common/types';
import { HttpError } from '@infrastructure/api/HttpError';
import { GetHotelDto } from '@infrastructure/dtos/hotels/GetHotelDto';
import { PaginationDto } from '@infrastructure/dtos/shared/PaginationDto';
import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type GetHotelsContract = {
  loading: boolean;
  hotels: PaginationDto<GetHotelDto> | undefined;
  error: HttpError | null;
  refetch: Refetch<PaginationDto<GetHotelDto>>;
};

const GetHotelsContractContext = createContext<GetHotelsContract | null>(null);

interface GetHotelsContractProviderProps extends GetHotelsContract {
  children: ReactNode;
}

export const GetHotelsContractProvider = memo(
  ({ children, ...value }: GetHotelsContractProviderProps) => {
    return (
      <GetHotelsContractContext.Provider value={value}>
        {children}
      </GetHotelsContractContext.Provider>
    );
  },
);

export const useGetHotelsContract = () => {
  const context = useContext(GetHotelsContractContext);

  if (!context) {
    throw new Error('useGetHotelsContract must be used within a GetHotelsContractProvider');
  }

  return context;
};

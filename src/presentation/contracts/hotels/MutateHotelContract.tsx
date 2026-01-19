import { MutateHotelDto } from '@infrastructure/dtos/hotels/MutateHotelDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type MutateHotelContract = {
  loading: boolean;
  error: string;
  mutateHotel: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateHotelDto>;
};

const MutateHotelContractContext = createContext<MutateHotelContract | null>(null);

interface MutateHotelContractProviderProps extends MutateHotelContract {
  children: ReactNode;
}

export const MutateHotelContractProvider = memo(
  ({ children, ...value }: MutateHotelContractProviderProps) => {
    return (
      <MutateHotelContractContext.Provider value={value}>
        {children}
      </MutateHotelContractContext.Provider>
    );
  },
);

export const useMutateHotelContract = () => {
  const context = useContext(MutateHotelContractContext);

  if (!context) {
    throw new Error('useMutateHotelContract must be used within a MutateHotelContractProvider');
  }

  return context;
};

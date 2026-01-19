import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type DeleteHotelContract = {
  loading: boolean;
  error: string;
  deleteHotel: (id: string) => Promise<void>;
};

const DeleteHotelContractContext = createContext<DeleteHotelContract | null>(null);

interface DeleteHotelContractProviderProps extends DeleteHotelContract {
  children: ReactNode;
}

export const DeleteHotelContractProvider = memo(
  ({ children, ...value }: DeleteHotelContractProviderProps) => {
    return (
      <DeleteHotelContractContext.Provider value={value}>
        {children}
      </DeleteHotelContractContext.Provider>
    );
  },
);

export const useDeleteHotelContract = () => {
  const context = useContext(DeleteHotelContractContext);

  if (!context) {
    throw new Error('useDeleteHotelContract must be used within a DeleteHotelContractProvider');
  }

  return context;
};

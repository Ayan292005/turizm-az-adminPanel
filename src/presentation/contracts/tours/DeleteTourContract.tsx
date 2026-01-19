import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type DeleteTourContract = {
  loading: boolean;
  error: string;
  deleteTour: (id: string) => Promise<void>;
};

const DeleteTourContractContext = createContext<DeleteTourContract | null>(null);

interface DeleteTourContractProviderProps extends DeleteTourContract {
  children: ReactNode;
}

export const DeleteTourContractProvider = memo(
  ({ children, ...value }: DeleteTourContractProviderProps) => {
    return (
      <DeleteTourContractContext.Provider value={value}>
        {children}
      </DeleteTourContractContext.Provider>
    );
  },
);

export const useDeleteTourContract = () => {
  const context = useContext(DeleteTourContractContext);

  if (!context) {
    throw new Error('useDeleteTourContract must be used within a DeleteTourContractProvider');
  }

  return context;
};

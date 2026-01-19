import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type DeleteDirectionContract = {
  loading: boolean;
  error: string;
  deleteDirection: (id: string) => Promise<void>;
};

const DeleteDirectionContractContext = createContext<DeleteDirectionContract | null>(null);

interface DeleteDirectionContractProviderProps extends DeleteDirectionContract {
  children: ReactNode;
}

export const DeleteDirectionContractProvider = memo(
  ({ children, ...value }: DeleteDirectionContractProviderProps) => {
    return (
      <DeleteDirectionContractContext.Provider value={value}>
        {children}
      </DeleteDirectionContractContext.Provider>
    );
  },
);

export const useDeleteDirectionContract = () => {
  const context = useContext(DeleteDirectionContractContext);

  if (!context) {
    throw new Error(
      'useDeleteDirectionContract must be used within a DeleteDirectionContractProvider',
    );
  }

  return context;
};

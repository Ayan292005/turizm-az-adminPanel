import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type DeleteUserContract = {
  loading: boolean;
  error: string;
  deleteUser: (id: string) => Promise<void>;
};

const DeleteUserContractContext = createContext<DeleteUserContract | null>(null);

interface DeleteUserContractProviderProps extends DeleteUserContract {
  children: ReactNode;
}

export const DeleteUserContractProvider = memo(
  ({ children, ...value }: DeleteUserContractProviderProps) => {
    return (
      <DeleteUserContractContext.Provider value={value}>
        {children}
      </DeleteUserContractContext.Provider>
    );
  },
);

export const useDeleteUserContract = () => {
  const context = useContext(DeleteUserContractContext);

  if (!context) {
    throw new Error('useDeleteUserContract must be used within a DeleteUserContractProvider');
  }

  return context;
};

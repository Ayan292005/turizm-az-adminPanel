import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type LogOutContract = {
  loading: boolean;
  signOut: () => Promise<void>;
};

const LogOutContractContext = createContext<LogOutContract | null>(null);

interface LogOutContractProviderProps extends LogOutContract {
  children: ReactNode;
}

export const LogOutContractProvider = memo(
  ({ children, ...value }: LogOutContractProviderProps) => {
    return (
      <LogOutContractContext.Provider value={value}>{children}</LogOutContractContext.Provider>
    );
  },
);

export const useLogOutContract = () => {
  const context = useContext(LogOutContractContext);

  if (!context) {
    throw new Error('useLogoutContract must be used within a LogoutContractProvider');
  }

  return context;
};

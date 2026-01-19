import { PatchUserDto } from '@infrastructure/dtos/user/PatchUserDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type PatchUserContract = {
  loading: boolean;
  error: string;
  patchUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<PatchUserDto>;
};

const PatchUserContractContext = createContext<PatchUserContract | null>(null);

interface PatchUserContractProviderProps extends PatchUserContract {
  children: ReactNode;
}

export const PatchUserContractProvider = memo(
  ({ children, ...value }: PatchUserContractProviderProps) => {
    return (
      <PatchUserContractContext.Provider value={value}>
        {children}
      </PatchUserContractContext.Provider>
    );
  },
);

export const usePatchUserContract = () => {
  const context = useContext(PatchUserContractContext);

  if (!context) {
    throw new Error('usePatchUserContract must be used within a PatchUserContractProvider');
  }

  return context;
};

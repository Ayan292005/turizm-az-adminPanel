import { MutateDirectionsDto } from '@infrastructure/dtos/directions/MutateDirectionsDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type MutateDirectionContract = {
  loading: boolean;
  error: string;
  mutateDirection: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateDirectionsDto>;
};

const MutateDirectionContractContext = createContext<MutateDirectionContract | null>(null);

interface MutateDirectionContractProviderProps extends MutateDirectionContract {
  children: ReactNode;
}

export const MutateDirectionContractProvider = memo(
  ({ children, ...value }: MutateDirectionContractProviderProps) => {
    return (
      <MutateDirectionContractContext.Provider value={value}>
        {children}
      </MutateDirectionContractContext.Provider>
    );
  },
);

export const useMutateDirectionContract = () => {
  const context = useContext(MutateDirectionContractContext);

  if (!context) {
    throw new Error(
      'useMutateDirectionContract must be used within a MutateDirectionContractProvider',
    );
  }

  return context;
};

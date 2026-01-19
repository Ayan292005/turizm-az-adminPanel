import { MutateTourFormDto } from '@business/dtos/tour/MutateTourFormDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type MutateTourContract = {
  loading: boolean;
  error: string;
  mutateTour: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<MutateTourFormDto>;
};

const MutateTourContractContext = createContext<MutateTourContract | null>(null);

interface MutateTourContractProviderProps extends MutateTourContract {
  children: ReactNode;
}

export const MutateTourContractProvider = memo(
  ({ children, ...value }: MutateTourContractProviderProps) => {
    return (
      <MutateTourContractContext.Provider value={value}>
        {children}
      </MutateTourContractContext.Provider>
    );
  },
);

export const useMutateTourContract = () => {
  const context = useContext(MutateTourContractContext);

  if (!context) {
    throw new Error('useMutateTourContract must be used within a MutateTourContractProvider');
  }

  return context;
};

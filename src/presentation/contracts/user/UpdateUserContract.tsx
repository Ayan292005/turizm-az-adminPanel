import { UpdateUserDto } from '@infrastructure/dtos/user/UpdateUserDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type UpdateUserContract = {
  loading: boolean;
  error: string;
  updateUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<UpdateUserDto>;
};

const UpdateUserContractContext = createContext<UpdateUserContract | null>(null);

interface UpdateUserContractProviderProps extends UpdateUserContract {
  children: ReactNode;
}

export const UpdateUserContractProvider = memo(
  ({ children, ...value }: UpdateUserContractProviderProps) => {
    return (
      <UpdateUserContractContext.Provider value={value}>
        {children}
      </UpdateUserContractContext.Provider>
    );
  },
);

export const useUpdateUserContract = () => {
  const context = useContext(UpdateUserContractContext);

  if (!context) {
    throw new Error('useUpdateUserContract must be used within a UpdateUserContractProvider');
  }

  return context;
};

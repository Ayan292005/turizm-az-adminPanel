import { CreateUsersDto } from '@infrastructure/dtos/user/CreateUserDto';
import { BaseSyntheticEvent, createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';
import { UseFormReturn } from 'react-hook-form';

export type CreateUserContract = {
  loading: boolean;
  error: string;
  createUser: (e?: BaseSyntheticEvent) => Promise<void>;
  form: UseFormReturn<CreateUsersDto>;
};

const CreateUserContractContext = createContext<CreateUserContract | null>(null);

interface CreateUserContractProviderProps extends CreateUserContract {
  children: ReactNode;
}

export const CreateUserContractProvider = memo(
  ({ children, ...value }: CreateUserContractProviderProps) => {
    return (
      <CreateUserContractContext.Provider value={value}>
        {children}
      </CreateUserContractContext.Provider>
    );
  },
);

export const useCreateUserContract = () => {
  const context = useContext(CreateUserContractContext);

  if (!context) {
    throw new Error('useCreateUserContract must be used within a CreateUserContractProvider');
  }

  return context;
};

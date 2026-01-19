import useCreateUser from '@business/services/user/useCreateUser';
import { CreateUserContractProvider } from '@presentation/contracts/user/CreateUserContract';
import { FC, memo, ReactNode } from 'react';

type CreateUserWidgetProps = {
  children: ReactNode;
};

const CreateUserWidget: FC<CreateUserWidgetProps> = ({ children }) => {
  const { loading, error, createUser, form } = useCreateUser();

  return (
    <CreateUserContractProvider form={form} error={error} loading={loading} createUser={createUser}>
      {children}
    </CreateUserContractProvider>
  );
};

export default memo(CreateUserWidget);

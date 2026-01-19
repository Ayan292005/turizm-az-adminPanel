import useDeleteUser from '@business/services/user/useDeleteUser';
import { DeleteUserContractProvider } from '@presentation/contracts/user/DeleteUserContract';
import { FC, memo, ReactNode } from 'react';

type DeleteUserWidgetProps = {
  children: ReactNode;
};

const DeleteUserWidget: FC<DeleteUserWidgetProps> = ({ children }) => {
  const { loading, error, deleteUser } = useDeleteUser();

  return (
    <DeleteUserContractProvider error={error} loading={loading} deleteUser={deleteUser}>
      {children}
    </DeleteUserContractProvider>
  );
};

export default memo(DeleteUserWidget);

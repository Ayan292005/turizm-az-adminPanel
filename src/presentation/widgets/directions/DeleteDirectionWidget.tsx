import useDeleteDirection from '@business/services/directions/useDeleteDirection';
import { DeleteDirectionContractProvider } from '@presentation/contracts/directions/DeleteDirectionContract';
import { FC, memo, ReactNode } from 'react';

type DeleteDirectionWidgetProps = {
  children: ReactNode;
};

const DeleteDirectionWidget: FC<DeleteDirectionWidgetProps> = ({ children }) => {
  const { loading, error, deleteDirection } = useDeleteDirection();

  return (
    <DeleteDirectionContractProvider
      error={error}
      loading={loading}
      deleteDirection={deleteDirection}
    >
      {children}
    </DeleteDirectionContractProvider>
  );
};

export default memo(DeleteDirectionWidget);

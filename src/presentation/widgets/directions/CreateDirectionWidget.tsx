import useCreateDirection from '@business/services/directions/useCreateDirection';
import { MutateDirectionContractProvider } from '@presentation/contracts/directions/MutateDirectionContract';
import { FC, memo, ReactNode } from 'react';

type CreateDirectionWidgetProps = {
  children: ReactNode;
};

const CreateDirectionWidget: FC<CreateDirectionWidgetProps> = ({ children }) => {
  const { loading, error, createDirection, form } = useCreateDirection();

  return (
    <MutateDirectionContractProvider
      form={form}
      error={error}
      loading={loading}
      mutateDirection={createDirection}
    >
      {children}
    </MutateDirectionContractProvider>
  );
};

export default memo(CreateDirectionWidget);

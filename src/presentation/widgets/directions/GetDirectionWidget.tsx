import useGetDirection from '@business/services/directions/useGetDirection';
import { GetDirectionContractProvider } from '@presentation/contracts/directions/GetDirectionContract';
import { FC, memo, ReactNode } from 'react';

type GetDirectionWidgetProps = {
  children: ReactNode;
  id: string;
};

const GetDirectionWidget: FC<GetDirectionWidgetProps> = ({ children, id }) => {
  const { loading, direction, error, refetch } = useGetDirection(id);

  return (
    <GetDirectionContractProvider
      direction={direction}
      error={error}
      loading={loading}
      refetch={refetch}
    >
      {children}
    </GetDirectionContractProvider>
  );
};

export default memo(GetDirectionWidget);

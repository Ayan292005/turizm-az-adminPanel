import useGetDirections from '@business/services/directions/useGetDirections';
import { GetDirectionsContractProvider } from '@presentation/contracts/directions/GetDirectionsContract';
import { FC, memo, ReactNode } from 'react';

type GetDirectionsWidgetProps = {
  children: ReactNode;
};

const GetDirectionsWidget: FC<GetDirectionsWidgetProps> = ({ children }) => {
  const { loading, directions, error, refetch } = useGetDirections();

  return (
    <GetDirectionsContractProvider
      directions={directions}
      error={error}
      loading={loading}
      refetch={refetch}
    >
      {children}
    </GetDirectionsContractProvider>
  );
};

export default memo(GetDirectionsWidget);
